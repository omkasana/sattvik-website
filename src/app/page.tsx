import ClientsSection from "@/components/common/ClientsSection";
import CityListingsSection from "@/components/Homepage/CityListing";
import ContactSection from "@/components/Homepage/ContactSection";
import FAQSection from "@/components/Homepage/FAQSection";
import HeroSection from "@/components/Homepage/HeroSection1";
import ServicesSection from "@/components/Homepage/ServicesSection";
import TestimonialsSection from "@/components/Homepage/TestemoniolsSection";
import TrendingWorkSection from "@/components/Homepage/TrendingWork";
import Image from "next/image";

export default function Home() {
  return (
  <>
  <HeroSection/>
  <ServicesSection/>
  <CityListingsSection/>
  <ClientsSection/>
  <ContactSection/>
  <TestimonialsSection/>
  <TrendingWorkSection/>
  <FAQSection/>
  </>
  );
}
