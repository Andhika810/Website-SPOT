<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Region;

class RegionController extends Controller
{
    public function index()
    {
        return Region::query()
            ->select(['id','name','slug','hero_image_url'])
            ->orderBy('name')
            ->get();
    }
}