import { boolean, pgEnum, pgTable, text, timestamp } from 'drizzle-orm/pg-core';

export const roleEnum = pgEnum('role', ['general', 'admin', 'superadmin', 'doctor', 'caregiver']);

export const user = pgTable('user', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  emailVerified: boolean('email_verified').notNull(),
  image: text('image'),
  createdAt: timestamp('created_at').notNull(),
  updatedAt: timestamp('updated_at').notNull(),
  role: roleEnum('role').notNull().default('general'),
});

export const session = pgTable('session', {
  id: text('id').primaryKey(),
  expiresAt: timestamp('expires_at').notNull(),
  token: text('token').notNull().unique(),
  createdAt: timestamp('created_at').notNull(),
  updatedAt: timestamp('updated_at').notNull(),
  ipAddress: text('ip_address'),
  userAgent: text('user_agent'),
  userId: text('user_id')
    .notNull()
    .references(() => user.id),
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
  createdAt: timestamp('created_at').notNull(),
  updatedAt: timestamp('updated_at').notNull(),
  role: roleEnum('role').notNull().default('general'),
});

export const verification = pgTable('verification', {
  id: text('id').primaryKey(),
  identifier: text('identifier').notNull(),
  value: text('value').notNull(),
  expiresAt: timestamp('expires_at').notNull(),
  createdAt: timestamp('created_at'),
  updatedAt: timestamp('updated_at'),
});

// export const doctorProfiles = pgTable('doctor_profiles', {
//   id: uuid('id').defaultRandom().primaryKey(),
//   userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
//   specialization: text('specialization').notNull(),
//   licenseNumber: text('license_number').notNull().unique(),
//   hospital: text('hospital').notNull(),
//   experience: integer('experience').notNull().check(sql`experience >= 0`),
//   phone: text('phone').notNull(),
//   createdAt: timestamp('created_at').default(sql`now()`),
//   updatedAt: timestamp('updated_at').default(sql`now()`)
// });

// export type User = typeof users.$inferSelect;
// export type NewUser = typeof users.$inferInsert;

// export type DoctorProfile = typeof doctorProfiles.$inferSelect;
// export type NewDoctorProfile = typeof doctorProfiles.$inferInsert;
