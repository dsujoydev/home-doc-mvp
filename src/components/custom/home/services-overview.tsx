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
  LigatureIcon as Bandage,
  ChevronRight,
  Clipboard,
  HeartPulse,
  Stethoscope,
  Thermometer,
  UserRound,
} from 'lucide-react';

export default function ServicesOverview() {
  const services = [
    {
      title: 'Doctor Consultation',
      description: 'Online & Home Visits',
      icon: <Stethoscope className="h-10 w-10 text-blue-600" />,
    },
    {
      title: 'Nursing Care',
      description: 'Home-based medical care',
      icon: <HeartPulse className="h-10 w-10 text-blue-600" />,
    },
    {
      title: 'Health Checkup Packages',
      description: 'Comprehensive health assessments',
      icon: <Clipboard className="h-10 w-10 text-blue-600" />,
    },
    {
      title: 'Geriatric & Pediatric Care',
      description: 'Specialized care for all ages',
      icon: <UserRound className="h-10 w-10 text-blue-600" />,
    },
    {
      title: 'Dressing & Catheter Care',
      description: 'Professional wound & tube management',
      icon: <Bandage className="h-10 w-10 text-blue-600" />,
    },
    {
      title: 'Medical Equipment',
      description: 'Healthcare products for home use',
      icon: <Thermometer className="h-10 w-10 text-blue-600" />,
    },
  ];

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
          {services.map((service) => (
            <Card
              key={service.title}
              className="border-2 border-gray-100 hover:border-blue-100 hover:shadow-md transition-all"
            >
              <CardHeader className="pb-2">
                <div className="mb-2">{service.icon}</div>
                <CardTitle className="text-xl font-bold">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {service.description}
                </CardDescription>
              </CardContent>
              <CardFooter>
                <Button
                  variant="ghost"
                  className="p-0 h-auto text-blue-600 hover:text-blue-800 hover:bg-transparent"
                >
                  Learn more <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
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
