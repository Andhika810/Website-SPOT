<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/test', function () {
    return response()->json([
        'message' => 'API Laravel berjalan',
        'status' => true,
    ]);
});

Route::get('/regions', function () {
    return response()->json([
        [
            'id' => 1,
            'name' => 'Jakarta Selatan',
            'hero_image_url' => asset('storage/regions/jakarta-selatan.webp'),
        ],
        [
            'id' => 2,
            'name' => 'Jakarta Barat',
            'hero_image_url' => asset('storage/regions/jakarta-barat.webp'),
        ],
        [
            'id' => 3,
            'name' => 'Jakarta Timur',
            'hero_image_url' => asset('storage/regions/jakarta-timur.webp'),
        ],
        [
            'id' => 4,
            'name' => 'Jakarta Utara',
            'hero_image_url' => asset('storage/regions/jakarta-utara.webp'),
        ],
    ]);
});

Route::get('/partners', function (Request $request) {
    $regionId = (int) $request->query('region_id', 1);
    $page = (int) $request->query('page', 1);
    $perPage = 4;

    $all = [
        1 => [
            [
                'id' => 1,
                'name' => 'Kemang Park',
                'address' => 'Jl. Kemang Raya, Jakarta Selatan',
                'image_url' => 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=1200&auto=format&fit=crop',
                'car_spots' => 120,
                'motor_spots' => 250,
                'region' => ['name' => 'Jakarta Selatan'],
            ],
            [
                'id' => 2,
                'name' => 'Simatupang Hub Parking',
                'address' => 'Jl. TB Simatupang, Jakarta Selatan',
                'image_url' => 'https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?q=80&w=1200&auto=format&fit=crop',
                'car_spots' => 90,
                'motor_spots' => 180,
                'region' => ['name' => 'Jakarta Selatan'],
            ],
            [
                'id' => 3,
                'name' => 'Fatmawati Square Parking',
                'address' => 'Jl. Fatmawati, Jakarta Selatan',
                'image_url' => 'https://images.unsplash.com/photo-1519583272095-6433daf26b6e?q=80&w=1200&auto=format&fit=crop',
                'car_spots' => 110,
                'motor_spots' => 210,
                'region' => ['name' => 'Jakarta Selatan'],
            ],
            [
                'id' => 4,
                'name' => 'Cipete Point Parking',
                'address' => 'Jl. Cipete Raya, Jakarta Selatan',
                'image_url' => 'https://images.unsplash.com/photo-1519583272095-6433daf26b6e?q=80&w=1200&auto=format&fit=crop',
                'car_spots' => 75,
                'motor_spots' => 165,
                'region' => ['name' => 'Jakarta Selatan'],
            ],
        ],
        2 => [
            [
                'id' => 5,
                'name' => 'Panjang Central Parking',
                'address' => 'Jl. Panjang, Jakarta Barat',
                'image_url' => 'https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1200&auto=format&fit=crop',
                'car_spots' => 100,
                'motor_spots' => 300,
                'region' => ['name' => 'Jakarta Barat'],
            ],
            [
                'id' => 6,
                'name' => 'Daan Mogot Park',
                'address' => 'Jl. Daan Mogot, Jakarta Barat',
                'image_url' => 'https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?q=80&w=1200&auto=format&fit=crop',
                'car_spots' => 70,
                'motor_spots' => 160,
                'region' => ['name' => 'Jakarta Barat'],
            ],
            [
                'id' => 7,
                'name' => 'Kembangan City Parking',
                'address' => 'Jl. Kembangan, Jakarta Barat',
                'image_url' => 'https://images.unsplash.com/photo-1519583272095-6433daf26b6e?q=80&w=1200&auto=format&fit=crop',
                'car_spots' => 95,
                'motor_spots' => 200,
                'region' => ['name' => 'Jakarta Barat'],
            ],
            [
                'id' => 8,
                'name' => 'Puri Indah Parking Hub',
                'address' => 'Jl. Puri Indah, Jakarta Barat',
                'image_url' => 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=1200&auto=format&fit=crop',
                'car_spots' => 88,
                'motor_spots' => 175,
                'region' => ['name' => 'Jakarta Barat'],
            ],
        ],
        3 => [
            [
                'id' => 9,
                'name' => 'Bekasi Gateway Parking',
                'address' => 'Jl. Raya Bekasi, Jakarta Timur',
                'image_url' => 'https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?q=80&w=1200&auto=format&fit=crop',
                'car_spots' => 80,
                'motor_spots' => 220,
                'region' => ['name' => 'Jakarta Timur'],
            ],
            [
                'id' => 10,
                'name' => 'Pemuda Corner Parking',
                'address' => 'Jl. Pemuda, Jakarta Timur',
                'image_url' => 'https://images.unsplash.com/photo-1519583272095-6433daf26b6e?q=80&w=1200&auto=format&fit=crop',
                'car_spots' => 92,
                'motor_spots' => 205,
                'region' => ['name' => 'Jakarta Timur'],
            ],
            [
                'id' => 11,
                'name' => 'Matraman Urban Parking',
                'address' => 'Jl. Matraman, Jakarta Timur',
                'image_url' => 'https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?q=80&w=1200&auto=format&fit=crop',
                'car_spots' => 76,
                'motor_spots' => 155,
                'region' => ['name' => 'Jakarta Timur'],
            ],
            [
                'id' => 12,
                'name' => 'Otista Smart Parking',
                'address' => 'Jl. Otista, Jakarta Timur',
                'image_url' => 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=1200&auto=format&fit=crop',
                'car_spots' => 85,
                'motor_spots' => 210,
                'region' => ['name' => 'Jakarta Timur'],
            ],
        ],
        4 => [
            [
                'id' => 13,
                'name' => 'Yos Sudarso Parking Point',
                'address' => 'Jl. Yos Sudarso, Jakarta Utara',
                'image_url' => 'https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?q=80&w=1200&auto=format&fit=crop',
                'car_spots' => 90,
                'motor_spots' => 200,
                'region' => ['name' => 'Jakarta Utara'],
            ],
            [
                'id' => 14,
                'name' => 'Sunter Avenue Parking',
                'address' => 'Jl. Sunter, Jakarta Utara',
                'image_url' => 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=1200&auto=format&fit=crop',
                'car_spots' => 72,
                'motor_spots' => 165,
                'region' => ['name' => 'Jakarta Utara'],
            ],
            [
                'id' => 15,
                'name' => 'Kelapa Gading Parking Hub',
                'address' => 'Jl. Kelapa Gading, Jakarta Utara',
                'image_url' => 'https://images.unsplash.com/photo-1519583272095-6433daf26b6e?q=80&w=1200&auto=format&fit=crop',
                'car_spots' => 98,
                'motor_spots' => 240,
                'region' => ['name' => 'Jakarta Utara'],
            ],
            [
                'id' => 16,
                'name' => 'Pluit Bay Parking',
                'address' => 'Jl. Pluit, Jakarta Utara',
                'image_url' => 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=1200&auto=format&fit=crop',
                'car_spots' => 83,
                'motor_spots' => 190,
                'region' => ['name' => 'Jakarta Utara'],
            ],
        ],
    ];

    $regionData = $all[$regionId] ?? [];
    $total = count($regionData);
    $lastPage = (int) ceil($total / $perPage);
    $offset = ($page - 1) * $perPage;
    $data = array_slice($regionData, $offset, $perPage);

    return response()->json([
        'current_page' => $page,
        'data' => $data,
        'last_page' => max($lastPage, 1),
        'total' => $total,
        'per_page' => $perPage,
    ]);
});