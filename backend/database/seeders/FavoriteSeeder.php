<?php

namespace Database\Seeders;

use App\Models\Favorite;
use App\Models\Property;
use App\Models\User;
use Illuminate\Database\Seeder;

class FavoriteSeeder extends Seeder
{
    public function run(): void
    {
        $user = User::where('email', 'demo@demeure.test')->first();

        if (! $user) {
            return;
        }

        $favoriteTitles = [
            'Villa Vue Mer',
            'Appartement avec Vue sur la Tour Eiffel',
            'Chalet aux Pieds des Pistes',
        ];

        $properties = Property::whereIn('title', $favoriteTitles)->get();

        foreach ($properties as $property) {
            Favorite::firstOrCreate([
                'user_id' => $user->id,
                'property_id' => $property->id,
            ]);
        }
    }
}
