<?php

namespace Tests\Feature;

use App\Models\Property;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class BookingFavoriteContactApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_authenticated_user_can_book_and_toggle_favorite(): void
    {
        $user = User::factory()->create();
        $token = $user->createToken('test')->plainTextToken;

        $property = Property::create([
            'host_user_id' => $user->id,
            'title' => 'Maison Test',
            'type' => 'Maison',
            'location' => 'Lyon',
            'price_per_week' => 700,
            'rating' => 4.6,
            'reviews' => 10,
            'beds' => 2,
            'baths' => 1,
            'guests' => 4,
            'image' => 'https://example.com/maison.jpg',
            'amenities' => ['Wifi'],
            'description' => 'Maison confortable pour un sejour de qualite au centre de Lyon.',
        ]);

        $bookResponse = $this
            ->withHeader('Authorization', 'Bearer '.$token)
            ->postJson('/api/bookings', [
                'propertyId' => $property->id,
                'startDate' => '2026-05-01',
                'endDate' => '2026-05-10',
            ]);

        $bookResponse
            ->assertCreated()
            ->assertJsonPath('booking.propertyId', $property->id)
            ->assertJsonPath('booking.userId', $user->id);

        $favoriteResponse = $this
            ->withHeader('Authorization', 'Bearer '.$token)
            ->postJson('/api/favorites/'.$property->id);

        $favoriteResponse->assertCreated();

        $listFavorites = $this
            ->withHeader('Authorization', 'Bearer '.$token)
            ->getJson('/api/favorites');

        $listFavorites->assertOk()->assertJsonFragment([$property->id]);

        $deleteFavorite = $this
            ->withHeader('Authorization', 'Bearer '.$token)
            ->deleteJson('/api/favorites/'.$property->id);

        $deleteFavorite->assertOk();
    }

    public function test_contact_message_can_be_sent_without_authentication(): void
    {
        $response = $this->postJson('/api/contact', [
            'name' => 'Client Test',
            'email' => 'client@test.dev',
            'subject' => 'Question',
            'message' => 'Bonjour je souhaite des informations sur une reservation.',
        ]);

        $response->assertCreated();

        $this->assertDatabaseHas('contact_messages', [
            'email' => 'client@test.dev',
            'subject' => 'Question',
        ]);
    }
}
