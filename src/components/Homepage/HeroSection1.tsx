'use client';

import Image from 'next/image';
import { useState } from 'react';
import { MapPin, ChevronDown } from 'lucide-react';

const HeroSection = () => {
  const [location, setLocation] = useState('');
  const [mediaType, setMediaType] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const mediaTypes = [
    'Billboard',
    'Bus Shelter',
    'Metro Station',
    'Airport Branding',
    'Mall Branding',
    'Digital Screen',
    'Transit Media',
    'Hoarding',
  ];

  const handleSearch = () => {
    console.log('Searching:', { location, mediaType });
    // Add your search logic here
  };

  return (
    <section className="relative bg-gradient-to-br from-gray-50 to-gray-100 pt-20 lg:pt-24 scale">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center py-12 lg:py-20">
          {/* Left Content */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              India's Largest{' '}
              <span className="block mt-2">Outdoor Advertising</span>
              <span className="block mt-2">Agency</span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-gray-700 max-w-2xl mx-auto lg:mx-0">
              OOH Advertising made easy Search Media. Check Availability. Book
              Online.
            </p>

            <div className="mt-8">
              <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold px-8 py-3 rounded-md shadow-lg transition-all duration-200 hover:shadow-xl transform hover:-translate-y-0.5">
                Enquire now
              </button>
            </div>

            {/* Search Bar - Desktop & Tablet */}
            <div className="mt-12 hidden sm:block">
              <div className="bg-white rounded-2xl shadow-xl p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                {/* Location Input */}
                <div className="flex-1 relative">
                  <div className="flex items-center bg-gray-100 rounded-lg px-4 py-3">
                    <MapPin className="w-5 h-5 text-gray-500 mr-3" />
                    <input
                      type="text"
                      placeholder="Search your location"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="bg-transparent flex-1 outline-none text-gray-700 placeholder-gray-500"
                    />
                  </div>
                </div>

                {/* Media Type Dropdown */}
                <div className="flex-1 relative">
                  <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="w-full flex items-center justify-between bg-gray-100 rounded-lg px-4 py-3 text-left hover:bg-gray-200 transition-colors"
                  >
                    <span className={mediaType ? 'text-gray-700' : 'text-gray-500'}>
                      {mediaType || 'Select your media type'}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-gray-500 transition-transform ${
                        isDropdownOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {/* Dropdown Menu */}
                  {isDropdownOpen && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-xl border border-gray-200 z-10 max-h-60 overflow-y-auto">
                      {mediaTypes.map((type) => (
                        <button
                          key={type}
                          onClick={() => {
                            setMediaType(type);
                            setIsDropdownOpen(false);
                          }}
                          className="w-full text-left px-4 py-3 hover:bg-gray-100 transition-colors text-gray-700 border-b border-gray-100 last:border-b-0"
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Search Button */}
                <button
                  onClick={handleSearch}
                  className="bg-gray-800 hover:bg-gray-900 text-white font-semibold px-8 py-3 rounded-lg transition-colors duration-200 whitespace-nowrap"
                >
                  Search
                </button>
              </div>
            </div>

            {/* Search Bar - Mobile */}
            <div className="mt-8 sm:hidden space-y-3">
              <div className="bg-white rounded-xl shadow-lg p-4 space-y-3">
                {/* Location Input */}
                <div className="flex items-center bg-gray-100 rounded-lg px-4 py-3">
                  <MapPin className="w-5 h-5 text-gray-500 mr-3" />
                  <input
                    type="text"
                    placeholder="Search your location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="bg-transparent flex-1 outline-none text-gray-700 placeholder-gray-500"
                  />
                </div>

                {/* Media Type Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="w-full flex items-center justify-between bg-gray-100 rounded-lg px-4 py-3 text-left"
                  >
                    <span className={mediaType ? 'text-gray-700' : 'text-gray-500'}>
                      {mediaType || 'Select your media type'}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-gray-500 transition-transform ${
                        isDropdownOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isDropdownOpen && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-xl border border-gray-200 z-10 max-h-48 overflow-y-auto">
                      {mediaTypes.map((type) => (
                        <button
                          key={type}
                          onClick={() => {
                            setMediaType(type);
                            setIsDropdownOpen(false);
                          }}
                          className="w-full text-left px-4 py-3 hover:bg-gray-100 transition-colors text-gray-700 border-b border-gray-100 last:border-b-0"
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Search Button */}
                <button
                  onClick={handleSearch}
                  className="w-full bg-gray-800 hover:bg-gray-900 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
                >
                  Search
                </button>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="w-full max-w-md lg:max-w-lg xl:max-w-xl">
              <Image
                src="/cloud_gif.gif"
                alt="Outdoor Advertising Illustration"
                width={600}
                height={600}
                unoptimized
                priority
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
