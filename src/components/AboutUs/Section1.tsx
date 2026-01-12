// components/AboutUs/WelcomeSection.tsx
'use client';

import Image from 'next/image';

export default function WelcomeSection() {
  return (<>


<section className="relative h-[200px] md:h-[300] flex items-center justify-center">
        <div className="absolute inset-0 z-10" />
        <Image
          src="/images/about-hero-bg.png" // Your airport/outdoor image
          alt="About Us"
          fill
          className="object-cover"
          priority
        />
        
      </section>

    
    <section className="py-16 md:py-24 px-4 bg-[#fafaf8]">
      <div className="container max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Text Content */}
          <div className="order-2 md:order-1">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              Welcome to India's largest outdoor advertising agency
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Our advertising network is spread across <strong>130 cities</strong> with more than{' '}
                <strong>1.2 lakh OOH and DOOH sites</strong>, offering hassle-free branding 
                experiences at an unmatched price.
              </p>
              <p>
                We are building brands since <strong>2016</strong>. We believe in innovation, 
                information, and inspiration, thus providing a range of media for the promotion 
                of your goods, products, services, or ideas.
              </p>
              <p>
                We have a delighted customer base for the advertising company domain. We are 
                engaged in providing services by a skilled and experienced team of professionals 
                with utmost perfection.
              </p>
            </div>
          </div>

          {/* Billboard Illustration */}
          <div className="order-2 md:order-2 flex justify-center">
            <div className="relative w-full max-w-[600px] h-[400px] md:h-[500px]">
              <Image
                src="/images/billboard-illustration.png"
                alt="Outdoor advertising billboard illustration"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>




  </>);
}
