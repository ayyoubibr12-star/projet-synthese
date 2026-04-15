<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Property;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class BookingController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $bookings = Booking::query()
            ->where('user_id', $request->user()->id)
            ->with('property')
            ->latest('id')
            ->get()
            ->map(fn (Booking $booking): array => $booking->toFrontendArray());

        return response()->json([
            'bookings' => $bookings,
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'propertyId' => ['required', 'integer', 'exists:properties,id'],
            'startDate' => ['required', 'date'],
            'endDate' => ['required', 'date', 'after:startDate'],
        ]);

        $property = Property::findOrFail($validated['propertyId']);

        $start = Carbon::parse($validated['startDate']);
        $end = Carbon::parse($validated['endDate']);
        $days = max(1, $start->diffInDays($end));
        $weeks = max(1, (int) ceil($days / 7));

        $booking = Booking::create([
            'property_id' => $property->id,
            'user_id' => $request->user()->id,
            'start_date' => $start->toDateString(),
            'end_date' => $end->toDateString(),
            'total_price' => (int) ($property->price_per_week * $weeks),
            'status' => 'confirmed',
        ]);

        $booking->load('property');

        return response()->json([
            'booking' => $booking->toFrontendArray(),
        ], 201);
    }
}
