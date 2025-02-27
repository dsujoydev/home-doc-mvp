import { Heart, Target, Users } from 'lucide-react';

export default function OurMission() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Our Mission & Vision
          </h2>
          <p className="text-xl text-gray-600">
            We're committed to making quality healthcare accessible to everyone,
            regardless of their location or mobility.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-blue-50 rounded-lg p-8 text-center">
            <div className="mx-auto w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
              <Target className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-4">Our Mission</h3>
            <p className="text-gray-700">
              To provide convenient, high-quality healthcare services at home,
              eliminating barriers to medical access and improving patient
              outcomes.
            </p>
          </div>

          <div className="bg-blue-50 rounded-lg p-8 text-center">
            <div className="mx-auto w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
              <Heart className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-4">Our Vision</h3>
            <p className="text-gray-700">
              To revolutionize healthcare delivery by creating a world where
              quality medical care is available to everyone in the comfort of
              their home.
            </p>
          </div>

          <div className="bg-blue-50 rounded-lg p-8 text-center">
            <div className="mx-auto w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
              <Users className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-4">Our Promise</h3>
            <p className="text-gray-700">
              We promise to deliver compassionate, personalized care with the
              highest standards of medical excellence and patient satisfaction.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
