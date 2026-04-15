<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Login</title>
    <style>
        body { margin: 0; font-family: 'Segoe UI', sans-serif; background: linear-gradient(135deg, #f8fafc, #e0e7ff); min-height: 100vh; display: grid; place-items: center; }
        .card { width: min(420px, calc(100vw - 32px)); background: #fff; border-radius: 18px; box-shadow: 0 20px 40px rgba(15,23,42,.12); padding: 28px; }
        h1 { margin: 0 0 8px; font-size: 28px; color: #0f172a; }
        p { margin: 0 0 20px; color: #475569; }
        label { display: block; margin-bottom: 6px; color: #334155; font-weight: 600; font-size: 14px; }
        input[type="email"], input[type="password"] { width: 100%; box-sizing: border-box; border: 1px solid #cbd5e1; border-radius: 10px; padding: 10px 12px; margin-bottom: 14px; }
        .remember { display: flex; align-items: center; gap: 8px; margin: 6px 0 16px; color: #334155; font-size: 14px; }
        button { width: 100%; border: 0; border-radius: 10px; padding: 12px; font-weight: 700; background: #4f46e5; color: white; cursor: pointer; }
        .error { background: #fef2f2; border: 1px solid #fecaca; color: #b91c1c; border-radius: 10px; padding: 10px; margin-bottom: 14px; }
        .ok { background: #ecfdf5; border: 1px solid #a7f3d0; color: #065f46; border-radius: 10px; padding: 10px; margin-bottom: 14px; }
        .hint { margin-top: 14px; font-size: 13px; color: #64748b; }
    </style>
</head>
<body>
    <div class="card">
        <h1>Admin Demeure</h1>
        <p>Connectez-vous pour moderer les annonces et messages.</p>

        @if (session('status'))
            <div class="ok">{{ session('status') }}</div>
        @endif

        @if ($errors->any())
            <div class="error">{{ $errors->first() }}</div>
        @endif

        <form method="POST" action="{{ route('admin.login.submit') }}">
            @csrf
            <label for="email">Email</label>
            <input id="email" type="email" name="email" required value="{{ old('email') }}" autocomplete="email">

            <label for="password">Mot de passe</label>
            <input id="password" type="password" name="password" required autocomplete="current-password">

            <label class="remember">
                <input type="checkbox" name="remember" value="1">
                Se souvenir de moi
            </label>

            <button type="submit">Se connecter</button>
        </form>

        <p class="hint">Compte seed admin: admin@demeure.test / password</p>
    </div>
</body>
</html>
