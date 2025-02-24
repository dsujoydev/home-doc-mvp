// import { db } from '@/db';
// import { doctorProfiles, users } from '@/db/schema';
// import { zValidator } from '@hono/zod-validator';
// import { doctorSignupSchema } from '../validators/auth';
// import bcrypt from 'bcrypt';
import { Hono } from 'hono';

const doctorRoutes = new Hono();

// doctorRoutes.post('/signup', zValidator('json', doctorSignupSchema), async (c) => {
//   try {
//     const data = c.req.valid('json');
//     const hashedPassword = await bcrypt.hash(data.password, 10);

//     const newUser = await db.transaction(async (tx) => {
//       const [user] = await tx
//         .insert(users)
//         .values({
//           email: data.email,
//           password: hashedPassword,
//           name: data.name,
//           role: 'doctor',
//         })
//         .returning();

//       const [profile] = await tx
//         .insert(doctorProfiles)
//         .values({
//           userId: user.id,
//           specialization: data.specialization,
//           licenseNumber: data.licenseNumber,
//           hospital: data.hospital,
//           experience: data.experience,
//           phone: data.phone,
//         })
//         .returning();

//       return { user, profile };
//     });

//     return c.json(
//       {
//         message: 'Doctor account created successfully',
//         data: {
//           ...newUser.user,
//           password: undefined,
//           profile: newUser.profile,
//         },
//       },
//       201,
//     );
//   } catch (error: any) {
//     if (error.code === '23505') {
//       return c.json(
//         {
//           error: 'Email or license number already exists',
//         },
//         400,
//       );
//     }
//     return c.json({ error: 'Internal server error' }, 500);
//   }
// });

export default doctorRoutes;
