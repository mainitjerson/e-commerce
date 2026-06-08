<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Http\Request;

class LoginController extends Controller
{
    public function login(Request $request)
    {
        $data = $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        $user = User::where('email', $data['email'])->first();

        if (!$user || !Hash::check($data['password'], $user->password))
        {
            return response() -> json(['message' => 'Invalid credentials'], 401);
        }

        $token = $user -> createToken('auth_token')->plainTextToken;

        return response() -> json(['user' => $user, 'token' => $token]);
    }

    public function logout(Request $request)
    {
        $request -> user() -> currentAccessToken() -> delete();
        return response() -> json(['message' => 'Logged out successfully']);
    }
}
