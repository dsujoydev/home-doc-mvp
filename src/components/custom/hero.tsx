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
import {} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';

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
      'Connect with qualified doctors for online consultations and home visits',
    image:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=2070',
    alt: 'Doctor consulting with patient',
  },
  {
    title: 'Expert Medical Care',
    description:
      'Access to specialized healthcare professionals whenever you need',
    image:
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=2070',
    alt: 'Medical professionals in a hospital',
  },
  {
    title: 'Healthcare at Your Fingertips',
    description: 'Book appointments and consultations with just a few clicks',
    image:
      'https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&q=80&w=2070',
    alt: 'Patient using healthcare app on smartphone',
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();

  const handleSlideChange = useCallback((index: number) => {
    setCurrentSlide(index);
  }, []);

  useEffect(() => {
    if (!carouselApi) {
      return;
    }

    carouselApi.on('select', () =>
      handleSlideChange(carouselApi.selectedScrollSnap()),
    );

    return () => {
      carouselApi.off('select', () =>
        handleSlideChange(carouselApi.selectedScrollSnap()),
      );
    };
  }, [carouselApi, handleSlideChange]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (carouselApi) {
        carouselApi.scrollNext();
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [carouselApi]);

  return (
    <div className="relative h-[600px] overflow-hidden">
      <Carousel
        setApi={setCarouselApi}
        className="w-full h-full"
        opts={{
          align: 'start',
          loop: true,
        }}
      >
        <CarouselContent>
          {heroSlides.map((slide, index) => (
            <CarouselItem key={`hero-slide-${slide.title.toLowerCase()}`}>
              <div className="relative h-[600px]">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${slide.image})` }}
                >
                  <div className="absolute inset-0 bg-black/50" />
                </div>
                <div className="relative h-full container mx-auto px-4 flex items-center">
                  <div className="max-w-2xl text-white">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6">
                      {slide.title}
                    </h1>
                    <p className="text-xl text-gray-200 mb-8">
                      {slide.description}
                    </p>
                    <div className="flex gap-4">
                      <Button
                        size="lg"
                        className="bg-blue-600 hover:bg-blue-700"
                        onClick={() => {
                          window.location.href = '/find-doctor';
                        }}
                      >
                        Find a Doctor
                      </Button>
                      <Button
                        size="lg"
                        variant="outline"
                        className="text-white border-white hover:bg-white/20"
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
        <CarouselPrevious className="left-4 bg-white/20 hover:bg-white/40 border-white text-white" />
        <CarouselNext className="right-4 bg-white/20 hover:bg-white/40 border-white text-white" />
      </Carousel>
    </div>
  );
}
