<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class MessageController extends Controller
{
    public function index(int $match): JsonResponse
    {
        return response()->json([
            'match_id' => $match,
            'data' => [
                [
                    'id' => 1,
                    'sender' => 'them',
                    'text' => 'Hi. Your profile feels very calm in a good way.',
                    'time' => '8:12 PM',
                ],
            ],
        ]);
    }

    public function store(Request $request, int $match): JsonResponse
    {
        return response()->json([
            'match_id' => $match,
            'message' => [
                'id' => 2,
                'sender' => 'me',
                'text' => (string) $request->input('text', ''),
            ],
        ], 201);
    }
}
