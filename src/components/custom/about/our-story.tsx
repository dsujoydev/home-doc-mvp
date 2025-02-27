import Image from 'next/image';

export default function OurStory() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Story</h2>
          <p className="text-xl text-gray-600">
            How we started and grew to become the leading home healthcare
            provider
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative h-[400px] rounded-xl overflow-hidden">
            <Image
              src="/placeholder.svg?height=400&width=600"
              alt="HomeDoc founders"
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="bg-blue-600 text-white text-lg font-bold rounded-full w-12 h-12 flex items-center justify-center shrink-0">
                  2018
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    The Beginning
                  </h3>
                  <p className="text-gray-700">
                    HomeDoc was founded by Dr. Rahman and Dr. Khan, who
                    recognized the challenges many patients faced in accessing
                    quality healthcare, especially the elderly and those with
                    mobility issues.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-blue-600 text-white text-lg font-bold rounded-full w-12 h-12 flex items-center justify-center shrink-0">
                  2019
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    Expanding Services
                  </h3>
                  <p className="text-gray-700">
                    We expanded our team to include specialists across multiple
                    disciplines and introduced nursing care and health checkup
                    packages.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-blue-600 text-white text-lg font-bold rounded-full w-12 h-12 flex items-center justify-center shrink-0">
                  2020
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    Digital Transformation
                  </h3>
                  <p className="text-gray-700">
                    During the pandemic, we rapidly adapted to provide
                    telemedicine services, allowing patients to receive care
                    without leaving their homes.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-blue-600 text-white text-lg font-bold rounded-full w-12 h-12 flex items-center justify-center shrink-0">
                  2023
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Today</h3>
                  <p className="text-gray-700">
                    Today, HomeDoc serves thousands of patients across multiple
                    districts, with a team of over 100 healthcare professionals
                    dedicated to providing exceptional care.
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
