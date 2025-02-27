import { Card, CardContent } from '@/components/ui/card';
import { Facebook, Linkedin, Twitter } from 'lucide-react';
import Image from 'next/image';

export default function OurTeam() {
  const leaders = [
    {
      name: 'Dr. Anika Rahman',
      role: 'Founder & Chief Medical Officer',
      bio: 'Dr. Rahman is a renowned physician with over 20 years of experience in healthcare. She founded HomeDoc with a vision to make quality healthcare accessible to everyone.',
      image: '/placeholder.svg?height=300&width=300',
    },
    {
      name: 'Dr. Kamal Hossain',
      role: 'Co-Founder & Medical Director',
      bio: "Dr. Hossain specializes in internal medicine and has been instrumental in developing HomeDoc's clinical protocols and quality standards.",
      image: '/placeholder.svg?height=300&width=300',
    },
    {
      name: 'Sarah Ahmed',
      role: 'Chief Operating Officer',
      bio: 'With a background in healthcare management, Sarah oversees the day-to-day operations and ensures seamless service delivery to all our patients.',
      image: '/placeholder.svg?height=300&width=300',
    },
    {
      name: 'Mohammed Khan',
      role: 'Chief Technology Officer',
      bio: 'Mohammed leads our technology initiatives, developing innovative solutions that enhance the patient experience and streamline healthcare delivery.',
      image: '/placeholder.svg?height=300&width=300',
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
              className="overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="relative h-64 w-full">
                <Image
                  src={leader.image || '/placeholder.svg'}
                  alt={leader.name}
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-1">{leader.name}</h3>
                <p className="text-blue-600 font-medium mb-3">{leader.role}</p>
                <p className="text-gray-700 mb-4">{leader.bio}</p>
                <div className="flex gap-4">
                  <a
                    href="https://facebook.com"
                    className="text-gray-400 hover:text-blue-600 transition-colors"
                  >
                    <Facebook className="h-5 w-5" />
                  </a>
                  <a
                    href="https://twitter.com"
                    className="text-gray-400 hover:text-blue-600 transition-colors"
                  >
                    <Twitter className="h-5 w-5" />
                  </a>
                  <a
                    href="https://linkedin.com"
                    className="text-gray-400 hover:text-blue-600 transition-colors"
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
            HomeDoc is proud to work with over 100 qualified doctors, nurses,
            and healthcare specialists who share our commitment to excellence in
            patient care.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[...Array(6)].map((_, index) => (
              <div
                key={`medical-professional-${index + 1}`}
                className="relative h-32 w-full rounded-lg overflow-hidden"
              >
                <Image
                  src="/placeholder.svg?height=150&width=150"
                  alt={`Medical professional ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
