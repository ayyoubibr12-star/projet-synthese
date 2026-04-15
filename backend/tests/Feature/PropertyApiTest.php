<?php

namespace Tests\Feature;

use App\Models\Property;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PropertyApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_properties_index_returns_list(): void
    {
        Property::create([
            'host_user_id' => null,
            'title' => 'Villa Test',
            'type' => 'Villa',
            'location' => 'Nice',
            'price_per_week' => 1200,
            'rating' => 4.9,
            'reviews' => 14,
            'beds' => 3,
            'baths' => 2,
            'guests' => 6,
            'image' => 'https://example.com/image.jpg',
            'amenities' => ['Wifi'],
            'description' => 'Une belle villa pour passer des vacances en bord de mer.',
        ]);

        $response = $this->getJson('/api/properties');

        $response
            ->assertOk()
            ->assertJsonStructure([
                'properties' => [
                    ['id', 'title', 'pricePerWeek', 'amenities'],
                ],
            ]);
    }

    public function test_authenticated_user_can_create_property(): void
    {
        $user = User::factory()->create();
        $token = $user->createToken('test')->plainTextToken;

        $payload = [
            'title' => 'Appartement Moderne',
            'type' => 'Appartement',
            'location' => 'Paris',
            'pricePerWeek' => 900,
            'beds' => 2,
            'baths' => 1,
            'guests' => 4,
            'image' => 'https://example.com/appartement.jpg',
            'amenities' => ['Wifi', 'Cuisine'],
            'description' => 'Appartement lumineux et moderne au coeur de la ville de Paris.',
            'rating' => 5,
            'reviews' => 0,
        ];

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$token)
            ->postJson('/api/properties', $payload);

        $response->assertCreated()->assertJsonPath('property.title', 'Appartement Moderne');

        $this->assertDatabaseHas('properties', [
            'title' => 'Appartement Moderne',
            'host_user_id' => $user->id,
        ]);
    }
}
