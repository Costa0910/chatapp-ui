import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
    console.log("Proxy (Middleware) executing for:", request.nextUrl.pathname);
    // Check for refreshToken as a proxy for "authenticated session"
    // We use refreshToken because accessToken might be short-lived and expired,
    // but the session is still valid until refreshToken expires/revoked.
    const hasSession = request.cookies.has('refreshToken')
    const isLoginPage = request.nextUrl.pathname.startsWith('/login')
    const isRegisterPage = request.nextUrl.pathname.startsWith('/register')

    if (!hasSession && !isLoginPage && !isRegisterPage) {
        return NextResponse.redirect(new URL('/login', request.url))
    }

    if (hasSession && (isLoginPage || isRegisterPage)) {
        return NextResponse.redirect(new URL('/home', request.url))
    }

    return NextResponse.next()
}

export const config = {
    matcher: [
        '/home/:path*',
        '/chats/:path*',
        '/groups/:path*',
        '/profile/:path*',
        '/settings/:path*',
        '/notifications/:path*',
        '/login',
        '/register',
    ],
}
