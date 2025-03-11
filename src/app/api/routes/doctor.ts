import { db } from '@/db';
import {
  doctorAvailability,
  doctorProfiles,
  doctorQualifications,
  user,
} from '@/db/schema';
import { authClient } from '@/lib/auth/auth-client';
import { doctorSignupSchema } from '@/validators/doctor-schemas';
import { eq } from 'drizzle-orm';
import { Hono } from 'hono';
import { z } from 'zod';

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
// doctorRoutes.get('/', async (c) => {
//   try {
//     const doctors = await db
//       .select({
//         id: doctorProfiles.id,
//         name: user.name,
//         email: user.email,
//         specialization: doctorProfiles.specialization,
//         hospital: doctorProfiles.hospital,
//         experience: doctorProfiles.experience,
//         phone: doctorProfiles.phone,
//       })
//       .from(doctorProfiles)
//       .innerJoin(user, eq(doctorProfiles.userId, user.id));

//     return c.json({
//       success: true,
//       data: doctors,
//     });
//   } catch (err) {
//     console.error('Error fetching doctors:', err);
//     return c.json({ success: false, error: 'Failed to fetch doctors' }, 500);
//   }
// });

// // Get doctor by ID
// doctorRoutes.get('/:id', async (c) => {
//   try {
//     const id = c.req.param('id');

//     const doctor = await db
//       .select({
//         id: doctorProfiles.id,
//         name: user.name,
//         email: user.email,
//         specialization: doctorProfiles.specialization,
//         hospital: doctorProfiles.hospital,
//         experience: doctorProfiles.experience,
//         phone: doctorProfiles.phone,
//       })
//       .from(doctorProfiles)
//       .innerJoin(user, eq(doctorProfiles.userId, user.id))
//       .where(eq(doctorProfiles.id, id))
//       .limit(1);

//     if (!doctor.length) {
//       return c.json({ success: false, error: 'Doctor not found' }, 404);
//     }

//     return c.json({
//       success: true,
//       data: doctor[0],
//     });
//   } catch (err) {
//     console.error('Error fetching doctor:', err);
//     return c.json({ success: false, error: 'Failed to fetch doctor' }, 500);
//   }
// });

// doctorRoutes.put('/:id', async (c) => {
//   try {
//     const id = c.req.param('id');
//     const body = await c.req.json();

//     // Validate update data
//     const updateSchema = z.object({
//       specialization: z.string().optional(),
//       hospital: z.string().optional(),
//       experience: z.number().optional(),
//       phone: z.string().optional(),
//       licenseNumber: z.string().optional(),
//     });

//     const values = updateSchema.parse(body);

//     // Check if doctor exists
//     const existingDoctor = await db
//       .select({ id: doctorProfiles.id })
//       .from(doctorProfiles)
//       .where(eq(doctorProfiles.id, id))
//       .limit(1);

//     if (!existingDoctor.length) {
//       return c.json({ success: false, error: 'Doctor not found' }, 404);
//     }

//     // Update doctor profile
//     await db
//       .update(doctorProfiles)
//       .set({
//         ...values,
//         updatedAt: new Date(),
//       })
//       .where(eq(doctorProfiles.id, id));

//     // Get updated doctor data
//     const updatedDoctor = await db
//       .select({
//         id: doctorProfiles.id,
//         name: user.name,
//         email: user.email,
//         specialization: doctorProfiles.specialization,
//         hospital: doctorProfiles.hospital,
//         experience: doctorProfiles.experience,
//         phone: doctorProfiles.phone,
//         licenseNumber: doctorProfiles.licenseNumber,
//       })
//       .from(doctorProfiles)
//       .innerJoin(user, eq(doctorProfiles.userId, user.id))
//       .where(eq(doctorProfiles.id, id))
//       .limit(1);

//     return c.json({
//       success: true,
//       message: 'Doctor profile updated successfully',
//       data: updatedDoctor[0],
//     });
//   } catch (err) {
//     console.error('Error updating doctor:', err);
//     if (err instanceof Error) {
//       return c.json({ success: false, error: err.message }, 400);
//     }
//     return c.json({ success: false, error: 'An unknown error occurred' }, 500);
//   }
// });

const selectDoctorProfile = () => {
  return {
    id: doctorProfiles.id,
    user_id: doctorProfiles.userId,
    name: user.name,
    email: user.email,
    specialization: doctorProfiles.specialization,
    subspecialization: doctorProfiles.subspecialization,
    hospital: doctorProfiles.hospital,
    experience: doctorProfiles.experience,
    phone: doctorProfiles.phone,
    gender: doctorProfiles.gender,
    department: doctorProfiles.department,
    consultationFee: doctorProfiles.consultationFee,
    homeVisitFee: doctorProfiles.homeVisitFee,
    onlineConsultationFee: doctorProfiles.onlineConsultationFee,
    offersHomeVisits: doctorProfiles.offersHomeVisits,
    offersOnlineConsultation: doctorProfiles.offersOnlineConsultation,
    about: doctorProfiles.about,
    averageRating: doctorProfiles.averageRating,
    totalRatings: doctorProfiles.totalRatings,
    certificateImage: doctorProfiles.certificateImage,
  };
};

// Helper function to fetch doctor's details (qualifications and availability)
const getDoctorDetails = async (doctorId: string) => {
  const [qualifications, availability] = await Promise.all([
    db
      .select()
      .from(doctorQualifications)
      .where(eq(doctorQualifications.doctorId, doctorId)),
    db
      .select()
      .from(doctorAvailability)
      .where(eq(doctorAvailability.doctorId, doctorId)),
  ]);

  return { qualifications, availability };
};

