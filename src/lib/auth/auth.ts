import { db } from '@/db';
import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import {
  account,
  session as sessionDb,
  user as userDb,
  verification,
} from '../.././db/schema';

import { sendEmail } from '@/actions/send-email';
// plugins
import { admin, openAPI } from 'better-auth/plugins';

export enum ROLES {
  USER = 'general',
  ADMIN = 'admin',
  SUPERADMIN = 'superadmin',
  DOCTOR = 'doctor',
  CAREGIVER = 'caregiver',
}

export const auth = betterAuth({
  // baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  database: drizzleAdapter(db, {
    provider: 'pg',
    schema: {
      user: userDb,
      session: sessionDb,
      account: account,
      verification: verification,
    },
    usePlural: false,
  }),

  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    // BUG: Prob a bug with updateAge method. It throws an error - Argument `where` of type SessionWhereUniqueInput needs at least one of `id` arguments.
    // As a workaround, set updateAge to a large value for now.
    updateAge: 60 * 60 * 24 * 7, // 7 days (every 7 days the session expiration is updated)
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60, // Cache duration in seconds
    },
  },

  plugins: [
    admin({
      defaultRole: ROLES.USER,
      adminRole: ROLES.ADMIN,
      impersonationSessionDuration: 60 * 60 * 24 * 7,
    }),
    openAPI(),
  ],

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
  },

  emailVerification: {
    sendOnSignUp: true,
    autoSignInAfterVerification: true,
    sendVerificationEmail: async ({ user, token }) => {
      const verificationUrl = `${process.env.BETTER_AUTH_URL}/api/auth/verify-email?token=${token}&callbackURL=${process.env.EMAIL_VERIFICATION_CALLBACK_URL}`;
      await sendEmail({
        to: user.email,
        subject: 'Verify your email address',
        text: `Click the link to verify your email: ${verificationUrl}`,
      });
    },
  },

  user: {
    additionalFields: {
      role: {
        type: 'string',
        values: Object.values(ROLES),
        default: ROLES.USER,
      },
    },
  },
  // emailVerification: {
  //   sendOnSignUp: true,
  //   autoSignInAfterVerification: true,
  //   sendVerificationEmail: async ({ user, token }) => {
  //     const verificationUrl = `${process.env.BETTER_AUTH_URL}/api/auth/verify-email?token=${token}&callbackURL=${process.env.EMAIL_VERIFICATION_CALLBACK_URL}`;
  //     await sendEmail({
  //       to: user.email,
  //       subject: "Verify your email address",
  //       text: `Click the link to verify your email: ${verificationUrl}`,
  //     });
  //   },
  // }

  // socialProviders: {
  //   google: {
  //     clientId: process.env.GOOGLE_CLIENT_ID!,
  //     clientSecret: process.env.GOOGLE_SECRET!,
  //     mapProfileToUser: (profile) => {
  //       return {
  //         firstName: profile.given_name,
  //         lastName: profile.family_name,
  //       };
  //     },
  //   },
  // },

  // advanced: {
  //   cookies: {
  //     session_token: {
  //       name: `${APP_INFO.Prefix.trim().toLowerCase()}.session`,
  //     },
  //   },
  // },

  // user: {
  //   additionalFields: {
  //     role: {
  //       type: 'string',
  //     },
  //   },
  // },
});

export type TSession = typeof auth.$Infer.Session;
