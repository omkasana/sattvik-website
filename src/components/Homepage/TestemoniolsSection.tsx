'use client';

import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import Image from 'next/image';

const TestimonialsSection = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: 'start',
      slidesToScroll: 1,
    },
    [Autoplay({ delay: 5000, stopOnInteraction: false })]
  );

  const [prevBtnEnabled, setPrevBtnEnabled] = useState(false);
  const [nextBtnEnabled, setNextBtnEnabled] = useState(false);

  const testimonials = [
    {
      id: 1,
      name: 'Anoop Mohan',
      avatar: '/avatars/anoop.jpg', // Replace with actual image path
      testimonial:
        'We consider the outdoor promotion for Pepsi in summer in Delhi to be a spectacular success. We greatly appreciate their role and vision in the campaign. It was a job well done. Keep it up. Gohoardings!',
    },
    {
      id: 2,
      name: 'Ankur Sharma',
      avatar: '/avatars/ankur.jpg',
      testimonial:
        "My experience with Gohoardings can be best described as 'it's like a glove'. They have understood exactly what we require. Our advertisement campaigns with them have received unbelievably good response.",
    },
    {
      id: 3,
      name: 'Amit Sharma',
      avatar: '/avatars/amit.jpg',
      testimonial:
        'Would definitely recommend GoHoardings for OOH at the most reasonable prices. Punctuality, creativity, quality and low-prices, all at one place. Great work guys.',
    },
    {
      id: 4,
      name: 'Nitin Pal',
      avatar: '/avatars/nitin.jpg',
      testimonial:
        'Totally loved the way you guys paid attention to each and every minute detail. Thanks for providing us with great creative approaches in such a short span of time. Had an amazing experience.',
    },
    {
      id: 5,
      name: 'Rajesh Kumar',
      avatar: '/avatars/rajesh.jpg',
      testimonial:
        'Outstanding service! The team at Gohoardings delivered beyond our expectations. Their creativity and professionalism made our campaign a huge success.',
    },
    {
      id: 6,
      name: 'Priya Singh',
      avatar: '/avatars/priya.jpg',
      testimonial:
        'Excellent work and timely delivery. The quality of outdoor advertising they provide is unmatched. Highly recommended for any business looking to grow.',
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
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            What Our Clients Say About Us!
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-4xl mx-auto">
            Our clients praise our advertising agency for exceptional creativity,
            results-driven campaigns and unmatched dedication to their success.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative">
          {/* Navigation Buttons */}
          {/* <button
            onClick={scrollPrev}
            className="absolute bottom-0 top- -translate-y-1/2 -translate-x-4 lg:-translate-x-12 z-10 w-12 h-12 flex items-center justify-center bg-gray-200 hover:bg-gray-300 rounded-full shadow-lg transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
            disabled={!prevBtnEnabled}
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>

          <button
            onClick={scrollNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-12 z-10 w-12 h-12 flex items-center justify-center bg-gray-200 hover:bg-gray-300 rounded-full shadow-lg transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
            disabled={!nextBtnEnabled}
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6 text-gray-700" />
          </button> */}

          {/* Embla Carousel */}
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex touch-pan-y -ml-4 lg:-ml-6">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="flex-[0_0_100%] min-w-0 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] pl-4 lg:pl-6"
                >
                  {/* Testimonial Card */}
                  <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-200 h-full flex flex-col">
                    {/* Card Content */}
                    <div className="p-6 lg:p-8 flex-1 flex flex-col">
                      {/* Quote Icon */}
                      <div className="flex justify-end mb-4">
                        <Quote className="w-10 h-10 text-yellow-400 fill-yellow-400" />
                      </div>

                      {/* Avatar & Name */}
                      <div className="flex items-center mb-4">
                        <div className="w-14 h-14 rounded-full bg-gray-400 flex items-center justify-center mr-4 overflow-hidden flex-shrink-0">
                          <Image
                            src={testimonial.avatar}
                            alt={testimonial.name}
                            width={56}
                            height={56}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900">
                          {testimonial.name}
                        </h3>
                      </div>

                      {/* Testimonial Text */}
                      <p className="text-sm text-gray-700 leading-relaxed flex-1">
                        {testimonial.testimonial}
                      </p>
                    </div>

                    {/* Yellow Bottom Border */}
                    <div className="h-2 bg-yellow-400"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
