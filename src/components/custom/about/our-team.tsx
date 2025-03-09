import { Card, CardContent } from '@/components/ui/card';
import { Facebook, Linkedin, Twitter } from 'lucide-react';
import Image from 'next/image';

export default function OurTeam() {
  const leaders = [
    {
      name: 'Dr. Anika Rahman',
      role: 'Founder & Chief Medical Officer',
      bio: 'Dr. Rahman is a renowned physician with over 20 years of experience in healthcare. She founded HomeDoc with a vision to make quality healthcare accessible to everyone.',
      image:
        'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300',
    },
    {
      name: 'Dr. Kamal Hossain',
      role: 'Co-Founder & Medical Director',
      bio: "Dr. Hossain specializes in internal medicine and has been instrumental in developing HomeDoc's clinical protocols and quality standards.",
      image:
        'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300&h=300',
    },
    {
      name: 'Sarah Ahmed',
      role: 'Chief Operating Officer',
      bio: 'With a background in healthcare management, Sarah oversees the day-to-day operations and ensures seamless service delivery to all our patients.',
      image:
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300&h=300',
    },
    {
      name: 'Mohammed Khan',
      role: 'Chief Technology Officer',
      bio: 'Mohammed leads our technology initiatives, developing innovative solutions that enhance the patient experience and streamline healthcare delivery.',
      image:
        'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300&h=300',
    },
  ];

  const medicalProfessionals = [
    {
      image:
        'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=150&h=150',
      name: 'Dr. Fatima Ali',
      department: 'Cardiology',
      degree: 'MD, FCPS',
    },
    {
      image:
        'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=150&h=150',
      name: 'Dr. Rahul Sen',
      department: 'Pediatrics',
      degree: 'MBBS, DCH',
    },
    {
      image:
        'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&q=80&w=150&h=150',
      name: 'Dr. Nadia Khan',
      department: 'Neurology',
      degree: 'MD, DM',
    },
    {
      image:
        'https://images.unsplash.com/photo-1612531386530-97286d97c2d2?auto=format&fit=crop&q=80&w=150&h=150',
      name: 'Dr. Imran Haque',
      department: 'Orthopedics',
      degree: 'MS, DNB',
    },
    {
      image:
        'https://images.unsplash.com/photo-1642391326410-01a2663a2155?auto=format&fit=crop&q=80&w=150&h=150',
      name: 'Dr. Priya Sharma',
      department: 'Dermatology',
      degree: 'MD, DVD',
    },
    {
      image:
        'https://images.unsplash.com/photo-1618498082410-b4aa22193b38?auto=format&fit=crop&q=80&w=150&h=150',
      name: 'Dr. Ahmed Hassan',
      department: 'General Medicine',
      degree: 'MBBS, FCPS',
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Our Leadership Team
          </h2>
          <p className="text-xl text-gray-600">
            Meet the dedicated professionals leading HomeDoc's mission to
            transform healthcare
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {leaders.map((leader) => (
            <Card
              key={leader.name}
              className="overflow-hidden hover:shadow-md transition-shadow flex flex-col h-full"
            >
              <div className="relative h-64 w-full">
                <Image
                  src={leader.image}
                  alt={leader.name}
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6 flex flex-col flex-grow">
                <div className="flex-grow">
                  <h3 className="text-xl font-bold mb-1">{leader.name}</h3>
                  <p className="text-blue-600 font-medium mb-3">
                    {leader.role}
                  </p>
                  <p className="text-gray-700 mb-4">{leader.bio}</p>
                </div>
                <div className="flex gap-4 mt-auto">
                  <a
                    href="https://facebook.com"
                    className="text-gray-400 hover:text-blue-600 transition-colors"
                    aria-label={`${leader.name}'s Facebook profile`}
                  >
                    <Facebook className="h-5 w-5" />
                  </a>
                  <a
                    href="https://twitter.com"
                    className="text-gray-400 hover:text-blue-600 transition-colors"
                    aria-label={`${leader.name}'s Twitter profile`}
                  >
                    <Twitter className="h-5 w-5" />
                  </a>
                  <a
                    href="https://linkedin.com"
                    className="text-gray-400 hover:text-blue-600 transition-colors"
                    aria-label={`${leader.name}'s LinkedIn profile`}
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Our Medical Professionals
          </h3>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            HomeDoc is proud to work with qualified doctors, nurses, and
            healthcare specialists who share our commitment to excellence in
            patient care.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {medicalProfessionals.map((professional, index) => (
              <div
                key={`medical-professional-${index + 1}`}
                className="flex flex-col items-center"
              >
                <div className="relative h-32 w-32 rounded-lg overflow-hidden mb-2">
                  <Image
                    src={professional.image}
                    alt={professional.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h4 className="font-medium text-sm text-gray-900">
                  {professional.name}
                </h4>
                <p className="text-blue-600 text-xs">
                  {professional.department}
                </p>
                <p className="text-gray-500 text-xs">{professional.degree}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
