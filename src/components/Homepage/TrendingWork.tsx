'use client';

import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const TrendingWorkSection = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: 'start',
      slidesToScroll: 1,
    },
    [Autoplay({ delay: 4000, stopOnInteraction: false })]
  );

  const [prevBtnEnabled, setPrevBtnEnabled] = useState(false);
  const [nextBtnEnabled, setNextBtnEnabled] = useState(false);

  const works = [
    {
      id: 1,
      city: 'Delhi',
      location: 'Akshardham, Delhi...',
      image: '/works/delhi-akshardham.jpg',
      link: '/work/delhi-akshardham',
    },
    {
      id: 2,
      city: 'Mumbai',
      location: 'Mall Rd, Mumbai...',
      image: '/works/mumbai-mall-rd.jpg',
      link: '/work/mumbai-mall-rd',
    },
    {
      id: 3,
      city: 'Noida',
      location: 'Mayur Vihar, Delhi...',
      image: '/works/noida-mayur-vihar.jpg',
      link: '/work/noida-mayur-vihar',
    },
    {
      id: 4,
      city: 'Noida',
      location: 'Mayur Vihar, Delhi...',
      image: '/works/noida-mayur-vihar-2.jpg',
      link: '/work/noida-mayur-vihar-2',
    },
    {
      id: 5,
      city: 'Bengaluru',
      location: 'MG Road, Bengaluru...',
      image: '/works/bengaluru-mg-road.jpg',
      link: '/work/bengaluru-mg-road',
    },
    {
      id: 6,
      city: 'Chennai',
      location: 'Anna Nagar, Chennai...',
      image: '/works/chennai-anna-nagar.jpg',
      link: '/work/chennai-anna-nagar',
    },
  ];

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setPrevBtnEnabled(emblaApi.canScrollPrev());
    setNextBtnEnabled(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
  }, [emblaApi, onSelect]);

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Choose what is Trending in your City
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
            Choose the best ways to deliver relevant messages to the relevant
            audience.
          </p>
        </div>

        {/* Work Carousel */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={scrollPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-12 z-10 w-12 h-12 flex items-center justify-center bg-white hover:bg-gray-100 rounded-full shadow-xl transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
            disabled={!prevBtnEnabled}
            aria-label="Previous work"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>

          <button
            onClick={scrollNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-12 z-10 w-12 h-12 flex items-center justify-center bg-white hover:bg-gray-100 rounded-full shadow-xl transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
            disabled={!nextBtnEnabled}
            aria-label="Next work"
          >
            <ChevronRight className="w-6 h-6 text-gray-700" />
          </button>

          {/* Embla Carousel */}
          <div className="overflow-hidden rounded-2xl" ref={emblaRef}>
            <div className="flex touch-pan-y -ml-4">
              {works.map((work) => (
                <div
                  key={work.id}
                  className="flex-[0_0_100%] min-w-0 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] xl:flex-[0_0_25%] pl-4"
                >
                  {/* Work Card with Image Background and Text Overlay */}
                  <Link
                    href={work.link}
                    className="group relative block overflow-hidden rounded-xl aspect-[4/3] shadow-lg hover:shadow-2xl transition-shadow duration-300"
                  >
                    {/* Background Image */}
                    <Image
                      src={work.image}
                      alt={`${work.city} - ${work.location}`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                    {/* Text Content Overlay */}
                    <div className="absolute inset-0 flex flex-col justify-end p-6">
                      <p className="text-white text-sm font-semibold mb-1">
                        {work.city}
                      </p>
                      <h3 className="text-white text-xl font-bold">
                        {work.location}
                      </h3>
                    </div>

                    {/* Hover Overlay Effect */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Carousel Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {works.slice(0, 4).map((_, index) => (
              <button
                key={index}
                onClick={() => emblaApi?.scrollTo(index)}
                className="w-2.5 h-2.5 rounded-full bg-gray-300 hover:bg-gray-400 transition-colors"
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrendingWorkSection;
