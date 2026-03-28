<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Region;

class RegionSeeder extends Seeder
{
    public function run(): void
    {
        Region::create([
            'name' => 'Bogor',
            'slug' => 'bogor',
            'hero_image_url' => 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee'
        ]);

        Region::create([
            'name' => 'Jakarta Pusat',
            'slug' => 'jakarta-pusat',
            'hero_image_url' => 'https://images.unsplash.com/photo-1526481280695-3c687fd5432c'
        ]);
    }
}