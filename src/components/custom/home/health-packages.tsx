import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Check } from 'lucide-react';

export default function HealthPackages() {
  const packages = [
    {
      name: 'Basic Health Checkup',
      price: 1999,
      description: 'Essential health screening for individuals',
      features: [
        'Complete Blood Count (CBC)',
        'Blood Sugar Test (Fasting)',
        'Lipid Profile',
        'Liver Function Test',
        'Kidney Function Test',
        'Urine Analysis',
        'Doctor Consultation',
      ],
      popular: false,
    },
    {
      name: 'Comprehensive Health Package',
      price: 4999,
      description: 'Complete health assessment with advanced diagnostics',
      features: [
        'All Basic Health Checkup tests',
        'HbA1c (Diabetes)',
        'Thyroid Profile',
        'Vitamin D, B12 & Folate',
        'Chest X-Ray',
        'ECG',
        'Ultrasound Abdomen',
        'Specialist Doctor Consultation',
      ],
      popular: true,
    },
    {
      name: 'Senior Citizen Package',
      price: 3999,
      description: 'Specialized health screening for adults 60+',
      features: [
        'Complete Blood Count (CBC)',
        'Blood Sugar Test (Fasting & PP)',
        'Lipid Profile',
        'Liver & Kidney Function',
        'Thyroid Profile',
        'Bone Density Test',
        'ECG',
        'Geriatric Specialist Consultation',
      ],
      popular: false,
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Health Packages & Memberships
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Preventive healthcare packages for individuals and families.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <Card
              key={pkg.name}
              className={`flex flex-col justify-between overflow-hidden border ${
                pkg.popular
                  ? 'border-blue-500 border-2 relative shadow-lg'
                  : 'border-gray-200 shadow-md'
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-0 right-0 bg-blue-500 text-white px-4 py-1 text-sm font-medium">
                  Most Popular
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-xl font-bold text-gray-900">
                  {pkg.name}
                </CardTitle>
                <div className="mt-2 flex items-end">
                  <span className="text-4xl font-extrabold text-blue-600">
                    ৳{pkg.price}
                  </span>
                  <span className="text-gray-500 ml-1 text-sm">/package</span>
                </div>
              </CardHeader>

              <CardContent className="flex-grow">
                <p className="text-gray-600 mb-4">{pkg.description}</p>
                <ul className="space-y-2">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <Check className="h-5 w-5 text-green-500 mr-2 shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="mt-auto flex justify-end">
                <Button
                  className={`w-full ${pkg.popular ? 'bg-blue-600 hover:bg-blue-700' : 'border-gray-300 hover:bg-gray-100 text-gray-700'}`}
                  variant={pkg.popular ? 'default' : 'outline'}
                >
                  Book Now
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button
            variant="outline"
            className="border-blue-600 text-blue-600 hover:bg-blue-50 px-6 py-3 text-lg font-medium"
          >
            View All Health Packages
          </Button>
        </div>
      </div>
    </section>
  );
}
