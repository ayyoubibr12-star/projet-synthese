<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Favorite;
use App\Models\Property;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class FavoriteController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $propertyIds = Favorite::query()
            ->where('user_id', $request->user()->id)
            ->pluck('property_id')
            ->values();

        return response()->json([
            'favorites' => $propertyIds,
        ]);
    }

    public function store(Request $request, Property $property): JsonResponse
    {
        Favorite::firstOrCreate([
            'user_id' => $request->user()->id,
            'property_id' => $property->id,
        ]);

        return response()->json([
            'message' => 'Favori ajoute.',
        ], 201);
    }

    public function destroy(Request $request, Property $property): JsonResponse
    {
        Favorite::query()
            ->where('user_id', $request->user()->id)
            ->where('property_id', $property->id)
            ->delete();

        return response()->json([
            'message' => 'Favori supprime.',
        ]);
    }
}
