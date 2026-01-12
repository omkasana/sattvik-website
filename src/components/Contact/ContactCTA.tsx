// components/Contact/ContactCTA.tsx
'use client';

export default function ContactCTA() {
  return (
    <section className="py-12 md:py-16 lg:py-20 px-4 bg-gradient-to-br from-[#2a2a2a] to-[#1a1a1a] text-white">
      <div className="container max-w-6xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 md:mb-6 px-4">
          Why Choose Sattvik Living?
        </h2>
        
        <p className="text-sm md:text-base text-gray-300 mb-8 md:mb-12 max-w-2xl mx-auto px-4">
          India's leading outdoor advertising agency with pan-India presence
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 mt-8 md:mt-12 px-4">
          <div className="p-4 md:p-6 bg-white/5 rounded-lg backdrop-blur-sm">
            <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#d4a574] mb-3 md:mb-4">
              130+
            </div>
            <h3 className="text-lg md:text-xl font-semibold mb-2">Cities Covered</h3>
            <p className="text-sm md:text-base text-gray-300">
              Pan-India presence with extensive reach across major cities
            </p>
          </div>
          
          <div className="p-4 md:p-6 bg-white/5 rounded-lg backdrop-blur-sm">
            <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#d4a574] mb-3 md:mb-4">
              1.2L+
            </div>
            <h3 className="text-lg md:text-xl font-semibold mb-2">Media Locations</h3>
            <p className="text-sm md:text-base text-gray-300">
              Vast network of OOH and DOOH advertising sites
            </p>
          </div>
          
          <div className="p-4 md:p-6 bg-white/5 rounded-lg backdrop-blur-sm">
            <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#d4a574] mb-3 md:mb-4">
              10+
            </div>
            <h3 className="text-lg md:text-xl font-semibold mb-2">Years Experience</h3>
            <p className="text-sm md:text-base text-gray-300">
              Building brands since 2016 with proven expertise
            </p>
          </div>
        </div>

        <div className="mt-10 md:mt-12 lg:mt-16 px-4">
          <p className="text-base md:text-lg text-gray-300 mb-6 md:mb-8 max-w-2xl mx-auto">
            Ready to make your brand visible? We're here to help you every step of the way.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center max-w-md mx-auto">
            <a
              href="tel:+91XXXXXXXXXX"
              className="inline-block bg-white text-[#2a2a2a] px-6 md:px-8 py-3 md:py-4 rounded-lg font-bold text-sm md:text-base hover:bg-gray-100 transition-colors active:scale-95"
            >
              Call Us Now
            </a>
            <a
              href="mailto:info@sattvikliving.com"
              className="inline-block bg-[#8b7355] text-white px-6 md:px-8 py-3 md:py-4 rounded-lg font-bold text-sm md:text-base hover:bg-[#6b5545] transition-colors active:scale-95"
            >
              Email Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
