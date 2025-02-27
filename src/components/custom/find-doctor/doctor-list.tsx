'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Calendar, Clock, DollarSign, Home, MapPin, Star } from 'lucide-react';
import { useMemo } from 'react';

interface Doctor {
  id: number;
  name: string;
  degree: string;
  workplace: string;
  experience: number;
  appointmentFee: number;
  homeVisitFee?: number;
  department: string;
  availability: string[];
  rating: number;
  totalRatings: number;
  image: string;
}

const doctors: Doctor[] = [
  {
    id: 1,
    name: 'Dr. John Doe',
    degree: 'MBBS, MD',
    workplace: 'City General Hospital',
    experience: 10,
    appointmentFee: 100,
    homeVisitFee: 150,
    department: 'General Medicine',
    availability: ['Mon', 'Wed', 'Fri'],
    rating: 4.8,
    totalRatings: 120,
    image: '/placeholder.svg?height=100&width=100',
  },
  {
    id: 2,
    name: 'Dr. Jane Smith',
    degree: 'MBBS, MS',
    workplace: 'Central Medical Center',
    experience: 15,
    appointmentFee: 120,
    department: 'Cardiology',
    availability: ['Tue', 'Thu', 'Sat'],
    rating: 4.9,
    totalRatings: 200,
    image: '/placeholder.svg?height=100&width=100',
  },
  // Add more doctors here...
];

interface DoctorListProps {
  searchTerm: string;
  selectedDepartment: string;
  selectedAvailability: string;
  feeRange: number[];
  experienceRange: number[];
  viewMode: 'grid' | 'list';
}

export default function DoctorList({
  searchTerm,
  selectedDepartment,
  selectedAvailability,
  feeRange,
  experienceRange,
  viewMode,
}: DoctorListProps) {
  const filteredDoctors = useMemo(() => {
    return doctors.filter((doctor) => {
      const matchesSearch = doctor.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesDepartment =
        selectedDepartment === 'All' ||
        doctor.department === selectedDepartment;
      const matchesAvailability =
        selectedAvailability === 'Any' ||
        doctor.availability.includes(selectedAvailability);
      const matchesFeeRange =
        doctor.appointmentFee >= feeRange[0] &&
        doctor.appointmentFee <= feeRange[1];
      const matchesExperience =
        doctor.experience >= experienceRange[0] &&
        doctor.experience <= experienceRange[1];

      return (
        matchesSearch &&
        matchesDepartment &&
        matchesAvailability &&
        matchesFeeRange &&
        matchesExperience
      );
    });
  }, [
    searchTerm,
    selectedDepartment,
    selectedAvailability,
    feeRange,
    experienceRange,
  ]);

  if (viewMode === 'grid') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.map((doctor) => (
          <Card key={doctor.id} className="flex flex-col">
            <CardHeader>
              <div className="flex items-center space-x-4">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={doctor.image} alt={doctor.name} />
                  <AvatarFallback>
                    {doctor.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-lg">{doctor.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {doctor.degree}
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="flex items-center mb-2">
                <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                <span className="text-sm">{doctor.workplace}</span>
              </div>
              <div className="flex items-center mb-2">
                <Badge variant="secondary">{doctor.department}</Badge>
              </div>
              <div className="flex items-center mb-2">
                <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                <span className="text-sm">
                  {doctor.experience} years experience
                </span>
              </div>
              <div className="flex items-center mb-2">
                <Star className="h-4 w-4 mr-2 text-yellow-400" />
                <span className="text-sm">
                  {doctor.rating} ({doctor.totalRatings} ratings)
                </span>
              </div>
              <div className="flex items-center mb-2">
                <DollarSign className="h-4 w-4 mr-2 text-muted-foreground" />
                <span className="text-sm">
                  Appointment Fee: ${doctor.appointmentFee}
                </span>
              </div>
              {doctor.homeVisitFee && (
                <div className="flex items-center mb-2">
                  <Home className="h-4 w-4 mr-2 text-muted-foreground" />
                  <span className="text-sm">
                    Home Visit Fee: ${doctor.homeVisitFee}
                  </span>
                </div>
              )}
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                <span className="text-sm">
                  Available: {doctor.availability.join(', ')}
                </span>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline">
                <Calendar className="mr-2 h-4 w-4" /> Book Appointment
              </Button>
              {doctor.homeVisitFee && (
                <Button variant="outline">
                  <Home className="mr-2 h-4 w-4" /> Request Home Visit
                </Button>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {filteredDoctors.map((doctor) => (
        <Card key={doctor.id}>
          <div className="flex items-start space-x-4 p-6">
            <Avatar className="w-16 h-16">
              <AvatarImage src={doctor.image} alt={doctor.name} />
              <AvatarFallback>
                {doctor.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-grow">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold">{doctor.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {doctor.degree}
                  </p>
                </div>
                <div className="flex items-center">
                  <Star className="h-4 w-4 mr-1 text-yellow-400" />
                  <span className="text-sm font-medium">{doctor.rating}</span>
                  <span className="text-sm text-muted-foreground ml-1">
                    ({doctor.totalRatings})
                  </span>
                </div>
              </div>
              <div className="mt-2 space-y-1">
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                  <span className="text-sm">{doctor.workplace}</span>
                </div>
                <div className="flex items-center">
                  <Badge variant="secondary" className="mr-2">
                    {doctor.department}
                  </Badge>
                  <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                  <span className="text-sm">
                    {doctor.experience} years experience
                  </span>
                </div>
                <div className="flex items-center">
                  <DollarSign className="h-4 w-4 mr-2 text-muted-foreground" />
                  <span className="text-sm">
                    Appointment Fee: ${doctor.appointmentFee}
                  </span>
                  {doctor.homeVisitFee && (
                    <>
                      <span className="mx-2">|</span>
                      <Home className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span className="text-sm">
                        Home Visit: ${doctor.homeVisitFee}
                      </span>
                    </>
                  )}
                </div>
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                  <span className="text-sm">
                    Available: {doctor.availability.join(', ')}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex flex-col space-y-2">
              {doctor.homeVisitFee && (
                <Button variant="outline">
                  <Home className="mr-2 h-4 w-4" /> Request Home Visit
                </Button>
              )}
              <Button>
                <Calendar className="mr-2 h-4 w-4" /> Book Appointment
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
