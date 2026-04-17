<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;

class AuthController extends Controller
{
    public function register(): JsonResponse
    {
        return response()->json(['message' => 'Registered'], 201);
    }

    public function login(): JsonResponse
    {
        return response()->json(['message' => 'Logged in', 'token' => 'demo-token']);
    }

    public function logout(): JsonResponse
    {
        return response()->json(['message' => 'Logged out']);
    }
}
