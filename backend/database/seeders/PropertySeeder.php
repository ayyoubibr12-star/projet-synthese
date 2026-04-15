<?php

namespace Database\Seeders;

use App\Models\Property;
use App\Models\User;
use Illuminate\Database\Seeder;

class PropertySeeder extends Seeder
{
    public function run(): void
    {
        $host = User::firstOrCreate(
            ['email' => 'host@demeure.test'],
            [
                'name' => 'Host Demeure',
                'password' => 'password',
            ]
        );

        $properties = [
            [
                'title' => 'Villa Vue Mer',
                'type' => 'Villa',
                'location' => "Nice, Cote d'Azur",
                'price_per_week' => 1200,
                'rating' => 4.9,
                'reviews' => 124,
                'beds' => 4,
                'baths' => 3,
                'guests' => 8,
                'image' => 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800',
                'amenities' => ['Piscine', 'Wifi', 'AC', 'Parking'],
                'description' => 'Une magnifique villa avec une vue imprenable sur la Mediterranee. Parfaite pour des vacances en famille.',
            ],
            [
                'title' => 'Appartement Design Marais',
                'type' => 'Appartement',
                'location' => 'Paris, France',
                'price_per_week' => 850,
                'rating' => 4.8,
                'reviews' => 89,
                'beds' => 2,
                'baths' => 1,
                'guests' => 4,
                'image' => 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800',
                'amenities' => ['Wifi', 'Cuisine equipee', 'Lave-linge'],
                'description' => 'Situe au coeur du Marais, cet appartement allie charme historique et design moderne.',
            ],
            [
                'title' => 'Chalet aux Pieds des Pistes',
                'type' => 'Chalet',
                'location' => 'Chamonix, Alpes',
                'price_per_week' => 1500,
                'rating' => 4.95,
                'reviews' => 56,
                'beds' => 5,
                'baths' => 4,
                'guests' => 10,
                'image' => 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=800',
                'amenities' => ['Jacuzzi', 'Cheminee', 'Wifi', 'Ski-in/out'],
                'description' => "Le refuge ideal pour vos vacances d'hiver. Spacieux, chaleureux et luxueux.",
            ],
            [
                'title' => 'Maison de Campagne',
                'type' => 'Maison',
                'location' => 'Gordes, Provence',
                'price_per_week' => 980,
                'rating' => 4.7,
                'reviews' => 42,
                'beds' => 3,
                'baths' => 2,
                'guests' => 6,
                'image' => 'https://images.unsplash.com/photo-1472224371017-08207f84aaae?auto=format&fit=crop&q=80&w=800',
                'amenities' => ['Jardin', 'Barbecue', 'Velos', 'Wifi'],
                'description' => 'Une authentique maison provencale entouree de champs de lavande.',
            ],
            [
                'title' => 'Loft Industriel',
                'type' => 'Appartement',
                'location' => 'Lyon, France',
                'price_per_week' => 700,
                'rating' => 4.6,
                'reviews' => 31,
                'beds' => 1,
                'baths' => 1,
                'guests' => 2,
                'image' => 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=800',
                'amenities' => ['Wifi', 'Espace travail', 'Netflix'],
                'description' => "Un loft spacieux dans un ancien batiment industriel, parfait pour les couples.",
            ],
            [
                'title' => 'Villa avec Piscine Privee',
                'type' => 'Villa',
                'location' => 'Marrakech, Maroc',
                'price_per_week' => 1100,
                'rating' => 4.85,
                'reviews' => 112,
                'beds' => 4,
                'baths' => 4,
                'guests' => 8,
                'image' => 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&q=80&w=800',
                'amenities' => ['Piscine', 'Personnel', 'Wifi', 'Petit-dejeuner'],
                'description' => "Une oasis de luxe et de calme a quelques minutes de la place Jemaa el-Fna.",
            ],
            [
                'title' => 'Appartement avec Vue sur la Tour Eiffel',
                'type' => 'Appartement',
                'location' => 'Paris, France',
                'price_per_week' => 1400,
                'rating' => 4.98,
                'reviews' => 210,
                'beds' => 2,
                'baths' => 2,
                'guests' => 4,
                'image' => 'https://images.unsplash.com/photo-1502672023488-70e25813eb80?auto=format&fit=crop&q=80&w=800',
                'amenities' => ['Wifi', 'AC', 'Balcon', 'Cuisine equipee'],
                'description' => 'Un appartement luxueux offrant une vue frontale sur la Tour Eiffel.',
            ],
            [
                'title' => 'Maison de Pecheur',
                'type' => 'Maison',
                'location' => 'Saint-Malo, Bretagne',
                'price_per_week' => 750,
                'rating' => 4.75,
                'reviews' => 34,
                'beds' => 3,
                'baths' => 1,
                'guests' => 5,
                'image' => 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&q=80&w=800',
                'amenities' => ['Bord de mer', 'Wifi', 'Jardin'],
                'description' => 'Une maison de pecheur traditionnelle renovee avec gout, a quelques pas de la mer.',
            ],
        ];

        foreach ($properties as $property) {
            Property::updateOrCreate(
                ['title' => $property['title'], 'location' => $property['location']],
                [...$property, 'host_user_id' => $host->id]
            );
        }
    }
}
