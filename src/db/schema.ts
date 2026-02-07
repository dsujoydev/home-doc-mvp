import {
  boolean,
  integer,
  numeric,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';

// Simplified role system - only 2 roles
export const roleEnum = pgEnum('role', ['user', 'doctor']);

export const timestampFields = {
  createdAt: timestamp('created_at').notNull(),
  updatedAt: timestamp('updated_at').notNull(),
} as const;

export const user = pgTable('user', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  emailVerified: boolean('email_verified').notNull(),
  image: text('image'),
  role: roleEnum('role').notNull().default('user'),
  ...timestampFields,
});

export const session = pgTable('session', {
  id: text('id').primaryKey(),
  expiresAt: timestamp('expires_at').notNull(),
  token: text('token').notNull().unique(),
  ipAddress: text('ip_address'),
  userAgent: text('user_agent'),
  userId: text('user_id')
    .notNull()
    .references(() => user.id),
  ...timestampFields,
});

export const account = pgTable('account', {
  id: text('id').primaryKey(),
  accountId: text('account_id').notNull(),
  providerId: text('provider_id').notNull(),
  userId: text('user_id')
    .notNull()
    .references(() => user.id),
  accessToken: text('access_token'),
  refreshToken: text('refresh_token'),
  idToken: text('id_token'),
  accessTokenExpiresAt: timestamp('access_token_expires_at'),
  refreshTokenExpiresAt: timestamp('refresh_token_expires_at'),
  scope: text('scope'),
  password: text('password'),
  ...timestampFields,
});

export const verification = pgTable('verification', {
  id: text('id').primaryKey(),
  identifier: text('identifier').notNull(),
  value: text('value').notNull(),
  expiresAt: timestamp('expires_at').notNull(),
  ...timestampFields,
});

export const doctorProfiles = pgTable('doctor_profiles', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: text('user_id')
    .references(() => user.id, { onDelete: 'cascade' })
    .notNull(),
  specialization: text('specialization').notNull(),
  licenseNumber: text('license_number').notNull().unique(),
  hospital: text('hospital').notNull(),
  experience: integer('experience').notNull().default(0),
  phone: text('phone').notNull(),
  // Simplified fields - removed multiple service types
  consultationFee: integer('consultation_fee').default(0),
  education: text('education'),
  about: text('about'),
  averageRating: numeric('average_rating').default('0'),
  totalRatings: integer('total_ratings').default(0),
  certificateImage: text('certificate_image'),
  ...timestampFields,
});

// Simplified availability - removed complex scheduling
export const doctorAvailability = pgTable('doctor_availability', {
  id: uuid('id').defaultRandom().primaryKey(),
  doctorId: uuid('doctor_id')
    .references(() => doctorProfiles.id, { onDelete: 'cascade' })
    .notNull(),
  dayOfWeek: text('day_of_week').notNull(), // 'MON', 'TUE', 'WED', etc.
  startTime: text('start_time').notNull(), // '09:00'
  endTime: text('end_time').notNull(), // '17:00'
  isAvailable: boolean('is_available').default(true),
  ...timestampFields,
});

export const doctorQualifications = pgTable('doctor_qualifications', {
  id: uuid('id').defaultRandom().primaryKey(),
  doctorId: uuid('doctor_id')
    .references(() => doctorProfiles.id, { onDelete: 'cascade' })
    .notNull(),
  degree: text('degree').notNull(),
  institution: text('institution').notNull(),
  year: integer('year'),
  ...timestampFields,
});

// New table for appointments
export const appointments = pgTable('appointments', {
  id: uuid('id').defaultRandom().primaryKey(),
  patientId: text('patient_id')
    .references(() => user.id, { onDelete: 'cascade' })
    .notNull(),
  doctorId: uuid('doctor_id')
    .references(() => doctorProfiles.id, { onDelete: 'cascade' })
    .notNull(),
  appointmentDate: timestamp('appointment_date').notNull(),
  appointmentTime: text('appointment_time').notNull(), // '14:30'
  status: text('status').notNull().default('pending'), // 'pending', 'confirmed', 'cancelled', 'completed'
  notes: text('notes'),
  ...timestampFields,
});

// export type User = typeof users.$inferSelect;
// export type NewUser = typeof users.$inferInsert;

// export type DoctorProfile = typeof doctorProfiles.$inferSelect;
// export type NewDoctorProfile = typeof doctorProfiles.$inferInsert;
