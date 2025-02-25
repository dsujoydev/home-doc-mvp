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
  '/successful',
];

// Role-specific dashboard routes for redirects
const dashboardRoutes = {
  [ROLES.USER]: '/',
  [ROLES.DOCTOR]: '/doctor/dashboard',
  [ROLES.ADMIN]: '/admin/dashboard',
  [ROLES.SUPERADMIN]: '/admin/dashboard',
  [ROLES.CAREGIVER]: '/caregiver/dashboard',
};

// Role-based route protection
const protectedRoutes = {
  '/doctor': [ROLES.DOCTOR],
  '/admin': [ROLES.ADMIN, ROLES.SUPERADMIN],
  '/caregiver': [ROLES.CAREGIVER],
};

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Allow API routes to pass through
  if (pathname.startsWith('/api')) {
    return NextResponse.next();
  }

  const session = await authClient.getSession();
  const isAuthenticated = !!session;
  const userRole = session?.data?.user?.role as
    | keyof typeof dashboardRoutes
    | undefined;

  // Handle public routes
  const isPublicRoute = publicRoutes.some((route) => pathname === route);
  if (isPublicRoute) {
    // If authenticated user tries to access public routes, redirect to their dashboard
    if (isAuthenticated && userRole) {
      return NextResponse.redirect(
        new URL(dashboardRoutes[userRole], request.url),
      );
    }
    return NextResponse.next();
  }

  // Require authentication for all other routes
  if (!isAuthenticated) {
    const searchParams = new URLSearchParams({ callbackUrl: pathname });
    return NextResponse.redirect(
      new URL(`/sign-in?${searchParams}`, request.url),
    );
  }

  // Handle role-based access for protected routes
  for (const [routePrefix, allowedRoles] of Object.entries(protectedRoutes)) {
    if (
      pathname.startsWith(routePrefix) &&
      userRole &&
      !allowedRoles.includes(userRole as ROLES)
    ) {
      // Redirect to appropriate dashboard based on user's role
      return NextResponse.redirect(
        new URL(dashboardRoutes[userRole], request.url),
      );
    }
  }

  return NextResponse.next();
}

// Configure which routes the middleware applies to
export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|public).*)'],
};
