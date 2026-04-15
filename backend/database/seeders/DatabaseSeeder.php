<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'demo@demeure.test'],
            [
                'name' => 'Demo User',
                'password' => 'password',
                'is_admin' => false,
            ]
        );

        User::updateOrCreate(
            ['email' => 'admin@demeure.test'],
            [
                'name' => 'Admin Demeure',
                'password' => 'password',
                'is_admin' => true,
            ]
        );

        $this->call([
            PropertySeeder::class,
            BookingSeeder::class,
            FavoriteSeeder::class,
            ContactMessageSeeder::class,
        ]);
    }
}
