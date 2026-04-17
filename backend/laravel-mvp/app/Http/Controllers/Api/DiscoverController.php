<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class DiscoverController extends Controller
{
    public function index(Request $request)
    {
        return response()->json([
            'data' => [
                [
                    'id' => 1,
                    'name' => 'Aastha',
                    'age' => 24,
                    'location' => 'Kathmandu',
                    'intent' => 'Long-term love',
                    'bio' => 'Architect who loves old courtyards, late evening tea, and long walks after rain.',
                ],
            ],
        ]);
    }
}
