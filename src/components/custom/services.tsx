import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Activity,
  Ambulance,
  Home,
  Phone,
  Star,
  Syringe,
  Users,
} from 'lucide-react';
import Link from 'next/link';
import type React from 'react';

interface Service {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  services?: string[];
  link?: string;
}

const services: Service[] = [
  {
    id: 1,
    title: 'Home Doctor Service',
    description:
      'Your well-being is our priority. Get advanced medical care right at your home.',
    icon: <Home className="h-6 w-6" />,
    services: [
      'Experienced and licensed doctors and nurses',
      'Quick response anywhere',
      'Affordable and high-quality medical services',
    ],
  },
  {
    id: 2,
    title: 'Doctor Consultation at Home',
    description:
      'Get medical care at home from experienced and licensed doctors.',
    icon: <Activity className="h-6 w-6" />,
    services: [
      'Treatment for common illnesses to complex diseases',
      'Personalized medical advice based on patient needs',
    ],
  },
  {
    id: 3,
    title: 'Essential Medical Checkups',
    description: 'Get primary health checkups right at your home.',
    icon: <Star className="h-6 w-6" />,
    services: [
      'Blood pressure, sugar level, and heart rate checkups',
      'Detailed health reports provided',
    ],
    link: 'https://www.whatsapp.com/product/28471854929128385/8801619700226/?app_absent=0',
  },
  {
    id: 4,
    title: 'Care for Elderly and Physically Challenged Patients',
    description:
      'Special care and regular home visits for elderly and physically challenged individuals.',
    icon: <Users className="h-6 w-6" />,
    services: [
      'Regular medical advice and checkups',
      'Personalized care plans',
    ],
  },
  {
    id: 5,
    title: 'Home Care Nursing Services',
    description: 'Specialized care by trained doctors and nurses.',
    icon: <Syringe className="h-6 w-6" />,
    services: [
      'Injections, wound dressing, and other nursing services',
      'Long-term care based on patient needs',
    ],
  },
  {
    id: 6,
    title: 'Medical Referral Services',
    description: 'Referral to hospitals and specialists when needed.',
    icon: <Ambulance className="h-6 w-6" />,
    services: [
      'Coordination with specialist doctors',
      'Referral services tailored to patient needs',
    ],
  },
];

export function ServicesCard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {services.map((service) => (
        <Card key={service.id} className="flex flex-col">
          <CardHeader>
            <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mb-4">
              {service.icon}
            </div>
            <CardTitle>{service.title}</CardTitle>
            <CardDescription>{service.description}</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            <ul className="list-disc list-inside space-y-2">
              {service.services?.map((item) => (
                <li key={`${service.id}-${item}`} className="text-sm">
                  {item}
                </li>
              ))}
            </ul>
          </CardContent>
          <CardFooter>
            <Link href={service.link ?? '#'}>
              <Button className="w-full">
                <Phone className="mr-2 h-4 w-4" /> Contact Us
              </Button>
            </Link>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
