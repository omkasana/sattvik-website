// components/Contact/ContactHero.tsx
'use client';

export default function ContactHero() {
  return (
    <section className="relative h-[300px] md:h-[400px] flex items-center justify-center bg-gradient-to-br from-[#8b7355] to-[#6b5545]">
      <div className="absolute inset-0 bg-black/20" />
      <div className="relative z-10 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
          Contact Us
        </h1>
        <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
          Let's bring your brand to life with impactful outdoor advertising
        </p>
      </div>
    </section>
  );
}
