'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Calendar, DollarSign, Home } from 'lucide-react';
import { useMemo, useState } from 'react';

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
  },
  // Add more doctors here...
];

const departments = [
  'All',
  'General Medicine',
  'Cardiology',
  'Pediatrics',
  'Orthopedics',
  'Neurology',
];
const availabilityOptions = [
  'Any',
  'Mon',
  'Tue',
  'Wed',
  'Thu',
  'Fri',
  'Sat',
  'Sun',
];

export default function FindDoctor() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [selectedAvailability, setSelectedAvailability] = useState('Any');
  const [feeRange, setFeeRange] = useState([0, 200]);
  const [experienceRange, setExperienceRange] = useState([0, 30]);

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

  return (
    <div className="container mx-auto py-20">
      <h1 className="text-3xl font-bold text-center mb-8">Find a Doctor</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div>
          <Label htmlFor="search">Search by Name</Label>
          <Input
            id="search"
            placeholder="Search doctors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full"
          />
        </div>

        <div>
          <Label htmlFor="department">Department</Label>
          <Select
            onValueChange={setSelectedDepartment}
            defaultValue={selectedDepartment}
          >
            <SelectTrigger id="department">
              <SelectValue placeholder="Select department" />
            </SelectTrigger>
            <SelectContent>
              {departments.map((dept) => (
                <SelectItem key={dept} value={dept}>
                  {dept}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="availability">Availability</Label>
          <Select
            onValueChange={setSelectedAvailability}
            defaultValue={selectedAvailability}
          >
            <SelectTrigger id="availability">
              <SelectValue placeholder="Select availability" />
            </SelectTrigger>
            <SelectContent>
              {availabilityOptions.map((day) => (
                <SelectItem key={day} value={day}>
                  {day}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label>Consultation Fee Range</Label>
          <Slider
            min={0}
            max={200}
            step={10}
            value={feeRange}
            onValueChange={setFeeRange}
            className="mt-2"
          />
          <div className="flex justify-between mt-1">
            <span>${feeRange[0]}</span>
            <span>${feeRange[1]}</span>
          </div>
        </div>

        <div>
          <Label>Experience (Years)</Label>
          <Slider
            min={0}
            max={30}
            step={1}
            value={experienceRange}
            onValueChange={setExperienceRange}
            className="mt-2"
          />
          <div className="flex justify-between mt-1">
            <span>{experienceRange[0]} years</span>
            <span>{experienceRange[1]} years</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.map((doctor) => (
          <Card key={doctor.id}>
            <CardHeader>
              <CardTitle>{doctor.name}</CardTitle>
              <p className="text-sm text-muted-foreground">{doctor.degree}</p>
            </CardHeader>
            <CardContent>
              <p className="mb-2">
                <strong>Workplace:</strong> {doctor.workplace}
              </p>
              <p className="mb-2">
                <strong>Department:</strong> {doctor.department}
              </p>
              <p className="mb-2">
                <strong>Experience:</strong> {doctor.experience} years
              </p>
              <p className="mb-2">
                <strong>Availability:</strong> {doctor.availability.join(', ')}
              </p>
              <div className="flex items-center mb-2">
                <DollarSign className="h-4 w-4 mr-2" />
                <span>
                  <strong>Appointment Fee:</strong> ${doctor.appointmentFee}
                </span>
              </div>
              {doctor.homeVisitFee && (
                <div className="flex items-center">
                  <Home className="h-4 w-4 mr-2" />
                  <span>
                    <strong>Home Visit Fee:</strong> ${doctor.homeVisitFee}
                  </span>
                </div>
              )}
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
    </div>
  );
}
