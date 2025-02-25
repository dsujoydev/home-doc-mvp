'use client';

import LoadingButton from '@/components/custom/loading-button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';

import Link from 'next/link';

import { authClient } from '@/lib/auth/auth-client';
import { userSignupSchema } from '@/validators/auth-schemas';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import type { z } from 'zod';
// import { useToast } from "@/hooks/use-toast";

export default function SignUp() {
  const [pending, setPending] = useState(false);
  // const { toast } = useToast();
  // const router = useRouter();

  const form = useForm<z.infer<typeof userSignupSchema>>({
    resolver: zodResolver(userSignupSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (values: z.infer<typeof userSignupSchema>) => {
    await authClient.signUp.email(
      {
        email: values.email,
        password: values.password,
        name: values.name,
        // role: 'general',  // Changed from 'admin' to 'general' to match enum
        // emailVerified: false,
        // role: 'general',
      },
      {
        onRequest: () => {
          setPending(true);
        },
        onSuccess: () => {
          // toast({
          // 	title: "Account created",
          // 	description:
          // 		"Your account has been created. Check your email for a verification link.",
          // });
          // router.push('/successful');
          // router.refresh();
          console.log({
            title: 'Account created',
            description:
              'Your account has been created. Check your email for a verification link.',
          });
        },
        onError: (ctx) => {
          console.log('error', ctx);
          // toast({
          // 	title: "Something went wrong",
          // 	description: ctx.error.message ?? "Something went wrong.",
          // });
        },
      },
    );
    setPending(false);
  };

  return (
    <div className="grow flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-center text-gray-800">
            Create Account
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {['name', 'email', 'password', 'confirmPassword'].map((field) => (
                <FormField
                  control={form.control}
                  key={field}
                  name={field as keyof z.infer<typeof userSignupSchema>}
                  render={({ field: fieldProps }) => (
                    <FormItem>
                      <FormLabel>
                        {field.charAt(0).toUpperCase() + field.slice(1)}
                      </FormLabel>
                      <FormControl>
                        <Input
                          type={
                            field.includes('password')
                              ? 'password'
                              : field === 'email'
                                ? 'email'
                                : 'text'
                          }
                          placeholder={`Enter your ${field}`}
                          {...fieldProps}
                          autoComplete="off"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ))}
              <LoadingButton pending={pending}>Sign up</LoadingButton>
            </form>
          </Form>
          <div className="mt-4 text-center text-sm">
            <Link href="/sign-in" className="text-primary hover:underline">
              Already have an account? Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
