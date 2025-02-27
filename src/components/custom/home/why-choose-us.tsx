import { Clock, Coins, Globe, Shield, Users } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    {
      icon: <Clock className="h-12 w-12 text-blue-600" />,
      title: '24/7 Availability',
      description:
        'Round-the-clock healthcare services for emergencies and scheduled appointments',
    },
    {
      icon: <Shield className="h-12 w-12 text-blue-600" />,
      title: 'Verified & Experienced Doctors',
      description:
        'All our medical professionals are certified with years of experience',
    },
    {
      icon: <Users className="h-12 w-12 text-blue-600" />,
      title: 'Trusted by Patients',
      description:
        'Serving thousands of patients across multiple districts with quality care',
    },
    {
      icon: <Globe className="h-12 w-12 text-blue-600" />,
      title: 'Multilingual Support',
      description:
        'Our team communicates in Bengali & English for your convenience',
    },
    {
      icon: <Coins className="h-12 w-12 text-blue-600" />,
      title: 'Affordable & Transparent Pricing',
      description: 'No hidden fees, with clear pricing before every service',
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Why Choose Us?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're committed to providing exceptional healthcare with these
            unique advantages
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col items-center text-center p-6 rounded-lg hover:bg-blue-50 transition-colors"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
