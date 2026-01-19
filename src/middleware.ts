import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
    function middleware(req) {
        const token = req.nextauth.token;
        const path = req.nextUrl.pathname;

        if (path.startsWith('/admin') && token?.role !== 'ADMIN' && token?.role !== 'NGO_ADMIN') {
            return NextResponse.redirect(new URL('/dashboard', req.url));
        }

        if (path.startsWith('/dashboard') && !token) {
            return NextResponse.redirect(new URL('/', req.url));
        }

        // Allow users to access /dashboard, even if they are ADMIN, or maybe redirect ADMIN to /admin?
        // For now, let's keep it simple. If ADMIN goes to /dashboard, they see it (or we can redirect).
        // Let's redirect admins to /admin if they try to hit /dashboard/
        if (path.startsWith('/dashboard') && (token?.role === 'ADMIN' || token?.role === 'NGO_ADMIN')) {
            return NextResponse.redirect(new URL('/admin/dashboard', req.url));
        }
    },
    {
        callbacks: {
            authorized: ({ token }) => !!token,
        },
        pages: {
            signIn: '/'
        }
    }
);

export const config = {
    matcher: ['/dashboard/:path*', '/admin/:path*'],
};
