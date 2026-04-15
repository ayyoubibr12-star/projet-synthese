<?php

namespace Database\Seeders;

use App\Models\Booking;
use App\Models\Property;
use App\Models\User;
use Illuminate\Database\Seeder;

class BookingSeeder extends Seeder
{
    public function run(): void
    {
        $user = User::where('email', 'demo@demeure.test')->first();

        if (! $user) {
            return;
        }

        $bookings = [
            [
                'property_title' => 'Villa Vue Mer',
                'start_date' => '2026-05-03',
                'end_date' => '2026-05-10',
                'status' => 'confirmed',
            ],
            [
                'property_title' => 'Appartement Design Marais',
                'start_date' => '2026-06-01',
                'end_date' => '2026-06-08',
                'status' => 'confirmed',
            ],
            [
                'property_title' => 'Maison de Pecheur',
                'start_date' => '2026-07-12',
                'end_date' => '2026-07-19',
                'status' => 'pending',
            ],
        ];

        foreach ($bookings as $item) {
            $property = Property::where('title', $item['property_title'])->first();

            if (! $property) {
                continue;
            }

            Booking::updateOrCreate(
                [
                    'user_id' => $user->id,
                    'property_id' => $property->id,
                    'start_date' => $item['start_date'],
                    'end_date' => $item['end_date'],
                ],
                [
                    'total_price' => $property->price_per_week,
                    'status' => $item['status'],
                ]
            );
        }
    }
}
