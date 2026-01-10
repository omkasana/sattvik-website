import CityListingsSection from "@/components/CityListing";
import ContactSection from "@/components/ContactSection";
import FAQSection from "@/components/FAQSection";
import HeroSection from "@/components/HeroSection1";
import ServicesSection from "@/components/ServicesSection";
import TestimonialsSection from "@/components/TestemoniolsSection";
import TrendingWorkSection from "@/components/TrendingWork";
import Image from "next/image";

export default function Home() {
  return (
  <>
  <HeroSection/>
  <ServicesSection/>
  <CityListingsSection/>
  <ContactSection/>
  <TestimonialsSection/>
  <TrendingWorkSection/>
  <FAQSection/>
  </>
  );
}
