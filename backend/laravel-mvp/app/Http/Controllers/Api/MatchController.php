<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;

class MatchController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([
            'data' => [
                [
                    'id' => 101,
                    'name' => 'Ritika',
                    'status' => 'Matched 2h ago',
                    'preview' => 'You both like slow, thoughtful conversations.',
                ],
            ],
        ]);
    }

    public function show(int $match): JsonResponse
    {
        return response()->json([
            'id' => $match,
            'users' => [1, 2],
            'status' => 'active',
        ]);
    }
}
