import { Award, Calendar, MapPin, Star, Trophy, Users } from 'lucide-react';

export default function Achievements() {
  const stats = [
    {
      icon: <Users className="h-8 w-8 text-blue-600" />,
      value: '100+',
      label: 'Patients Served',
    },
    {
      icon: <MapPin className="h-8 w-8 text-blue-600" />,
      value: '1',
      label: 'District Covered',
    },
    {
      icon: <Calendar className="h-8 w-8 text-blue-600" />,
      value: '<1',
      label: 'Year of Service',
    },
    {
      icon: <Star className="h-8 w-8 text-blue-600" />,
      value: '4.7/5',
      label: 'Patient Satisfaction',
    },
  ];

  const milestones = [
    {
      icon: <Trophy className="h-12 w-12 text-blue-500" />,
      title: 'Launch of HomeDoc',
      year: '2025',
      description:
        'Successfully launched our home healthcare service in Dhaka with our initial team of medical professionals.',
    },
    {
      icon: <Award className="h-12 w-12 text-blue-500" />,
      title: 'First 50 Patients',
      year: '2025',
      description:
        'Reached our first milestone of serving 50 patients with quality healthcare in the comfort of their homes.',
    },
    {
      icon: <Star className="h-12 w-12 text-blue-500" />,
      title: 'Digital Platform Release',
      year: '2025',
      description:
        'Launched our mobile app and website to make booking home doctor visits easier and more accessible.',
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Our Journey So Far
          </h2>
          <p className="text-xl text-gray-600">
            Key milestones in our first year of transforming healthcare delivery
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
          {milestones.map((milestone) => (
            <div
              key={milestone.title}
              className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex justify-center mb-4">{milestone.icon}</div>
              <div className="text-center">
                <h3 className="text-xl font-bold mb-1">{milestone.title}</h3>
                <p className="text-blue-600 font-medium mb-3">
                  {milestone.year}
                </p>
                <p className="text-gray-700">{milestone.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
