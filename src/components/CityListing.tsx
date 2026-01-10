'use client';

import Image from 'next/image';
import Link from 'next/link';

const CityListingsSection = () => {
  const cities = [
    {
      id: 1,
      name: 'Delhi',
      mediaCount: '2493+',
      image: '/cities/delhi.jpg',
      link: '/cities/delhi',
    },
    {
      id: 2,
      name: 'Mumbai',
      mediaCount: '1716+',
      image: '/cities/mumbai.jpg',
      link: '/cities/mumbai',
    },
    {
      id: 3,
      name: 'Bengaluru',
      mediaCount: '960+',
      image: '/cities/bengaluru.jpg',
      link: '/cities/bengaluru',
    },
    {
      id: 4,
      name: 'Chennai',
      mediaCount: '482+',
      image: '/cities/chennai.jpg',
      link: '/cities/chennai',
    },
    {
      id: 5,
      name: 'Hyderabad',
      mediaCount: '897+',
      image: '/cities/hyderabad.jpg',
      link: '/cities/hyderabad',
    },
    {
      id: 6,
      name: 'Pune',
      mediaCount: '429+',
      image: '/cities/pune.jpg',
      link: '/cities/pune',
    },
    {
      id: 7,
      name: 'noida',
      mediaCount: '989+',
      image: '/cities/pune.jpg',
      link: '/cities/pune',
    },
    {
      id: 8,
      name: 'Pune',
      mediaCount: '429+',
      image: '/cities/pune.jpg',
      link: '/cities/pune',
    },
  ];

  return (
    <section className="py-12 lg:py-20 bg-gray-100 scale">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Explore your City Listings
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
            Explore some of the best business from around the world from our
            partners and friends.
          </p>
        </div>

        {/* Cities Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 scale-95">
          {cities.map((city) => (
            <Link
              key={city.id}
              href={city.link}
              className="group relative overflow-hidden rounded-2xl aspect-[4/3] block"
            >
              {/* Background Image */}
              <Image
                src={city.image}
                alt={`${city.name} city`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

              {/* Text Content Overlay */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
                <h3 className="text-white text-xl sm:text-3xl font-bold mb-1">
                  {city.name}
                </h3>
                <p className="text-white text-lg sm:text-xl font-semibold">
                  {city.mediaCount}
                  <span className="font-normal">medias</span>
                </p>
              </div>

              {/* Hover Effect Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CityListingsSection;