// Get all doctors with enhanced fields
doctorRoutes.get('/', async (c) => {
  try {
    const doctors = await db
      .select(selectDoctorProfile())
      .from(doctorProfiles)
      .innerJoin(user, eq(doctorProfiles.userId, user.id));

    // Get qualifications and availability for each doctor
    const doctorsWithDetails = await Promise.all(
      doctors.map(async (doctor) => {
        const details = await getDoctorDetails(doctor.id);
        return {
          ...doctor,
          ...details,
        };
      }),
    );

    return c.json({
      success: true,
      data: doctorsWithDetails,
    });
  } catch (err) {
    console.error('Error fetching doctors:', err);
    return c.json({ success: false, error: 'Failed to fetch doctors' }, 500);
  }
});

// Get doctor by ID with enhanced details
doctorRoutes.get('/:id', async (c) => {
  try {
    const id = c.req.param('id');

    const doctor = await db
      .select(selectDoctorProfile())
      .from(doctorProfiles)
      .innerJoin(user, eq(doctorProfiles.userId, user.id))
      .where(eq(doctorProfiles.id, id))
      .limit(1);

    if (!doctor.length) {
      return c.json({ success: false, error: 'Doctor not found' }, 404);
    }

    const details = await getDoctorDetails(id);

    return c.json({
      success: true,
      data: {
        ...doctor[0],
        ...details,
      },
    });
  } catch (err) {
    console.error('Error fetching doctor:', err);
    return c.json({ success: false, error: 'Failed to fetch doctor' }, 500);
  }
});

// Update doctor by ID with enhanced fields
doctorRoutes.put('/:id', async (c) => {
  try {
    const id = c.req.param('id');
    const body = await c.req.json();

    // Validate update data with new fields
    const updateSchema = z.object({
      specialization: z.string().optional(),
      subspecialization: z.string().optional(),
      hospital: z.string().optional(),
      experience: z.number().optional(),
      phone: z.string().optional(),
      licenseNumber: z.string().optional(),
      gender: z.string().optional(),
      department: z.string().optional(),
      consultationFee: z.number().optional(),
      homeVisitFee: z.number().optional(),
      onlineConsultationFee: z.number().optional(),
      offersHomeVisits: z.boolean().optional(),
      offersOnlineConsultation: z.boolean().optional(),
      about: z.string().optional(),
      certificateImage: z.string().optional(),
      // Nested data
      qualifications: z
        .array(
          z.object({
            id: z.string().optional(),
            degree: z.string(),
            institution: z.string(),
            year: z.number().optional(),
          }),
        )
        .optional(),
      availability: z
        .array(
          z.object({
            id: z.string().optional(),
            dayOfWeek: z.string(),
            startTime: z.string(),
            endTime: z.string(),
            isAvailable: z.boolean().optional(),
            maxAppointments: z.number().optional(),
          }),
        )
        .optional(),
    });

    const values = updateSchema.parse(body);
    const { qualifications, availability, ...profileValues } = values;

    // Check if doctor exists
    const existingDoctor = await db
      .select({ id: doctorProfiles.id })
      .from(doctorProfiles)
      .where(eq(doctorProfiles.id, id))
      .limit(1);

    if (!existingDoctor.length) {
      return c.json({ success: false, error: 'Doctor not found' }, 404);
    }

    // Update doctor profile
    await db
      .update(doctorProfiles)
      .set({
        ...profileValues,
        updatedAt: new Date(),
      })
      .where(eq(doctorProfiles.id, id));

    // Handle qualifications updates if provided
    if (qualifications) {
      // First delete existing qualifications
      await db
        .delete(doctorQualifications)
        .where(eq(doctorQualifications.doctorId, id));

      // Then insert new ones
      for (const qual of qualifications) {
        await db.insert(doctorQualifications).values({
          doctorId: id,
          degree: qual.degree,
          institution: qual.institution,
          year: qual.year,
          createdAt: new Date(),
          updatedAt: new Date(),
        });
      }
    }

    // Handle availability updates if provided
    if (availability) {
      // First delete existing availability
      await db
        .delete(doctorAvailability)
        .where(eq(doctorAvailability.doctorId, id));

      // Then insert new ones
      for (const avail of availability) {
        await db.insert(doctorAvailability).values({
          doctorId: id,
          dayOfWeek: avail.dayOfWeek,
          startTime: avail.startTime,
          endTime: avail.endTime,
          isAvailable: avail.isAvailable ?? true,
          maxAppointments: avail.maxAppointments ?? 10,
          createdAt: new Date(),
          updatedAt: new Date(),
        });
      }
    }

    // Get updated doctor data with all related information
    const updatedDoctor = await db
      .select(selectDoctorProfile())
      .from(doctorProfiles)
      .innerJoin(user, eq(doctorProfiles.userId, user.id))
      .where(eq(doctorProfiles.id, id))
      .limit(1);

    const updatedDetails = await getDoctorDetails(id);

    return c.json({
      success: true,
      message: 'Doctor profile updated successfully',
      data: {
        ...updatedDoctor[0],
        ...updatedDetails,
      },
    });
  } catch (err) {
    console.error('Error updating doctor:', err);
    if (err instanceof Error) {
      return c.json({ success: false, error: err.message }, 400);
    }
    return c.json({ success: false, error: 'An unknown error occurred' }, 500);
  }
});
