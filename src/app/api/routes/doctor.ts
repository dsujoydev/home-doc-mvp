import { db } from '@/db';
import { doctorProfiles, user } from '@/db/schema';
import { authClient } from '@/lib/auth/auth-client';
import { doctorSignupSchema } from '@/validators/doctor-schemas';
import { eq } from 'drizzle-orm';
import { Hono } from 'hono';

export const doctorRoutes = new Hono();

// doctorRouter.use('/signup', authMiddleware);

doctorRoutes.post('/signup', async (c) => {
  try {
    const body = await c.req.json();
    const values = doctorSignupSchema.parse(body);

    // Create user with Better Auth
    const { data, error } = await authClient.signUp.email({
      email: values.email,
      password: values.password,
      name: values.name,
      // role: 'doctor',
    });

    if (error) {
      return c.json({ success: false, error: error.message }, 400);
    }

    const userId = data.user.id;

    await db.update(user).set({ role: 'doctor' }).where(eq(user.id, userId));
    // Insert doctor profile into database
    await db.insert(doctorProfiles).values({
      userId,
      specialization: values.specialization,
      licenseNumber: values.licenseNumber,
      hospital: values.hospital,
      experience: values.experience,
      phone: values.phone,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return c.json(
      {
        success: true,
        message: 'Doctor account created successfully',
        user: data.user,
      },
      201,
    );
  } catch (err) {
    console.error('Doctor signup error:', err);
    if (err instanceof Error) {
      return c.json({ success: false, error: err.message }, 400);
    }
    return c.json({ success: false, error: 'An unknown error occurred' }, 500);
  }
});

// Get all doctors
doctorRoutes.get('/', async (c) => {
  try {
    const doctors = await db
      .select({
        id: doctorProfiles.id,
        name: user.name,
        email: user.email,
        specialization: doctorProfiles.specialization,
        hospital: doctorProfiles.hospital,
        experience: doctorProfiles.experience,
        phone: doctorProfiles.phone,
      })
      .from(doctorProfiles)
      .innerJoin(user, eq(doctorProfiles.userId, user.id));

    return c.json({
      success: true,
      data: doctors,
    });
  } catch (err) {
    console.error('Error fetching doctors:', err);
    return c.json({ success: false, error: 'Failed to fetch doctors' }, 500);
  }
});

// Get doctor by ID
doctorRoutes.get('/:id', async (c) => {
  try {
    const id = c.req.param('id');

    const doctor = await db
      .select({
        id: doctorProfiles.id,
        name: user.name,
        email: user.email,
        specialization: doctorProfiles.specialization,
        hospital: doctorProfiles.hospital,
        experience: doctorProfiles.experience,
        phone: doctorProfiles.phone,
      })
      .from(doctorProfiles)
      .innerJoin(user, eq(doctorProfiles.userId, user.id))
      .where(eq(doctorProfiles.id, id))
      .limit(1);

    if (!doctor.length) {
      return c.json({ success: false, error: 'Doctor not found' }, 404);
    }

    return c.json({
      success: true,
      data: doctor[0],
    });
  } catch (err) {
    console.error('Error fetching doctor:', err);
    return c.json({ success: false, error: 'Failed to fetch doctor' }, 500);
  }
});
