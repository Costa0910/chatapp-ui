import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { ENV } from '@/utils/env';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { email, password } = body;

        // Call the Backend API
        const backendResponse = await fetch(`${ENV.API_URL}/Auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        });

        if (!backendResponse.ok) {
            const error = await backendResponse.text();
            console.error('Login failed', error);
            return NextResponse.json(
                { message: 'Login failed', error },
                { status: backendResponse.status }
            );
        }

        const data = await backendResponse.json();
        const { accessToken, refreshToken } = data;

        // Create the response
        const response = NextResponse.json({ success: true });

        // Set cookies
        const cookieStore = await cookies();

        cookieStore.set('accessToken', accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/',
            maxAge: 60 * 60, // 1 hour (match token expiry)
        });

        cookieStore.set('refreshToken', refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/',
            maxAge: 60 * 60 * 24 * 7, // 7 days (match refresh token expiry)
        });

        return response;

    } catch (error) {
        console.error('Login Route Error:', error);
        return NextResponse.json(
            { message: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
