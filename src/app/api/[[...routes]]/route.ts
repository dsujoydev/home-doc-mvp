import { db } from '@/lib/db';
import { doctorProfiles, users } from '@/lib/db/schema';
import { zValidator } from '@hono/zod-validator';
import bcrypt from 'bcrypt';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { handle } from 'hono/vercel';
import { z } from 'zod';

const app = new Hono().basePath('/api');

app.use('*', cors());

const userSignupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(2),
  role: z.enum(['admin', 'doctor', 'general']),
});

const doctorSignupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(2),
  specialization: z.string(),
  licenseNumber: z.string(),
  hospital: z.string(),
  experience: z.number().min(0),
  phone: z.string(),
});

app.post('/auth/signup', zValidator('json', userSignupSchema), async (c) => {
  try {
    const data = c.req.valid('json');
    const hashedPassword = await bcrypt.hash(data.password, 10);

    const newUser = await db
      .insert(users)
      .values({
        email: data.email,
        password: hashedPassword,
        name: data.name,
        role: data.role,
      })
      .returning();

    return c.json(
      {
        message: 'User created successfully',
        user: { ...newUser[0], password: undefined },
      },
      201,
    );
  } catch (error: any) {
    if (error.code === '23505') {
      // Unique violation
      return c.json({ error: 'Email already exists' }, 400);
    }
    return c.json({ error: 'Internal server error' }, 500);
  }
});

app.post(
  '/auth/doctor/signup',
  zValidator('json', doctorSignupSchema),
  async (c) => {
    try {
      const data = c.req.valid('json');
      const hashedPassword = await bcrypt.hash(data.password, 10);

      const newUser = await db.transaction(async (tx) => {
        const [user] = await tx
          .insert(users)
          .values({
            email: data.email,
            password: hashedPassword,
            name: data.name,
            role: 'doctor',
          })
          .returning();

        const [profile] = await tx
          .insert(doctorProfiles)
          .values({
            userId: user.id,
            specialization: data.specialization,
            licenseNumber: data.licenseNumber,
            hospital: data.hospital,
            experience: data.experience,
            phone: data.phone,
          })
          .returning();

        return { user, profile };
      });

      return c.json(
        {
          message: 'Doctor account created successfully',
          data: {
            ...newUser.user,
            password: undefined,
            profile: newUser.profile,
          },
        },
        201,
      );
    } catch (error: any) {
      if (error.code === '23505') {
        return c.json(
          {
            error: 'Email or license number already exists',
          },
          400,
        );
      }
      return c.json({ error: 'Internal server error' }, 500);
    }
  },
);

export const GET = handle(app);
export const POST = handle(app);
export const PUT = handle(app);
export const DELETE = handle(app);
