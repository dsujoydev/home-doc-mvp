'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

const doctorProfile = {
  personalInfo: {
    firstName: 'John',
    lastName: 'Smith',
    email: 'john.smith@example.com',
    phone: '+1 (555) 000-0000',
    avatar: '/placeholder.svg?height=128&width=128',
  },
  professionalInfo: {
    specialization: 'Cardiology',
    licenseNumber: 'MED12345',
    yearsOfExperience: 10,
    about:
      'Dr. John Smith is a board-certified cardiologist with over 10 years of experience in treating various heart conditions. He specializes in preventive cardiology and heart failure management.',
  },
};

export default function ProfilePage() {
  const { personalInfo, professionalInfo } = doctorProfile;

  return (
    <div className="p-6">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Profile</h1>
          <p className="text-muted-foreground">
            View and manage your professional profile
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Edit Profile</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Edit profile</DialogTitle>
              <DialogDescription>
                Make changes to your profile here. Click save when you're done.
              </DialogDescription>
            </DialogHeader>

            <DialogFooter>
              <Button type="submit">Save changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>Your personal and contact details</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6">
            <div className="flex items-center space-x-4">
              <Avatar className="h-20 w-20">
                <AvatarImage src={personalInfo.avatar} alt="Profile picture" />
                <AvatarFallback>
                  {personalInfo.firstName[0]}
                  {personalInfo.lastName[0]}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="text-2xl font-semibold">
                  Dr. {personalInfo.firstName} {personalInfo.lastName}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {professionalInfo.specialization}
                </p>
              </div>
            </div>
            <div className="grid gap-2">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Email
                  </p>
                  <p>{personalInfo.email}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Phone
                  </p>
                  <p>{personalInfo.phone}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Professional Information</CardTitle>
            <CardDescription>
              Your professional details and qualifications
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6">
            <div className="grid gap-2">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Specialization
                  </p>
                  <p>{professionalInfo.specialization}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    License Number
                  </p>
                  <p>{professionalInfo.licenseNumber}</p>
                </div>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Years of Experience
              </p>
              <p>{professionalInfo.yearsOfExperience}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">About</p>
              <p className="mt-1">{professionalInfo.about}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
