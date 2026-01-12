// app/contact/page.tsx
import ContactHero from '@/components/Contact/ContactHero';
import ContactFormSection from '@/components/Contact/ContactFormSection';
import ContactCTA from '@/components/Contact/ContactCTA';

export default function ContactPage() {
  return (
    <main>
      <ContactHero />
      <ContactFormSection />
      <ContactCTA />
    </main>
  );
}
