import { authClient } from '@/lib/auth/auth-client';
import { ROLES } from '@/lib/auth/auth-config';
import type { MiddlewareHandler } from 'hono';

const publicApiRoutes: string[] = [
  // '/api/auth/signup',
  // '/api/auth/signin',
  // '/api/auth/verify-email',
];

export const apiMiddleware: MiddlewareHandler = async (c, next) => {
  const path = c.req.path;

  // Allow public API routes
  if (publicApiRoutes.some((route) => path.startsWith(route))) {
    return next();
  }

  // Get session
  const { data: session } = await authClient.getSession();

  // Check authentication
  if (!session?.user) {
    return c.json({ error: 'Unauthorized', status: 401 }, 401);
  }

  const userRole = session.user.role as ROLES;

  // Role-based API protection
  if (path.startsWith('/api/doctor/') && userRole !== ROLES.DOCTOR) {
    return c.json({ error: 'Forbidden', status: 403 }, 403);
  }

  if (
    path.startsWith('/api/admin/') &&
    ![ROLES.ADMIN, ROLES.SUPERADMIN].includes(userRole)
  ) {
    return c.json({ error: 'Forbidden', status: 403 }, 403);
  }

  if (path.startsWith('/api/caregiver/') && userRole !== ROLES.CAREGIVER) {
    return c.json({ error: 'Forbidden', status: 403 }, 403);
  }

  // Add user info to context for route handlers
  c.set('user', session.user);

  await next();
};
