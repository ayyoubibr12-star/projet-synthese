<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Property;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class PropertyController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Property::query()->latest('id');

        if ($request->filled('city')) {
            $city = mb_strtolower((string) $request->string('city'));
            $query->whereRaw('LOWER(location) LIKE ?', ["%{$city}%"]);
        }

        if ($request->filled('type') && $request->string('type')->toString() !== 'Tous') {
            $query->where('type', $request->string('type')->toString());
        }

        if ($request->filled('search')) {
            $search = mb_strtolower((string) $request->string('search'));
            $query->where(function ($builder) use ($search): void {
                $builder
                    ->whereRaw('LOWER(title) LIKE ?', ["%{$search}%"])
                    ->orWhereRaw('LOWER(location) LIKE ?', ["%{$search}%"]);
            });
        }

        if ($request->filled('maxPrice')) {
            $query->where('price_per_week', '<=', (int) $request->integer('maxPrice'));
        }

        $properties = $query->get()->map(fn (Property $property): array => $property->toFrontendArray());

        return response()->json([
            'properties' => $properties,
        ]);
    }

    public function show(Property $property): JsonResponse
    {
        return response()->json([
            'property' => $property->toFrontendArray(),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'type' => ['required', 'string', 'in:Appartement,Villa,Maison,Chalet'],
            'location' => ['required', 'string', 'max:255'],
            'pricePerWeek' => ['required', 'integer', 'min:1'],
            'beds' => ['required', 'integer', 'min:1', 'max:20'],
            'baths' => ['required', 'integer', 'min:1', 'max:20'],
            'guests' => ['required', 'integer', 'min:1', 'max:50'],
            'image' => ['required', 'url', 'max:2000'],
            'amenities' => ['required', 'array', 'min:1'],
            'amenities.*' => ['required', 'string', 'max:100'],
            'description' => ['required', 'string', 'min:20', 'max:5000'],
        ]);

        $property = Property::create([
            'host_user_id' => $request->user()->id,
            'title' => $validated['title'],
            'type' => $validated['type'],
            'location' => $validated['location'],
            'price_per_week' => $validated['pricePerWeek'],
            'rating' => 5.0,
            'reviews' => 0,
            'beds' => $validated['beds'],
            'baths' => $validated['baths'],
            'guests' => $validated['guests'],
            'image' => $validated['image'],
            'amenities' => $validated['amenities'],
            'description' => $validated['description'],
        ]);

        return response()->json([
            'property' => $property->toFrontendArray(),
        ], 201);
    }
}
