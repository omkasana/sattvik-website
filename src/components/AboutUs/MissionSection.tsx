// components/AboutUs/MissionSection.tsx
'use client';

import Image from 'next/image';

export default function MissionSection() {
  return (<>
    <section className="py-16 md:py-24 px-4 bg-white">
      <div className="container max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Illustration - Hidden on mobile */}
          <div className="hidden md:flex justify-center">
            <Image
              src="/images/vision.png" 
              alt="Customer service representative"
              width={500}
              height={400}
              className="w-full h-auto max-w-[500px]"
            />
          </div>

          {/* Text Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              Our Mission
            </h2>
            
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                We aim to become the world's best OOH and DOOH advertising company. Our 
                mission is to guide you to find your brand's voice and help you to tell a bigger 
                story through our best services available in city. 'Quality never goes out of style' 
                and we ensure to provide the best one.
              </p>
              
              <p>
                The promotion that your company needs, for the traffic, you would love. Where 
                creativity meets ads, You've got a business, we have got brilliant minds, striving 
                each day to make this space the Leading Outdoor Advertising agency in India
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </>);
}
