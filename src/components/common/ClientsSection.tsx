// components/AboutUs/ClientsSection.tsx
'use client';

import { useState } from 'react';
import Image from 'next/image';

const clients = [
    // First visible row (initially shown)
    { name: 'Audi', logo: '/images/icons/1.png' },
    { name: 'iPhone', logo: '/images/icons/2.png' },
    { name: 'Oppo', logo: '/images/icons/3.png' },
    { name: 'Malabar Gold', logo: '/images/icons/4.png' },
    { name: 'Haldirams', logo: '/images/icons/1.png' },
    { name: 'Zomato', logo: '/images/icons/2.png' },

    // Second row
    { name: 'Swiggy', logo: '/images/icons/3.png' },
    { name: 'Bonn', logo: '/images/icons/4.png' },
    { name: 'TVS', logo: '/images/icons/2.png' },
    { name: 'Bajaj Finserv', logo: '/images/icons/2.png' },
    { name: 'Milkbasket', logo: '/images/icons/1.png' },
    { name: 'EON', logo: '/images/icons/4.png' },

    // Third row
    { name: 'Livspace', logo: '/images/icons/3.png' },
    { name: 'Kobelco', logo: '/images/icons/2.png' },
    { name: 'Balanit', logo: '/images/icons/1.png' },
    { name: 'Kunjani', logo: '/images/icons/1.png' },
    { name: 'MVN University', logo: '/images/icons/4.png' },
    { name: 'Manohar Lal', logo: '/images/icons/4.png' },

    // Fourth row (hidden initially)
    { name: 'Quick Ride', logo: '/images/icons/4.png' },
    { name: 'Next Education', logo: '/images/icons/2.png' },
    { name: 'Shuttl', logo: '/images/icons/1.png' },
    { name: 'Decathlon', logo: '/images/icons/1.png' },
    { name: 'Gillette', logo: '/images/icons/4.png' },
    { name: 'Suzuki', logo: 'images/icons/1.png' },

    // Fifth row (hidden initially)
    { name: 'Vodafone', logo: '/images/icons/1.png' },
    { name: 'Hero', logo: '/images/icons/1.png' },
    { name: 'Hyundai', logo: '/images/icons/1.png' },
    { name: 'Yamaha', logo: '/images/icons/1.png' },
    { name: 'Indian Bank', logo: '/images/icons/1.png' },
    { name: 'Vivo', logo: '/images/icons/1.png' },

    // Sixth row (hidden initially)
    { name: 'Punjab National Bank', logo: '/images/icons/1.png' },
    { name: 'Ola Cabs', logo: '/images/icons/1.png' },
    { name: 'Wipro', logo: '/images/icons/1.png' },
    { name: 'Swachbata', logo: '/images/icons/1.png' },
    { name: 'Bajaj Capital', logo: '/images/icons/1.png' },
    { name: 'BJP', logo: '/images/icons/1.png' },

    // Seventh row (hidden initially)
    { name: 'ICAI', logo: '/images/icons/1.png' },
    { name: 'Rollr', logo: '/images/icons/1.png' },
    { name: 'Vanya Realty', logo: '/images/icons/1.png' },
    { name: 'Supertech', logo: '/images/icons/1.png' },
    { name: 'Indianmart', logo: '/images/icons/1.png' },
    { name: 'Careleague', logo: '/images/icons/1.png' },
];

export default function ClientsSection() {
    const [showAll, setShowAll] = useState(false);

    // Show first 18 logos initially (3 rows), rest on click
    const visibleClients = showAll ? clients : clients.slice(0, 18);

    return (<>
        <section className="py-16 md:py-24 px-4 bg-white">
            <div className="container max-w-7xl mx-auto">
                {/* Heading */}
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-12">
                    Meet our happy clients
                </h2>

                {/* Clients Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 md:gap-8 mb-8">
                    {visibleClients.map((client, index) => (
                        <div
                            key={index}
                            className="flex items-center justify-center p-4 hover:scale-105 transition-transform"
                        >
                            <Image
                                src={client.logo}
                                alt={client.name}
                                width={120}
                                height={80}
                                className="w-full h-auto max-h-16 object-contain grayscale hover:grayscale-0 transition-all"
                            />
                        </div>
                    ))}
                </div>

                {/* Load More Button */}
                {!showAll && (
                    <div className="flex justify-center">
                        <button
                            onClick={() => setShowAll(true)}
                            className="bg-[#2a2a2a] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#3a3a3a] transition-colors"
                        >
                            Load more
                        </button>
                    </div>
                )}
            </div>
        </section>
    </>);
}
