import { auth } from '@/lib/auth/auth-config';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { handle } from 'hono/vercel';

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

// Auth handler for authentication routes
// app.on(['POST', 'GET'], '/auth/**', (c) => {
//   return auth.handler(c.req.raw);
// });
app.on(['POST', 'GET'], '/auth/**', (c) => {
  return auth.handler(c.req.raw);
});

// app.all('/auth/*', (c) => auth.handler(c.req.raw));

// Apply auth middleware to all routes
// app.use('*', authMiddleware);

// Mount doctor routes
// app.route('/auth/doctor', doctorRoutes);

// Regular user signup route
// app.post('/auth/signup', zValidator('json', userSignupSchema), async (c) => {
//   try {
//     const data = c.req.valid('json');
//     const hashedPassword = await bcrypt.hash(data.password, 10);

//     const newUser = await db
//       .insert(users)
//       .values({
//         email: data.email,
//         password: hashedPassword,
//         name: data.name,
//         role: data.role,
//       })
//       .returning();

//     return c.json(
//       {
//         message: 'User created successfully',
//         user: { ...newUser[0], password: undefined },
//       },
//       201,
//     );
//   } catch (error: any) {
//     if (error.code === '23505') {
//       return c.json({ error: 'Email already exists' }, 400);
//     }
//     return c.json({ error: 'Internal server error' }, 500);
//   }
// });

// Test route
// app.get('/hello', (c) => {
//   return c.text('Hello Next.js!');
// });

export const GET = handle(app);
export const POST = handle(app);
export const PUT = handle(app);
export const DELETE = handle(app);
