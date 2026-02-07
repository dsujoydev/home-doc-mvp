import { db } from '@/db';
import {
  doctorAvailability,
  doctorProfiles,
  doctorQualifications,
  user,
} from '@/db/schema';
import { eq } from 'drizzle-orm';
import { type NextRequest, NextResponse } from 'next/server';

// GET /api/doctors/[id] - Get doctor by ID
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } },
) {
  try {
    const id = params.id;

    const doctor = await db
      .select({
        id: doctorProfiles.id,
        name: user.name,
        email: user.email,
        specialization: doctorProfiles.specialization,
        hospital: doctorProfiles.hospital,
        experience: doctorProfiles.experience,
        phone: doctorProfiles.phone,
        consultationFee: doctorProfiles.consultationFee,
        education: doctorProfiles.education,
        about: doctorProfiles.about,
        averageRating: doctorProfiles.averageRating,
        totalRatings: doctorProfiles.totalRatings,
      })
      .from(doctorProfiles)
      .innerJoin(user, eq(doctorProfiles.userId, user.id))
      .where(eq(doctorProfiles.id, id))
      .limit(1);

    if (!doctor.length) {
      return NextResponse.json(
        { success: false, error: 'Doctor not found' },
        { status: 404 },
      );
    }

    // Get qualifications and availability
    const [qualifications, availability] = await Promise.all([
      db
        .select()
        .from(doctorQualifications)
        .where(eq(doctorQualifications.doctorId, id)),
      db
        .select()
        .from(doctorAvailability)
        .where(eq(doctorAvailability.doctorId, id)),
    ]);

    return NextResponse.json({
      success: true,
      data: {
        ...doctor[0],
        qualifications,
        availability,
      },
    });
  } catch (err) {
    console.error('Error fetching doctor:', err);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch doctor' },
      { status: 500 },
    );
  }
}

// PUT /api/doctors/[id] - Update doctor profile
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } },
) {
  try {
    const id = params.id;
    const body = await request.json();

    // Validate update data
    const updateSchema = {
      specialization: 'string',
      hospital: 'string',
      experience: 'number',
      phone: 'string',
      licenseNumber: 'string',
      consultationFee: 'number',
      education: 'string',
      about: 'string',
    };

    // Update doctor profile
    await db
      .update(doctorProfiles)
      .set({
        ...body,
        updatedAt: new Date(),
      })
      .where(eq(doctorProfiles.id, id));

    // Get updated doctor data
    const updatedDoctor = await db
      .select({
        id: doctorProfiles.id,
        name: user.name,
        email: user.email,
        specialization: doctorProfiles.specialization,
        hospital: doctorProfiles.hospital,
        experience: doctorProfiles.experience,
        phone: doctorProfiles.phone,
        consultationFee: doctorProfiles.consultationFee,
        education: doctorProfiles.education,
        about: doctorProfiles.about,
      })
      .from(doctorProfiles)
      .innerJoin(user, eq(doctorProfiles.userId, user.id))
      .where(eq(doctorProfiles.id, id))
      .limit(1);

    return NextResponse.json({
      success: true,
      message: 'Doctor profile updated successfully',
      data: updatedDoctor[0],
    });
  } catch (err) {
    console.error('Error updating doctor:', err);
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
