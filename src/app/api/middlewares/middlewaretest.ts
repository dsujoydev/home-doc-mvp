import { ROLES } from '@/lib/auth/auth-config';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { authClient } from '../../../lib/auth/auth-client';

const publicRoutes = [
  '/sign-in',
  '/sign-up',
  '/doctor-sign-up',
  '/email-verified',
];

const roleRoutes = {
  [ROLES.USER]: '/',
  [ROLES.DOCTOR]: '/doctor/dashboard',
  [ROLES.ADMIN]: '/admin/dashboard',
  [ROLES.SUPERADMIN]: '/admin/dashboard',
  [ROLES.CAREGIVER]: '/caregiver/dashboard',
};

export async function middleware(request: NextRequest) {
  const { data: session } = await authClient.getSession();
  const pathname = request.nextUrl.pathname;

  const isPublicRoute = publicRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );

  // Allow API routes
  if (pathname.startsWith('/api')) {
    return NextResponse.next();
  }

  // Handle public routes
  if (isPublicRoute) {
    // Only redirect if user is logged in
    if (session?.user) {
      return NextResponse.redirect(
        new URL(roleRoutes[session.user.role as ROLES] || '/', request.url),
      );
    }
    return NextResponse.next();
  }

  // Require authentication
  // if (!session?.user) {
  //   const searchParams = new URLSearchParams({ callbackUrl: pathname });
  //   return NextResponse.redirect(
  //     new URL(`/sign-in?${searchParams}`, request.url),
  //   );
  // }

  const userRole = session?.user.role as ROLES;

  // Role-based route protection
  // if (pathname.startsWith('/doctor') && userRole !== ROLES.DOCTOR) {
  //   return NextResponse.redirect(new URL(roleRoutes[userRole], request.url));
  // }

  if (
    pathname.startsWith('/admin') &&
    ![ROLES.ADMIN, ROLES.SUPERADMIN].includes(userRole)
  ) {
    return NextResponse.redirect(new URL(roleRoutes[userRole], request.url));
  }

  if (pathname.startsWith('/caregiver') && userRole !== ROLES.CAREGIVER) {
    return NextResponse.redirect(new URL(roleRoutes[userRole], request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|public).*)'],
};
