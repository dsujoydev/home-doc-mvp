'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { doctorSignupSchema } from '@/validators/doctor-schemas';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Lock,
  Stethoscope,
  User,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import type { z } from 'zod';

const departments = [
  'Cardiology',
  'Dermatology',
  'Neurology',
  'Orthopedics',
  'Pediatrics',
  'Psychiatry',
  'General Medicine',
  'Dentistry',
  'ENT',
  'Ophthalmology',
];

export default function DoctorSignUp() {
  const { toast } = useToast();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [pending, setPending] = useState(false);
  const totalSteps = 3;

  const form = useForm<z.infer<typeof doctorSignupSchema>>({
    resolver: zodResolver(doctorSignupSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      specialization: '',
      licenseNumber: '',
      hospital: '',
      experience: 0,
      password: '',
      confirmPassword: '',
    },
    mode: 'onChange',
  });

  const onSubmit = async (values: z.infer<typeof doctorSignupSchema>) => {
    try {
      setPending(true);
      const payload = {
        email: values.email,
        password: values.password,
        confirmPassword: values.confirmPassword,
        name: values.name,
        specialization: values.specialization,
        licenseNumber: values.licenseNumber,
        hospital: values.hospital,
        experience: values.experience,
        phone: values.phone,
      };
      const response = await fetch('/api/doctor/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Signup failed');
      }
      toast.success('Signup successful');
      console.log('Signup successful', result);
      router.push('/sign-in'); // Changed redirect to verification page
    } catch (error: any) {
      console.error('Signup error:', error.message);
    } finally {
      setPending(false);
    }
  };

  const nextStep = () => setStep(Math.min(step + 1, totalSteps));
  const prevStep = () => setStep(Math.max(step - 1, 1));

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <Stethoscope className="h-12 w-12 text-blue-600" />
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Create your doctor account
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link
            href="/auth/doctor/signin"
            className="text-blue-600 hover:text-blue-500"
          >
            Sign in
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            {[
              { step: 1, icon: User, label: 'Personal' },
              { step: 2, icon: Briefcase, label: 'Professional' },
              { step: 3, icon: Lock, label: 'Security' },
            ].map(({ step: stepNumber, icon: Icon, label }) => (
              <div key={stepNumber} className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    step >= stepNumber
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <span className="mt-2 text-sm text-gray-600">{label}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-between">
            <div
              className={`h-1 flex-1 mx-2 ${step >= 2 ? 'bg-blue-600' : 'bg-gray-200'}`}
            />
            <div
              className={`h-1 flex-1 mx-2 ${step >= 3 ? 'bg-blue-600' : 'bg-gray-200'}`}
            />
          </div>
        </div>

        <Card className="py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {step === 1 && (
              <>
                <div>
                  <Label htmlFor="doctor-name">Full Name</Label>
                  <Input
                    id="doctor-name"
                    type="text"
                    autoComplete="name"
                    className="mt-1"
                    {...form.register('name')}
                  />
                </div>

                <div>
                  <Label htmlFor="doctor-email">Email address</Label>
                  <Input
                    id="doctor-email"
                    type="email"
                    autoComplete="email"
                    className="mt-1"
                    {...form.register('email')}
                  />
                </div>

                <div>
                  <Label htmlFor="doctor-phone">Phone Number</Label>
                  <Input
                    id="doctor-phone"
                    type="tel"
                    autoComplete="tel"
                    className="mt-1"
                    {...form.register('phone')}
                  />
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div>
                  <Label htmlFor="department">Specialization</Label>
                  <Select
                    onValueChange={(value) =>
                      form.setValue('specialization', value)
                    }
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select specialization" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept) => (
                        <SelectItem key={dept} value={dept.toLowerCase()}>
                          {dept}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="doctor-license">Medical License Number</Label>
                  <Input
                    id="doctor-license"
                    type="text"
                    className="mt-1"
                    {...form.register('licenseNumber')}
                  />
                </div>

                <div>
                  <Label htmlFor="doctor-hospital">Hospital/Clinic</Label>
                  <Input
                    id="doctor-hospital"
                    type="text"
                    className="mt-1"
                    {...form.register('hospital')}
                  />
                </div>

                <div>
                  <Label htmlFor="doctor-experience">Years of Experience</Label>
                  <Input
                    id="doctor-experience"
                    type="number"
                    min="0"
                    className="mt-1"
                    {...form.register('experience', { valueAsNumber: true })}
                  />
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <div>
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    autoComplete="new-password"
                    className="mt-1"
                    {...form.register('password')}
                  />
                </div>

                <div>
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    className="mt-1"
                    {...form.register('confirmPassword')}
                  />
                </div>
              </>
            )}

            <div className="flex justify-between space-x-4">
              {step > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={prevStep}
                  className="flex-1"
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              )}

              {step < totalSteps ? (
                <Button
                  type="button"
                  onClick={nextStep}
                  className="flex-1 bg-blue-600 hover:bg-blue-700"
                >
                  Next
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700"
                  disabled={pending}
                >
                  {pending ? 'Creating Account...' : 'Create Account'}
                </Button>
              )}
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
