<?php

use App\Http\Controllers\Auth\{RegisterController, LoginController};
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::post('/auth/register', [RegisterController::class, 'register']);
Route::post('auth/login', [LoginController::class, 'login']);

Route::middleware('auth:sanctum')->group(function()
{
    Route::post('/auth/logout', [LoginController::class, 'logout']);
});

