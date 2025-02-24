import { object, string } from 'zod';

const getPasswordSchema = (type: 'password' | 'confirmPassword') =>
  string({ required_error: `${type} is required` })
    .min(8, `${type} must be atleast 8 characters`)
    .max(32, `${type} can not exceed 32 characters`);

const getEmailSchema = () =>
  string({ required_error: 'Email is required' })
    .min(1, 'Email is required')
    .email('Invalid email');

const getNameSchema = () =>
  string({ required_error: 'Name is required' })
    .min(1, 'Name is required')
    .max(50, 'Name must be less than 50 characters');

export const userSignupSchema = object({
  name: getNameSchema(),
  email: getEmailSchema(),
  password: getPasswordSchema('password'),
  confirmPassword: getPasswordSchema('confirmPassword'),
  // role: string({ required_error: 'Role is required' }).refine(
  //   (val) => ['admin', 'doctor', 'general'].includes(val),
  //   {
  //     message: 'Invalid role type',
  //   },
  // ),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

// export const doctorSignupSchema = z.object({
//   email: z.string().email(),
//   password: z.string().min(6),
//   name: z.string().min(2),
//   specialization: z.string(),
//   licenseNumber: z.string(),
//   hospital: z.string(),
//   experience: z.number().min(0),
//   phone: z.string(),
// });

// export type UserSignupData = z.infer<typeof userSignupSchema>;
// export type DoctorSignupData = z.infer<typeof doctorSignupSchema>;
