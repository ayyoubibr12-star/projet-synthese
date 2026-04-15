<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Dashboard</title>
    <style>
        :root { --ink:#0f172a; --muted:#64748b; --line:#e2e8f0; --bg:#f8fafc; --card:#fff; --accent:#4f46e5; --danger:#dc2626; }
        body { margin: 0; background: var(--bg); color: var(--ink); font-family: 'Segoe UI', sans-serif; }
        .wrap { max-width: 1200px; margin: 0 auto; padding: 24px; }
        .top { display: flex; justify-content: space-between; align-items: center; gap: 16px; margin-bottom: 20px; }
        h1 { margin: 0; font-size: 30px; }
        .top p { margin: 4px 0 0; color: var(--muted); }
        .logout { border: 0; border-radius: 10px; padding: 10px 14px; background: #111827; color: white; cursor: pointer; font-weight: 600; }
        .grid { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 12px; margin-bottom: 24px; }
        .kpi { background: var(--card); border: 1px solid var(--line); border-radius: 14px; padding: 14px; }
        .kpi small { color: var(--muted); display: block; margin-bottom: 8px; }
        .kpi strong { font-size: 26px; }
        .panel { background: var(--card); border: 1px solid var(--line); border-radius: 14px; margin-bottom: 16px; overflow: hidden; }
        .panel h2 { margin: 0; padding: 14px 16px; border-bottom: 1px solid var(--line); font-size: 18px; }
        table { width: 100%; border-collapse: collapse; }
        th, td { text-align: left; font-size: 14px; padding: 12px 16px; border-bottom: 1px solid #f1f5f9; vertical-align: top; }
        th { color: var(--muted); font-weight: 600; }
        .actions { display: flex; gap: 8px; }
        .btn-danger { border: 0; background: #fee2e2; color: var(--danger); border-radius: 8px; padding: 8px 10px; font-weight: 600; cursor: pointer; }
        .ok { background: #ecfdf5; border: 1px solid #a7f3d0; color: #065f46; border-radius: 10px; padding: 10px; margin-bottom: 14px; }
        @media (max-width: 980px) { .grid { grid-template-columns: repeat(2, minmax(0,1fr)); } }
        @media (max-width: 700px) {
            .top { flex-direction: column; align-items: stretch; }
            .grid { grid-template-columns: 1fr; }
            table, thead, tbody, th, td, tr { display: block; }
            thead { display: none; }
            td { border-bottom: 1px dashed #e2e8f0; }
        }
    </style>
</head>
<body>
    <div class="wrap">
        <div class="top">
            <div>
                <h1>Back-office Demeure</h1>
                <p>Bonjour {{ auth()->user()->name }}, gestion globale de la plateforme.</p>
            </div>
            <form action="{{ route('admin.logout') }}" method="POST">
                @csrf
                <button class="logout" type="submit">Se deconnecter</button>
            </form>
        </div>

        @if (session('status'))
            <div class="ok">{{ session('status') }}</div>
        @endif

        <div class="grid">
            <article class="kpi"><small>Utilisateurs</small><strong>{{ $stats['users'] }}</strong></article>
            <article class="kpi"><small>Annonces</small><strong>{{ $stats['properties'] }}</strong></article>
            <article class="kpi"><small>Reservations</small><strong>{{ $stats['bookings'] }}</strong></article>
            <article class="kpi"><small>Messages contact</small><strong>{{ $stats['contacts'] }}</strong></article>
        </div>

        <section class="panel">
            <h2>Annonces recentes</h2>
            <table>
                <thead><tr><th>ID</th><th>Titre</th><th>Lieu</th><th>Prix/semaine</th><th>Action</th></tr></thead>
                <tbody>
                @forelse ($recentProperties as $property)
                    <tr>
                        <td>{{ $property->id }}</td>
                        <td>{{ $property->title }}</td>
                        <td>{{ $property->location }}</td>
                        <td>{{ $property->price_per_week }} EUR</td>
                        <td>
                            <form action="{{ route('admin.properties.destroy', $property) }}" method="POST" onsubmit="return confirm('Supprimer cette annonce ?');">
                                @csrf
                                @method('DELETE')
                                <button class="btn-danger" type="submit">Supprimer</button>
                            </form>
                        </td>
                    </tr>
                @empty
                    <tr><td colspan="5">Aucune annonce.</td></tr>
                @endforelse
                </tbody>
            </table>
        </section>

        <section class="panel">
            <h2>Reservations recentes</h2>
            <table>
                <thead><tr><th>ID</th><th>Utilisateur</th><th>Annonce</th><th>Periode</th><th>Montant</th></tr></thead>
                <tbody>
                @forelse ($recentBookings as $booking)
                    <tr>
                        <td>{{ $booking->id }}</td>
                        <td>{{ $booking->user?->email }}</td>
                        <td>{{ $booking->property?->title }}</td>
                        <td>{{ $booking->start_date }} au {{ $booking->end_date }}</td>
                        <td>{{ $booking->total_price }} EUR</td>
                    </tr>
                @empty
                    <tr><td colspan="5">Aucune reservation.</td></tr>
                @endforelse
                </tbody>
            </table>
        </section>

        <section class="panel">
            <h2>Messages contact recents</h2>
            <table>
                <thead><tr><th>ID</th><th>Nom</th><th>Email</th><th>Sujet</th><th>Message</th><th>Action</th></tr></thead>
                <tbody>
                @forelse ($recentMessages as $message)
                    <tr>
                        <td>{{ $message->id }}</td>
                        <td>{{ $message->name }}</td>
                        <td>{{ $message->email }}</td>
                        <td>{{ $message->subject }}</td>
                        <td>{{ \Illuminate\Support\Str::limit($message->message, 120) }}</td>
                        <td>
                            <form action="{{ route('admin.contact-messages.destroy', $message) }}" method="POST" onsubmit="return confirm('Supprimer ce message ?');">
                                @csrf
                                @method('DELETE')
                                <button class="btn-danger" type="submit">Supprimer</button>
                            </form>
                        </td>
                    </tr>
                @empty
                    <tr><td colspan="6">Aucun message.</td></tr>
                @endforelse
                </tbody>
            </table>
        </section>
    </div>
</body>
</html>
