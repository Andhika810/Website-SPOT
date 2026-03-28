<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\RegionController;
use App\Http\Controllers\Api\PartnerController;

Route::get('/', function () {
    return "SPOT API Running";
});

Route::get('/regions', [RegionController::class, 'index']);
Route::get('/partners', [PartnerController::class, 'index']);