'use client';

import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import type { CarouselApi } from '@/components/ui/carousel';
import Link from 'next/link';
import { useEffect, useState } from 'react';

interface HeroSlide {
  title: string;
  description: string;
  image: string;
  alt: string;
}

const heroSlides: HeroSlide[] = [
  {
    title: 'Your Health, Our Priority',
    description:
      'Connect with qualified doctors for online consultations and home visits.',
    image:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=2070',
    alt: 'Doctor consulting with patient',
  },
  {
    title: 'Expert Medical Care',
    description:
      'Access to specialized healthcare professionals whenever you need.',
    image:
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=2070',
    alt: 'Medical professionals in a hospital',
  },
  {
    title: 'Healthcare at Your Fingertips',
    description: 'Book appointments and consultations with just a few clicks.',
    image:
      'https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&q=80&w=2070',
    alt: 'Patient using healthcare app on smartphone',
  },
];

export default function Hero() {
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();

  useEffect(() => {
    if (!carouselApi) return;

    const interval = setInterval(() => {
      carouselApi.scrollNext();
    }, 6000);

    return () => clearInterval(interval);
  }, [carouselApi]);

  return (
    <div className="relative w-full h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden">
      <Carousel
        setApi={setCarouselApi}
        className="w-full h-full"
        opts={{
          align: 'start',
          loop: true,
        }}
      >
        <CarouselContent>
          {heroSlides.map((slide) => (
            <CarouselItem key={slide.title}>
              <div className="relative w-full h-[500px] md:h-[600px] lg:h-[700px]">
                {/* Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${slide.image})` }}
                >
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
                </div>

                {/* Text Content */}
                <div className="relative h-full flex items-center justify-center text-center px-6 md:px-12">
                  <div className="max-w-3xl text-white">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-4 drop-shadow-md">
                      {slide.title}
                    </h1>
                    <p className="text-lg md:text-xl text-gray-200 mb-6 drop-shadow-md">
                      {slide.description}
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-col md:flex-row gap-4 justify-center">
                      <Link href="/find-doctor">
                        <Button
                          size="lg"
                          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg shadow-md transition"
                        >
                          Find a Doctor
                        </Button>
                      </Link>
                      <Button
                        size="lg"
                        variant="outline"
                        className="text-white border-white hover:bg-white/20 bg-white/10 px-6 py-3 rounded-lg shadow-md transition"
                      >
                        Book Consultation
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Navigation Controls */}
        <CarouselPrevious className="absolute left-4 md:left-8 bg-white/20 hover:bg-white/40 border-white text-white" />
        <CarouselNext className="absolute right-4 md:right-8 bg-white/20 hover:bg-white/40 border-white text-white" />
      </Carousel>
    </div>
  );
}
