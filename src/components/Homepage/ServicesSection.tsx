'use client';

import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const ServicesCarousel = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'start',
    slidesToScroll: 1,
    breakpoints: {
      '(min-width: 768px)': { slidesToScroll: 2 },
      '(min-width: 1024px)': { slidesToScroll: 4 },
    },
  });

  const [prevBtnEnabled, setPrevBtnEnabled] = useState(false);
  const [nextBtnEnabled, setNextBtnEnabled] = useState(false);

  const services = [
    {
      id: 1,
      title: 'OOH Advertising',
      image: '/services/ooh-advertising.jpg',
      link: '/ooh-advertising',
    },
    {
      id: 2,
      title: 'OOH Innovation',
      image: '/services/ooh-innovation.jpg',
      link: '/ooh-innovation',
    },
    {
      id: 3,
      title: 'LED Video Wall Screen',
      image: '/services/led-video-wall.jpg',
      link: '/led-video-wall-screen',
    },
    {
      id: 4,
      title: 'Inshop Branding',
      image: '/services/inshop-branding.jpg',
      link: '/print-branding',
    },
    {
      id: 5,
      title: 'Transit Media',
      image: '/services/transit-media.jpg',
      link: '/transit-media',
    },
    {
      id: 6,
      title: 'Creative Desinging',
      image: '/services/creative-designing.jpg',
      link: '/creative-desinging',
    },
    {
      id: 7,
      title: 'Social Media Marketing',
      image: '/services/social-media-marketing.jpg',
      link: '/social-media-marketing',
    },
    {
      id: 8,
      title: 'Digital Marketing',
      image: '/services/digital-marketing.jpg',
      link: '/digital-marketing',
    },
    {
      id: 9,
      title: 'Video Production & Photography',
      image: '/services/video-production.jpg',
      link: '/video-production',
    },
    {
      id: 10,
      title: 'Public Relation',
      image: '/services/public-relation.jpg',
      link: '/public-relation',
    },
    {
      id: 11,
      title: 'Events',
      image: '/services/events.jpg',
      link: '/events',
    },
    {
      id: 12,
      title: 'Radio/TVC',
      image: '/services/radio-tvc.jpg',
      link: '/radio-tvc',
    },
    {
      id: 13,
      title: 'Movie Promotion',
      image: '/services/movie-promotion.jpg',
      link: '/movie-promotion',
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
    <section className="py-12 lg:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8 lg:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
            Our Services
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl">
            Choose from below to deliver advertisements in a truly exciting,
            innovative and creative way.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Navigation Buttons - Desktop Only */}
          <button
            onClick={scrollPrev}
            className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 items-center justify-center bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
            disabled={!prevBtnEnabled}
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>

          <button
            onClick={scrollNext}
            className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 items-center justify-center bg-white rounded-full shadow-lg hover:bg-gray-100 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
            disabled={!nextBtnEnabled}
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6 text-gray-700" />
          </button>

          {/* Embla Carousel */}
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex touch-pan-y">
              {services.map((service) => (
                <div
                  key={service.id}
                  className="flex-[0_0_100%] min-w-0 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] xl:flex-[0_0_25%] pl-4"
                >
                  <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100 h-full">
                    {/* Card with Image on Left, Content on Right */}
                    <div className="flex flex-col h-full">
                      {/* Image Container */}
                      <div className="relative h-48 overflow-hidden bg-gray-100 flex-shrink-0">
                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>

                      {/* Content Container */}
                      <div className="flex flex-col justify-between flex-1 p-4">
                        {/* Title at Top */}
                        <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2">
                          {service.title}
                        </h3>

                        {/* View Detail at Bottom */}
                        <Link
                          href={service.link}
                          className="inline-flex items-center text-sm font-semibold text-gray-700 hover:text-gray-900 transition-colors group/link self-start"
                        >
                          <span>View Detail</span>
                          <ArrowRight className="w-4 h-4 ml-1 group-hover/link:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Navigation Dots */}
          <div className="flex justify-center gap-2 mt-6 lg:hidden">
            {Array.from({ length: Math.ceil(services.length / 2) }).map(
              (_, index) => (
                <button
                  key={index}
                  onClick={() => emblaApi?.scrollTo(index * 2)}
                  className="w-2 h-2 rounded-full bg-gray-300 hover:bg-gray-400 transition-colors"
                  aria-label={`Go to slide ${index + 1}`}
                />
              )
            )}
          </div>
        </div>

        {/* Get Your First Ad Banner */}
        <div className="mt-12 lg:mt-20">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center p-6 lg:p-10">
              {/* Left - Icon */}
              <div className="md:col-span-2 flex justify-center md:justify-start">
                <div className="w-20 h-20 lg:w-24 lg:h-24 relative flex-shrink-0">
                  <Image
                    src="/images/celebration.jpg"
                    alt="Celebration"
                    width={96}
                    height={96}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              {/* Center - Text Content */}
              <div className="md:col-span-7 text-center md:text-left">
                <h3 className="text-2xl lg:text-4xl font-bold text-gray-900 mb-2">
                  Get Your First Ad!
                </h3>
                <p className="text-base lg:text-lg text-gray-600">
                  Boost your business with a free advertisement!*
                </p>
              </div>

              {/* Right - CTA Button */}
              <div className="md:col-span-3 flex justify-center md:justify-end">
                <Link
                  href="/get-started"
                  className="inline-block bg-gray-900 hover:bg-gray-800 text-white font-bold text-sm lg:text-base px-8 py-3 lg:px-10 lg:py-4 rounded-lg shadow-md transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5 whitespace-nowrap"
                >
                  GET IT NOW
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesCarousel;
