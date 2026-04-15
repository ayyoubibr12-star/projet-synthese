<?php

namespace Database\Seeders;

use App\Models\ContactMessage;
use Illuminate\Database\Seeder;

class ContactMessageSeeder extends Seeder
{
    public function run(): void
    {
        $messages = [
            [
                'name' => 'Marie Dubois',
                'email' => 'marie@example.com',
                'subject' => 'Question sur une reservation',
                'message' => 'Bonjour, je souhaite savoir si la villa a Nice accepte les animaux de compagnie.',
            ],
            [
                'name' => 'Thomas Martin',
                'email' => 'thomas@example.com',
                'subject' => 'Devenir hote',
                'message' => 'Je veux publier mon appartement a Bordeaux, pouvez-vous m aider avec le processus ?',
            ],
            [
                'name' => 'Sara Benali',
                'email' => 'sara@example.com',
                'subject' => 'Partenariat',
                'message' => 'Nous sommes une conciergerie locale et aimerions discuter d un partenariat.',
            ],
        ];

        foreach ($messages as $item) {
            ContactMessage::updateOrCreate(
                ['email' => $item['email'], 'subject' => $item['subject']],
                ['name' => $item['name'], 'message' => $item['message']]
            );
        }
    }
}
