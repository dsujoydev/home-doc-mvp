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
  ChevronRight,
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

const servicesMain: Service[] = [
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
    link: 'https://wa.me/p/29295080223473351/8801619700226',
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
    link: 'https://wa.me/p/29295080223473351/8801619700226',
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
    link: 'https://wa.me/p/28471854929128385/8801619700226',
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
    link: 'https://wa.me/p/9621198517900386/8801619700226',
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
    link: 'https://wa.me/p/9241545089259629/8801619700226',
  },
];

export function ServicesCard() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Our Key Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive healthcare solutions delivered to your doorstep
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesMain.map((service) => (
            <Card
              key={service.id}
              className="border-2 border-gray-100 hover:border-blue-100 hover:shadow-md transition-all flex flex-col h-full"
            >
              <CardHeader className="pb-2">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
                  {service.icon}
                </div>
                <CardTitle className="text-xl font-bold">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-base mt-2">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                {service.services && service.services.length > 0 && (
                  <ul className="space-y-2 mt-2">
                    {service.services.map((item, index) => (
                      <li
                        key={`${service.id}-${index}`}
                        className="text-sm flex items-start"
                      >
                        <ChevronRight className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
              <CardFooter className="pt-2">
                <Link href={service.link ?? '#'} className="w-full">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    <Phone className="mr-2 h-4 w-4" /> Contact Us
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button className="bg-blue-600 hover:bg-blue-700">
            View All Services
          </Button>
        </div>
      </div>
    </section>
  );
}
