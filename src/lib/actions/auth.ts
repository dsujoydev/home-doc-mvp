// 'use server';

// import { z } from 'zod';

// const userSignupSchema = z.object({
//   email: z.string().email(),
//   password: z.string().min(6),
//   name: z.string().min(2),
//   role: z.enum(['admin', 'doctor', 'general'])
// });

// const doctorSignupSchema = z.object({
//   email: z.string().email(),
//   password: z.string().min(6),
//   name: z.string().min(2),
//   specialization: z.string(),
//   licenseNumber: z.string(),
//   hospital: z.string(),
//   experience: z.number().min(0),
//   phone: z.string()
// });

// export type UserSignupData = z.infer<typeof userSignupSchema>;
// export type DoctorSignupData = z.infer<typeof doctorSignupSchema>;

// export async function signupUser(data: UserSignupData) {
//   try {
//     const validatedData = userSignupSchema.parse(data);

//     const response = await fetch('/api/auth/signup', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify(validatedData),
//     });

//     const result = await response.json();

//     if (!response.ok) {
//       throw new Error(result.error || 'Failed to create user');
//     }

//     return result;
//   } catch (error: any) {
//     if (error instanceof z.ZodError) {
//       throw new Error('Invalid form data');
//     }
//     throw new Error(error.message || 'Something went wrong');
//   }
// }

// export async function signupDoctor(data: DoctorSignupData) {
//   try {
//     const validatedData = doctorSignupSchema.parse(data);

//     const response = await fetch('/api/auth/doctor/signup', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify(validatedData),
//     });

//     const result = await response.json();

//     if (!response.ok) {
//       throw new Error(result.error || 'Failed to create doctor account');
//     }

//     return result;
//   } catch (error: any) {
//     if (error instanceof z.ZodError) {
//       throw new Error('Invalid form data');
//     }
//     throw new Error(error.message || 'Something went wrong');
//   }
// }
