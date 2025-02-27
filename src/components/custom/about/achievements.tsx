import { Award, Calendar, MapPin, Star, Trophy, Users } from 'lucide-react';

export default function Achievements() {
  const stats = [
    {
      icon: <Users className="h-8 w-8 text-blue-600" />,
      value: '50,000+',
      label: 'Patients Served',
    },
    {
      icon: <MapPin className="h-8 w-8 text-blue-600" />,
      value: '5+',
      label: 'Districts Covered',
    },
    {
      icon: <Calendar className="h-8 w-8 text-blue-600" />,
      value: '5+',
      label: 'Years of Service',
    },
    {
      icon: <Star className="h-8 w-8 text-blue-600" />,
      value: '4.8/5',
      label: 'Patient Satisfaction',
    },
  ];

  const awards = [
    {
      icon: <Trophy className="h-12 w-12 text-yellow-500" />,
      title: 'Healthcare Innovation Award',
      year: '2022',
      description:
        'Recognized for pioneering home healthcare services and telemedicine solutions.',
    },
    {
      icon: <Award className="h-12 w-12 text-yellow-500" />,
      title: 'Excellence in Patient Care',
      year: '2021',
      description:
        'Awarded for maintaining the highest standards of medical care and patient satisfaction.',
    },
    {
      icon: <Star className="h-12 w-12 text-yellow-500" />,
      title: 'Best Healthcare Startup',
      year: '2020',
      description:
        'Named the most promising healthcare startup for our innovative approach to medical service delivery.',
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Our Achievements
          </h2>
          <p className="text-xl text-gray-600">
            Milestones that mark our journey in transforming healthcare delivery
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-blue-50 rounded-lg p-6 text-center"
            >
              <div className="flex justify-center mb-4">{stat.icon}</div>
              <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {awards.map((award) => (
            <div
              key={award.title}
              className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex justify-center mb-4">{award.icon}</div>
              <div className="text-center">
                <h3 className="text-xl font-bold mb-1">{award.title}</h3>
                <p className="text-blue-600 font-medium mb-3">{award.year}</p>
                <p className="text-gray-700">{award.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
