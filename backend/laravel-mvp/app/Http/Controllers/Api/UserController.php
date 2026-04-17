<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class UserController extends Controller
{
    public function me(Request $request): JsonResponse
    {
        return response()->json([
            'id' => 1,
            'name' => 'MAYALU User',
            'bio' => 'Intentional, calm, and open to meaningful connection.',
        ]);
    }

    public function update(Request $request): JsonResponse
    {
        return response()->json([
            'message' => 'Profile updated',
            'data' => $request->only(['name', 'age', 'gender', 'looking_for', 'bio']),
        ]);
    }
}
