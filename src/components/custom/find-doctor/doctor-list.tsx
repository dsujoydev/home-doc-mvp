'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { StarIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

// This is a mock implementation since I don't have the actual component
interface Doctor {
  id: number;
  name: string;
  department: string;
  experience: number;
  fee: number;
  rating: number;
  availability: string;
  image: string;
}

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
  // Mock data for demonstration
  const [doctors, setDoctors] = useState<Doctor[]>([
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      department: 'Cardiology',
      experience: 12,
      fee: 150,
      rating: 4.8,
      availability: 'Available Today',
      image: '/placeholder.svg?height=200&width=200',
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      department: 'Neurology',
      experience: 15,
      fee: 180,
      rating: 4.9,
      availability: 'Available Tomorrow',
      image: '/placeholder.svg?height=200&width=200',
    },
    {
      id: 3,
      name: 'Dr. Emily Rodriguez',
      department: 'Pediatrics',
      experience: 8,
      fee: 120,
      rating: 4.7,
      availability: 'Available Today',
      image: '/placeholder.svg?height=200&width=200',
    },
    {
      id: 4,
      name: 'Dr. James Wilson',
      department: 'Orthopedics',
      experience: 20,
      fee: 200,
      rating: 4.9,
      availability: 'Next Week',
      image: '/placeholder.svg?height=200&width=200',
    },
  ]);

  const [filteredDoctors, setFilteredDoctors] = useState<Doctor[]>(doctors);

  // Filter doctors based on search and filter criteria
  useEffect(() => {
    const filtered = doctors.filter((doctor) => {
      // Search term filter
      if (
        searchTerm &&
        !doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !doctor.department.toLowerCase().includes(searchTerm.toLowerCase())
      ) {
        return false;
      }

      // Department filter
      if (
        selectedDepartment !== 'All' &&
        doctor.department !== selectedDepartment
      ) {
        return false;
      }

      // Availability filter
      if (
        selectedAvailability !== 'Any' &&
        !doctor.availability.includes(selectedAvailability)
      ) {
        return false;
      }

      // Fee range filter
      if (doctor.fee < feeRange[0] || doctor.fee > feeRange[1]) {
        return false;
      }

      // Experience range filter
      if (
        doctor.experience < experienceRange[0] ||
        doctor.experience > experienceRange[1]
      ) {
        return false;
      }

      return true;
    });

    setFilteredDoctors(filtered);
  }, [
    searchTerm,
    selectedDepartment,
    selectedAvailability,
    feeRange,
    experienceRange,
    doctors,
  ]);

  if (viewMode === 'grid') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.map((doctor) => (
          <Card key={doctor.id} className="h-full flex flex-col">
            <CardHeader className="flex flex-row items-center gap-4 pb-2">
              <Avatar className="h-16 w-16">
                <AvatarImage src={doctor.image} alt={doctor.name} />
                <AvatarFallback>{doctor.name.substring(0, 2)}</AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-semibold text-lg">{doctor.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {doctor.department}
                </p>
              </div>
            </CardHeader>
            <CardContent className="py-2 flex-grow">
              <div className="flex items-center gap-1 mb-1">
                <StarIcon className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-medium">{doctor.rating}</span>
                <span className="text-xs text-muted-foreground ml-1">
                  (120+ reviews)
                </span>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                <Badge variant="outline" className="bg-primary/5">
                  {doctor.experience} years exp
                </Badge>
                <Badge variant="outline" className="bg-primary/5">
                  ${doctor.fee}/visit
                </Badge>
                <Badge
                  variant={
                    doctor.availability.includes('Today')
                      ? 'secondary'
                      : 'outline'
                  }
                >
                  {doctor.availability}
                </Badge>
              </div>
            </CardContent>
            <CardFooter className="pt-2 flex flex-col gap-2 w-full">
              <Button className="w-full">Book Appointment</Button>
              <Button variant="outline" className="w-full" size="sm">
                Request Home Visit
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    );
  }

  // List view
  return (
    <div className="space-y-4">
      {filteredDoctors.map((doctor) => (
        <Card key={doctor.id}>
          <div className="flex flex-col sm:flex-row p-4 gap-4">
            <Avatar className="h-20 w-20">
              <AvatarImage src={doctor.image} alt={doctor.name} />
              <AvatarFallback>{doctor.name.substring(0, 2)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                <div>
                  <h3 className="font-semibold text-lg">{doctor.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {doctor.department}
                  </p>
                </div>
                <div className="flex items-center gap-1 mt-1 sm:mt-0">
                  <StarIcon className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{doctor.rating}</span>
                  <span className="text-xs text-muted-foreground ml-1">
                    (120+ reviews)
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 my-2">
                <Badge variant="outline" className="bg-primary/5">
                  {doctor.experience} years exp
                </Badge>
                <Badge variant="outline" className="bg-primary/5">
                  ${doctor.fee}/visit
                </Badge>
                <Badge
                  variant={
                    doctor.availability.includes('Today')
                      ? 'secondary'
                      : 'outline'
                  }
                >
                  {doctor.availability}
                </Badge>
              </div>
              <div className="flex flex-col sm:flex-row gap-2 mt-4">
                <Button className="sm:w-auto">Book Appointment</Button>
                <Button variant="outline" className="sm:w-auto">
                  Request Home Visit
                </Button>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
