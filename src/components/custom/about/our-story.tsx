import Image from 'next/image';

export default function OurStory() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Story</h2>
          <p className="text-xl text-gray-600">
            How we started our journey to transform home healthcare in
            Bangladesh
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative h-[400px] rounded-xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&q=80&w=2070"
              alt="HomeDoc founders discussing healthcare plans"
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="bg-blue-600 text-white text-lg font-bold rounded-full w-12 h-12 flex items-center justify-center shrink-0">
                  Jan
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">The Idea</h3>
                  <p className="text-gray-700">
                    HomeDoc was conceived by Dr. Rahman and Dr. Khan in early
                    2023, after witnessing firsthand the challenges many
                    patients faced in accessing quality healthcare, especially
                    the elderly and those with mobility issues.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-blue-600 text-white text-lg font-bold rounded-full w-12 h-12 flex items-center justify-center shrink-0">
                  Feb
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    Initial Team Formation
                  </h3>
                  <p className="text-gray-700">
                    We assembled our core team of 5 healthcare professionals and
                    tech experts, combining medical expertise with digital
                    innovation to create our service model.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-blue-600 text-white text-lg font-bold rounded-full w-12 h-12 flex items-center justify-center shrink-0">
                  March
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    Beta Launch
                  </h3>
                  <p className="text-gray-700">
                    We launched our beta service in select neighborhoods of
                    Dhaka, offering home visits and telemedicine consultations
                    to our first 50 patients.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-blue-600 text-white text-lg font-bold rounded-full w-12 h-12 flex items-center justify-center shrink-0">
                  Now
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Today</h3>
                  <p className="text-gray-700">
                    Just months into our journey, HomeDoc has already served
                    over 100 patients across Dhaka. We're growing our team and
                    expanding our services to meet the increasing demand for
                    convenient, high-quality home healthcare.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
