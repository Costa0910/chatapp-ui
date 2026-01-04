import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { ENV } from '@/utils/env';

// Helper to get cookies
async function getTokens() {
    const cookieStore = await cookies();
    return {
        accessToken: cookieStore.get('accessToken')?.value,
        refreshToken: cookieStore.get('refreshToken')?.value,
    };
}

// Helper to set cookies on response
async function setTokenCookies(response: NextResponse, accessToken: string, refreshToken: string) {
    response.cookies.set('accessToken', accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60, // 1 hour
    });
    response.cookies.set('refreshToken', refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 7, // 7 days
    });
}

async function handleRequest(request: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
    const path = (await params).path.join('/');

    // Deduplicate /api if present in both ENV.API_URL and path
    let baseUrl = ENV.API_URL || '';
    if (baseUrl.endsWith('/api') && path.startsWith('api/')) {
        baseUrl = baseUrl.substring(0, baseUrl.length - 4); // Remove trailing /api
    }
    // Handle potential double slash if not stripping
    if (baseUrl.endsWith('/') && path.startsWith('/')) {
        baseUrl = baseUrl.substring(0, baseUrl.length - 1);
    }

    const url = `${baseUrl}/${path}${request.nextUrl.search}`; // Preserve query params

    const { accessToken, refreshToken } = await getTokens();

    const headers = new Headers(request.headers);
    headers.delete('host');
    headers.delete('cookie'); // Don't forward browser cookies
    if (accessToken) {
        headers.set('Authorization', `Bearer ${accessToken}`);
    }

    // Prepare body
    let body: any = null;
    if (['POST', 'PUT', 'PATCH'].includes(request.method)) {
        // Can fail if body is empty or not readable, simple try/catch or buffer
        try {
            body = await request.blob();
        } catch (e) {
            // No body
        }
    }

    const fetchOptions: RequestInit = {
        method: request.method,
        headers,
        body,
        // @ts-ignore
        duplex: 'half', // Required for streaming bodies in some node versions, helpful for proxy
    };

    let response = await fetch(url, fetchOptions);

    // Handle 401 - Token Refresh
    if (response.status === 401 && refreshToken) {
        console.log("Proxy: 401 detected, attempting refresh...");

        // Attempt refresh
        const refreshResponse = await fetch(`${ENV.API_URL}/Auth/refresh`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ accessToken, refreshToken }) // Passing both as typically required
        });

        if (refreshResponse.ok) {
            const data = await refreshResponse.json();
            const newAccessToken = data.accessToken;
            const newRefreshToken = data.refreshToken;

            console.log("Proxy: Refresh successful, retrying request...");

            // Retry original request with new token
            headers.set('Authorization', `Bearer ${newAccessToken}`);

            response = await fetch(url, {
                ...fetchOptions,
                headers,
            });

            // Create response wrapper to set cookies
            // We need to return the *new* response body, but attach set-cookie headers
            // We must copy the response status and headers
            const responseBody = await response.blob();
            const retryResponse = new NextResponse(responseBody, {
                status: response.status,
                statusText: response.statusText,
                headers: response.headers
            });

            await setTokenCookies(retryResponse, newAccessToken, newRefreshToken);
            return retryResponse;
        } else {
            console.log("Proxy: Refresh failed, clearing cookies.");
            // Refresh failed - Clear cookies and return 401
            const responseBody = await response.blob();
            const failedResponse = new NextResponse(responseBody, {
                status: 401,
                statusText: "Unauthorized"
            });
            failedResponse.cookies.delete('accessToken');
            failedResponse.cookies.delete('refreshToken');
            return failedResponse;
        }
    }

    // Standard response forwarding
    // We convert fetch Response to NextResponse
    const responseBody = await response.blob();
    return new NextResponse(responseBody, {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers
    });
}

export async function GET(req: NextRequest, ctx: any) { return handleRequest(req, ctx); }
export async function POST(req: NextRequest, ctx: any) { return handleRequest(req, ctx); }
export async function PUT(req: NextRequest, ctx: any) { return handleRequest(req, ctx); }
export async function DELETE(req: NextRequest, ctx: any) { return handleRequest(req, ctx); }
export async function PATCH(req: NextRequest, ctx: any) { return handleRequest(req, ctx); }
