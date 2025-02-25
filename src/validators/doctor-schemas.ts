import { number, object, string } from 'zod';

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

export const doctorSignupSchema = object({
  name: getNameSchema(),
  email: getEmailSchema(),
  password: getPasswordSchema('password'),
  confirmPassword: getPasswordSchema('confirmPassword'),
  specialization: string({ required_error: 'Specialization is required' }),
  licenseNumber: string({ required_error: 'License number is required' }),
  hospital: string({ required_error: 'Hospital name is required' }),
  experience: number({
    required_error: 'Years of experience is required',
  }).min(0),
  phone: string({ required_error: 'Phone number is required' })
    .min(10, 'Phone number must be at least 10 digits')
    .max(15, 'Phone number cannot exceed 15 digits'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});
