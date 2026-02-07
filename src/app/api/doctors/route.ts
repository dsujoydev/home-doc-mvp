import { db } from '@/db';
import { doctorProfiles, user } from '@/db/schema';
import { authClient } from '@/lib/auth/auth-client';
import { doctorSignupSchema } from '@/validators/doctor-schemas';
import { eq } from 'drizzle-orm';
import { type NextRequest, NextResponse } from 'next/server';

// GET /api/doctors - Get all doctors
export async function GET() {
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
        consultationFee: doctorProfiles.consultationFee,
        averageRating: doctorProfiles.averageRating,
        totalRatings: doctorProfiles.totalRatings,
      })
      .from(doctorProfiles)
      .innerJoin(user, eq(doctorProfiles.userId, user.id));

    return NextResponse.json({
      success: true,
      data: doctors,
    });
  } catch (err) {
    console.error('Error fetching doctors:', err);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch doctors' },
      { status: 500 },
    );
  }
}

// POST /api/doctors - Create doctor account
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const values = doctorSignupSchema.parse(body);

    // Create user with Better Auth
    const { data, error } = await authClient.signUp.email({
      email: values.email,
      password: values.password,
      name: values.name,
    });

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 },
      );
    }

    const userId = data.user.id;

    // Update user role to doctor
    await db.update(user).set({ role: 'doctor' }).where(eq(user.id, userId));

    // Insert doctor profile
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

    return NextResponse.json(
      {
        success: true,
        message: 'Doctor account created successfully',
        user: data.user,
      },
      { status: 201 },
    );
  } catch (err) {
    console.error('Doctor signup error:', err);
    if (err instanceof Error) {
      return NextResponse.json(
        { success: false, error: err.message },
        { status: 400 },
      );
    }
    return NextResponse.json(
      { success: false, error: 'An unknown error occurred' },
      { status: 500 },
    );
  }
}
