<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Partner extends Model
{
    protected $fillable = [
        'region_id',
        'name',
        'address',
        'car_spots',
        'motor_spots',
        'lat',
        'lng',
        'image_url',
    ];

    public function region(): BelongsTo
    {
        return $this->belongsTo(Region::class);
    }
}