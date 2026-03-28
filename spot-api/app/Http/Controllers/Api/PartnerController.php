<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Partner;
use Illuminate\Http\Request;

class PartnerController extends Controller
{
    public function index(Request $request)
    {
        $q = Partner::query()
            ->select([
                'id','region_id','name','address',
                'car_spots','motor_spots',
                'lat','lng','image_url'
            ])
            ->with(['region:id,name,slug']);

        if ($request->filled('region_id')) {
            $q->where('region_id', $request->integer('region_id'));
        }

        return $q->orderBy('name')->paginate(6);
    }
}