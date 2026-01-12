// components/AboutUs/VisionSection.tsx
'use client';

import Image from 'next/image';

const serviceCategories = [
  {
    title: 'TRADITIONAL',
    description: 'Local directory is the smartest way to find the best services'
  },
  {
    title: 'MALL MEDIA',
    description: 'Local directory is the smartest way to find the best services'
  },
  {
    title: 'DIGITAL OOH MEDIA',
    description: 'Local directory is the smartest way to find the best services'
  },
  {
    title: 'AIRPORT BRANDING',
    description: 'Local directory is the smartest way to find the best services'
  },
  {
    title: 'OFFICE BRANDING',
    description: 'Local directory is the smartest way to find the best services'
  },
  {
    title: 'TRANSIT MEDIA',
    description: 'Local directory is the smartest way to find the best services'
  }
];

export default function VisionSection() {
  return (<>
     <section className="py-16 md:py-24 px-4 bg-[#f5f5f3]">
      <div className="container max-w-7xl mx-auto">
        {/* Service Categories */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-16">
          {serviceCategories.map((service, index) => (
            <div
              key={index}
              className="bg-[#2a2a2a] text-white p-6 rounded-lg text-center hover:bg-[#3a3a3a] transition-colors"
            >
              <h3 className="font-bold text-sm mb-3 uppercase tracking-wide">
                {service.title}
              </h3>
              <p className="text-xs leading-relaxed opacity-90">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Vision Content with India Map */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="order-2 md:order-1">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              Our Vision
            </h2>
            
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Our vision to create a holistic system that helps a user quickly and efficiently 
                plan, book and manage out of home advertising campaigns across the globe. We want 
                to provide a voice to your brand, show you the power of marketing communication, 
                and build a bridge between your brand and customer.
              </p>
              
              <p>
                <span className="font-semibold text-gray-800">We</span> do it in a different way. 
                We've got the creative eye and the perfect equation of ideas. We help you grow by 
                adding the word called success to your brand. Thus to conclude our vision is to be 
                the master touch, you need, to be visible and heard.
              </p>
            </div>
          </div>

          {/* India Map with Images */}
          <div className="order-2 md:order-2 flex justify-center w-full">
            <div className="relative w-full aspect-[3/4] max-w-[400px]">
              <Image
                src="/images/India_map.png" 
                alt="India map with locations"
                fill
                className="object-contain"
                // sizes="(max-width:) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  </>);
}
