<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AuthApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_register_and_receive_token(): void
    {
        $response = $this->postJson('/api/auth/register', [
            'name' => 'Jean Test',
            'email' => 'jean@test.dev',
            'password' => 'secret123',
        ]);

        $response
            ->assertCreated()
            ->assertJsonStructure([
                'token',
                'user' => ['id', 'email', 'name', 'avatar'],
            ]);

        $this->assertDatabaseHas('users', [
            'email' => 'jean@test.dev',
        ]);
    }

    public function test_user_can_login_and_read_profile(): void
    {
        $user = User::factory()->create([
            'password' => 'secret123',
        ]);

        $loginResponse = $this->postJson('/api/auth/login', [
            'email' => $user->email,
            'password' => 'secret123',
        ]);

        $loginResponse->assertOk()->assertJsonStructure(['token', 'user']);

        $token = $loginResponse->json('token');

        $meResponse = $this
            ->withHeader('Authorization', 'Bearer '.$token)
            ->getJson('/api/auth/me');

        $meResponse->assertOk()->assertJsonPath('user.email', $user->email);
    }
}
