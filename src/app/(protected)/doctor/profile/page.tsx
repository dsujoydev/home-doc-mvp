'use client';

import { EditProfileDialog } from '@/components/custom/doctor/edit-profile-dialog';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {} from '@/components/ui/dialog';
import { useAuth } from '@/hooks/use-auth';
import { useEffect, useState } from 'react';

interface DoctorProfile {
  id: string;
  user_id: string;
  name: string;
  email: string;
  specialization: string;
  subspecialization?: string;
  hospital: string;
  experience: number;
  phone: string;
  gender?: string;
  department?: string;
  consultationFee?: number;
  homeVisitFee?: number;
  onlineConsultationFee?: number;
  offersHomeVisits: boolean;
  offersOnlineConsultation: boolean;
  about?: string;
  averageRating: string;
  totalRatings: number;
  certificateImage?: string;
  qualifications: any[]; // You might want to define a more specific type
  availability: any[]; // You might want to define a more specific type
}

export default function ProfilePage() {
  const { user } = useAuth();
  console.log(user, 'user-id');
  const [loading, setLoading] = useState(true);
  const [doctorProfile, setDoctorProfile] = useState<DoctorProfile | null>(
    null,
  );

  useEffect(() => {
    const fetchDoctorProfile = async () => {
      if (!user?.id) return;

      try {
        const response = await fetch('/api/doctor');
        if (!response.ok) {
          throw new Error('Failed to fetch doctor profile');
        }

        const data = await response.json();
        const profile = data?.data?.find(
          (doc: DoctorProfile) => doc?.user_id === user?.id,
        );
        setDoctorProfile(profile || null);
      } catch (error) {
        console.error('Error fetching doctor profile:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctorProfile();
  }, [user?.id]);

  if (loading) {
    return <div>.....Loading</div>;
  }

  return (
    <div className="grid gap-6 p-6 bg-zinc-100">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>Your personal and contact details</CardDescription>
          </div>
          <EditProfileDialog doctorProfile={doctorProfile || undefined} />
        </CardHeader>
        <CardContent className="grid gap-6">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <Avatar className="h-24 w-24">
              {/* <AvatarImage src={profile.profileImage} alt="Profile picture" /> */}
              <AvatarFallback>{doctorProfile?.name}</AvatarFallback>
            </Avatar>
            <div>
              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                <h3 className="text-2xl font-semibold">
                  {doctorProfile?.name}
                </h3>
                <div className="flex items-center gap-1">
                  <Badge variant="outline">
                    {doctorProfile?.specialization}
                  </Badge>
                  {doctorProfile?.subspecialization && (
                    <Badge variant="outline">
                      {doctorProfile?.subspecialization}
                    </Badge>
                  )}
                </div>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                {doctorProfile?.hospital}
              </p>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-4 h-4 text-yellow-500"
                    aria-labelledby="star-icon-title"
                    role="img"
                  >
                    <title id="star-icon-title">Star Icon</title>
                    <path
                      fillRule="evenodd"
                      d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
                      clipRule="evenodd"
                    />
                  </svg>

                  <span className="ml-1 font-medium">
                    {doctorProfile?.averageRating}
                  </span>
                </div>
                <span className="text-sm text-muted-foreground">
                  ({doctorProfile?.totalRatings} reviews)
                </span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Email</p>
              <p>{doctorProfile?.email}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Phone</p>
              <p>{doctorProfile?.phone}</p>
            </div>
            {doctorProfile?.gender && (
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Gender
                </p>
                <p>{doctorProfile?.gender}</p>
              </div>
            )}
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Specialization
              </p>
              <p>{doctorProfile?.specialization}</p>
              {doctorProfile?.subspecialization && (
                <p className="text-sm text-muted-foreground">
                  Subspecialty: {doctorProfile?.subspecialization}
                </p>
              )}
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Hospital/Clinic
              </p>
              <p>{doctorProfile?.hospital}</p>
            </div>
            {doctorProfile?.department && (
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Department
                </p>
                <p>{doctorProfile?.department}</p>
              </div>
            )}
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Years of Experience
              </p>
              <p>{doctorProfile?.experience}</p>
            </div>
          </div>
          {doctorProfile?.about && (
            <div>
              <p className="text-sm font-medium text-muted-foreground">About</p>
              <p className="mt-1">{doctorProfile?.about}</p>
            </div>
          )}
          {doctorProfile?.certificateImage && (
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Medical Certificate
              </p>
              <div className="mt-2 border rounded-md p-2 inline-block">
                <img
                  src={doctorProfile?.certificateImage || '/placeholder.svg'}
                  alt="Medical Certificate"
                  className="max-h-32 object-contain"
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Services & Fees</CardTitle>
          <CardDescription>
            Your consultation services and pricing
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {doctorProfile?.consultationFee !== undefined && (
              <div className="p-4 border rounded-lg">
                <p className="font-medium">In-person Consultation</p>
                <p className="text-2xl font-bold mt-2">
                  ${doctorProfile?.consultationFee}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Per session
                </p>
              </div>
            )}

            {doctorProfile?.offersOnlineConsultation &&
              doctorProfile?.onlineConsultationFee !== undefined && (
                <div className="p-4 border rounded-lg">
                  <p className="font-medium">Online Consultation</p>
                  <p className="text-2xl font-bold mt-2">
                    ${doctorProfile?.onlineConsultationFee}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Per session
                  </p>
                </div>
              )}

            {doctorProfile?.offersHomeVisits &&
              doctorProfile?.homeVisitFee !== undefined && (
                <div className="p-4 border rounded-lg">
                  <p className="font-medium">Home Visit</p>
                  <p className="text-2xl font-bold mt-2">
                    ${doctorProfile?.homeVisitFee}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Per visit
                  </p>
                </div>
              )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
