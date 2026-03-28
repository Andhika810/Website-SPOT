<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Database\Seeders\RegionSeeder;
use Database\Seeders\PartnerSeeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            RegionSeeder::class,
            PartnerSeeder::class,
        ]);
    }
}