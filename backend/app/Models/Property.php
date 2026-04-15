<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Model;

class Property extends Model
{
    use HasFactory;

    protected $fillable = [
        'host_user_id',
        'title',
        'type',
        'location',
        'price_per_week',
        'rating',
        'reviews',
        'beds',
        'baths',
        'guests',
        'image',
        'amenities',
        'description',
    ];

    protected $casts = [
        'amenities' => 'array',
        'rating' => 'float',
    ];

    public function host(): BelongsTo
    {
        return $this->belongsTo(User::class, 'host_user_id');
    }

    public function bookings(): HasMany
    {
        return $this->hasMany(Booking::class);
    }

    public function favorites(): HasMany
    {
        return $this->hasMany(Favorite::class);
    }

    public function toFrontendArray(): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'type' => $this->type,
            'location' => $this->location,
            'pricePerWeek' => $this->price_per_week,
            'rating' => (float) $this->rating,
            'reviews' => $this->reviews,
            'beds' => $this->beds,
            'baths' => $this->baths,
            'guests' => $this->guests,
            'image' => $this->image,
            'amenities' => $this->amenities,
            'description' => $this->description,
        ];
    }
}
