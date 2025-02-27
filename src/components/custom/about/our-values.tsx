import {
  Clock,
  Heart,
  Shield,
  Sparkles,
  Stethoscope,
  Users,
} from 'lucide-react';

export default function OurValues() {
  const values = [
    {
      icon: <Shield className="h-10 w-10 text-blue-600" />,
      title: 'Trust & Safety',
      description:
        'We prioritize patient safety and maintain the highest standards of medical care and privacy.',
    },
    {
      icon: <Heart className="h-10 w-10 text-blue-600" />,
      title: 'Compassion',
      description:
        'We approach every patient with empathy, understanding, and genuine care for their wellbeing.',
    },
    {
      icon: <Stethoscope className="h-10 w-10 text-blue-600" />,
      title: 'Medical Excellence',
      description:
        'We are committed to providing the highest quality healthcare through continuous learning and improvement.',
    },
    {
      icon: <Users className="h-10 w-10 text-blue-600" />,
      title: 'Patient-Centered',
      description:
        'We design our services around the needs and preferences of our patients, ensuring personalized care.',
    },
    {
      icon: <Clock className="h-10 w-10 text-blue-600" />,
      title: 'Accessibility',
      description:
        'We believe quality healthcare should be available to everyone, regardless of location or mobility.',
    },
    {
      icon: <Sparkles className="h-10 w-10 text-blue-600" />,
      title: 'Innovation',
      description:
        'We continuously seek new ways to improve healthcare delivery and patient experience.',
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Our Core Values
          </h2>
          <p className="text-xl text-gray-600">
            The principles that guide everything we do at HomeDoc
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value) => (
            <div
              key={value.title}
              className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow"
            >
              <div className="mb-4">{value.icon}</div>
              <h3 className="text-xl font-bold mb-2">{value.title}</h3>
              <p className="text-gray-700">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
