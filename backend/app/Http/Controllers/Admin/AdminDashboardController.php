<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\ContactMessage;
use App\Models\Property;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\View\View;

class AdminDashboardController extends Controller
{
    public function index(): View
    {
        return view('admin.dashboard', [
            'stats' => [
                'users' => User::count(),
                'properties' => Property::count(),
                'bookings' => Booking::count(),
                'contacts' => ContactMessage::count(),
            ],
            'recentProperties' => Property::query()->latest('id')->take(10)->get(),
            'recentBookings' => Booking::query()->with(['property', 'user'])->latest('id')->take(10)->get(),
            'recentMessages' => ContactMessage::query()->latest('id')->take(10)->get(),
        ]);
    }

    public function destroyProperty(Property $property): RedirectResponse
    {
        $property->delete();

        return back()->with('status', 'Annonce supprimee.');
    }

    public function destroyContactMessage(ContactMessage $contactMessage): RedirectResponse
    {
        $contactMessage->delete();

        return back()->with('status', 'Message supprime.');
    }
}
