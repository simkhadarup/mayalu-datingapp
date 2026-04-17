<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;

class LikeController extends Controller
{
    public function store(int $user): JsonResponse
    {
        return response()->json([
            'liked_user_id' => $user,
            'is_match' => true,
        ], 201);
    }
}
