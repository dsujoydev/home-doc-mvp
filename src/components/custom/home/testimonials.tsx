import { Card, CardContent, CardFooter } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Image from 'next/image';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Rahima Begum',
      location: 'Dhaka',
      quote:
        'The doctor home visit service was excellent. The doctor was very professional and took time to explain everything clearly. Highly recommended!',
      image:
        'https://images.unsplash.com/photo-1597223557154-721c1cecc4b0?auto=format&fit=crop&w=300&h=300&q=80',
      rating: 5,
    },
    {
      name: 'Abdul Karim',
      location: 'Chittagong',
      quote:
        'I was skeptical about online consultation, but it was so convenient and the doctor was very thorough. The prescribed treatment worked perfectly.',
      image:
        'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=300&h=300&q=80',
      rating: 4,
    },
    {
      name: 'Fatima Khan',
      location: 'Sylhet',
      quote:
        "The nursing care for my elderly mother was exceptional. The nurse was compassionate, skilled, and always on time. We're very grateful.",
      image:
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&h=300&q=80',
      rating: 5,
    },
    {
      name: 'Mohammed Islam',
      location: 'Rajshahi',
      quote:
        'The health checkup package was comprehensive and the technician who came to our home was very professional. Great value for money.',
      image:
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&h=300&q=80',
      rating: 5,
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            What Our Patients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real experiences from people who trusted us with their healthcare
            needs
          </p>
        </div>

        <Carousel className="w-full max-w-5xl mx-auto">
          <CarouselContent>
            {testimonials.map((testimonial) => (
              <CarouselItem
                key={testimonial.name}
                className="md:basis-1/2 lg:basis-1/3"
              >
                <Card className="h-full border-2 border-gray-100 flex flex-col">
                  <CardContent className="pt-6 flex-grow">
                    <div className="flex text-yellow-400 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={`star-${testimonial.name}-${i}`}
                          fill="none"
                          role="img"
                          className={`w-5 h-5 ${i < testimonial.rating ? 'fill-current' : 'stroke-current fill-none'}`}
                          viewBox="0 0 24 24"
                          aria-label={`${i < testimonial.rating ? 'Filled' : 'Empty'} star rating`}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                          />
                        </svg>
                      ))}
                    </div>
                    <blockquote className="text-gray-700 italic mb-4">
                      "{testimonial.quote}"
                    </blockquote>
                  </CardContent>
                  <CardFooter className="pt-4 mt-auto border-t">
                    <div className="flex items-center w-full">
                      <div className="relative h-12 w-12 rounded-full overflow-hidden mr-4">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      </div>
                      <div>
                        <h4 className="font-semibold">{testimonial.name}</h4>
                        <p className="text-sm text-gray-500">
                          {testimonial.location}
                        </p>
                      </div>
                    </div>
                  </CardFooter>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center mt-8">
            <CarouselPrevious className="relative mr-2" />
            <CarouselNext className="relative ml-2" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
