import { auth } from '@/lib/auth/auth-config';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { handle } from 'hono/vercel';
import { apiMiddleware } from '../middlewares/api-middleware';
import { doctorRoutes } from '../routes/doctor';

export const runtime = 'edge';

const app = new Hono().basePath('/api');

app.use('*', async (c, next) => {
  console.log('Incoming request:', {
    path: c.req.path,
    method: c.req.method,
  });
  await next();
});

app.use('*', cors());

app.on(['POST', 'GET'], '/auth/**', (c) => {
  return auth.handler(c.req.raw);
});

// Apply auth middleware to all routes
// app.use('/doctor/*', apiMiddleware);
// app.use('/admin/*', apiMiddleware);
// app.use('/caregiver/*', apiMiddleware);
app.use('/doctor/signup', apiMiddleware);

// Mount doctor routes
app.route('/doctor', doctorRoutes); // Changed from '/api/doctor' to '/doctor'

// Test route
// app.get('/hello', (c) => {
//   return c.text('Hello Next.js!');
// });

export const GET = handle(app);
export const POST = handle(app);
export const PUT = handle(app);
export const DELETE = handle(app);
