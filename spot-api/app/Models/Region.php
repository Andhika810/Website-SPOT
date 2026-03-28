<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Region extends Model
{
    protected $fillable = [
        'name',
        'slug',
        'hero_image_url',
    ];

    public function partners(): HasMany
    {
        return $this->hasMany(Partner::class);
    }
}