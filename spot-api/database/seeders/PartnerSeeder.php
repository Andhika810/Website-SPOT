<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Region;
use App\Models\Partner;

class PartnerSeeder extends Seeder
{
    public function run(): void
    {
        $bogor = Region::where('slug', 'bogor')->first();
        $jkp   = Region::where('slug', 'jakarta-pusat')->first();

        Partner::insert([
            [
                'region_id' => $bogor->id,
                'name' => 'Mitra Bogor 1',
                'address' => 'Jl. Pajajaran, Bogor',
                'car_spots' => 100,
                'motor_spots' => 300,
                'lat' => -6.595038,
                'lng' => 106.816635,
                'image_url' => 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'region_id' => $jkp->id,
                'name' => 'Mitra Jakarta 1',
                'address' => 'Menteng, Jakarta Pusat',
                'car_spots' => 80,
                'motor_spots' => 220,
                'lat' => -6.194450,
                'lng' => 106.822919,
                'image_url' => 'https://images.unsplash.com/photo-1502877338535-766e1452684a',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}