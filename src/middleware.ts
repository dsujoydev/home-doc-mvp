import { ROLES } from '@/lib/auth/auth-config';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { authClient } from './lib/auth/auth-client';

// Routes that don't require authentication
const publicRoutes = [
  '/sign-in',
  '/sign-up',
  '/doctor-sign-up',
  '/email-verified',
];

// Routes that require specific roles
const roleProtectedRoutes = {
  '/doctor': [ROLES.DOCTOR],
  '/admin': [ROLES.ADMIN, ROLES.SUPERADMIN],
  '/caregiver': [ROLES.CAREGIVER],
};

// Role-specific dashboard routes
const dashboardRoutes = {
  [ROLES.USER]: '/',
  [ROLES.DOCTOR]: '/doctor/dashboard',
  [ROLES.ADMIN]: '/admin/dashboard',
  [ROLES.SUPERADMIN]: '/admin/dashboard',
  [ROLES.CAREGIVER]: '/caregiver/dashboard',
};

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Allow API routes to pass through without authentication check
  if (pathname.startsWith('/api')) {
    return NextResponse.next();
  }

  // Check if the current route is a public route (always accessible)
  const isPublicRoute = publicRoutes.some((route) => pathname === route);
  if (isPublicRoute) {
    return NextResponse.next();
  }

  // For protected routes, check authentication
  const session = await authClient.getSession();

  // If not authenticated and trying to access a protected route, redirect to sign-in
  if (!session) {
    // Don't redirect for public routes
    if (isPublicRoute) {
      return NextResponse.next();
    }

    // Redirect to sign-in for protected routes
    const searchParams = new URLSearchParams({ callbackUrl: pathname });
    return NextResponse.redirect(
      new URL(`/sign-in?${searchParams}`, request.url),
    );
  }

  // User is authenticated - check role-based access
  const userRole = session.data?.user.role as keyof typeof dashboardRoutes;

  // Check if user is trying to access a role-protected route they don't have access to
  for (const [routePrefix, allowedRoles] of Object.entries(
    roleProtectedRoutes,
  )) {
    if (
      pathname.startsWith(routePrefix) &&
      !allowedRoles.includes(userRole as ROLES)
    ) {
      // Redirect to appropriate dashboard based on role
      return NextResponse.redirect(
        new URL(dashboardRoutes[userRole], request.url),
      );
    }
  }

  // If user is authenticated and trying to access sign-in/sign-up pages, redirect to their dashboard
  if (isPublicRoute) {
    const redirectUrl = dashboardRoutes[userRole] || '/';
    return NextResponse.redirect(new URL(redirectUrl, request.url));
  }

  // Allow authenticated users to access routes appropriate for their role
  return NextResponse.next();
}

// Configure which routes the middleware applies to
export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|public).*)'],
};
