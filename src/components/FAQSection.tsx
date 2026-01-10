'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQ {
  id: number;
  question: string;
  answer: string;
}

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQ[] = [
    {
      id: 1,
      question: 'What is Gohoardings?',
      answer:
        'Gohoardings is India\'s largest outdoor advertising agency that helps businesses reach their target audience through innovative and creative OOH advertising solutions. We provide comprehensive advertising services including billboards, transit media, digital displays, and more across major cities in India.',
    },
    {
      id: 2,
      question: 'How do Advertisers benefit from Gohoardings?',
      answer:
        'Advertisers benefit from our extensive network of premium advertising locations, transparent pricing, real-time campaign tracking, and dedicated support. We offer end-to-end solutions from planning to execution, ensuring maximum ROI for your advertising budget. Our data-driven approach helps target the right audience at the right locations.',
    },
    {
      id: 3,
      question: "I'm a buyer. How do I buy an advertising placement?",
      answer:
        'Buying an advertising placement is simple. First, search for your desired location using our platform. Browse available media options, check availability, and view pricing. Select your preferred slots, customize your campaign details, and complete the booking online. Our team will guide you through the entire process and handle all logistics.',
    },
    {
      id: 4,
      question: 'Best Advertising Agency in India',
      answer:
        'Gohoardings stands out as one of the best advertising agencies in India due to our extensive network spanning major cities, competitive pricing, innovative solutions, and proven track record. We have successfully executed thousands of campaigns for clients across various industries, delivering measurable results and exceptional service quality.',
    },
    {
      id: 5,
      question: 'Outdoor Advertising Agency',
      answer:
        'As a leading outdoor advertising agency, we specialize in all forms of OOH media including hoardings, billboards, bus shelters, metro station advertising, airport branding, transit media, and digital displays. Our creative team designs impactful campaigns while our operations team ensures flawless execution across all locations.',
    },
    {
      id: 6,
      question: 'Hoarding Advertising Company in India',
      answer:
        'We are a premier hoarding advertising company offering strategic placement of hoardings in high-traffic locations across India. Our portfolio includes prime spots on highways, busy intersections, commercial areas, and residential zones. We handle everything from site selection to creative design and installation.',
    },
    {
      id: 7,
      question: 'What is Digital OOH Advertising',
      answer:
        'Digital OOH (Out-of-Home) advertising uses digital displays and LED screens to showcase dynamic content in public spaces. Unlike traditional static hoardings, digital OOH allows for real-time content updates, multiple advertisers sharing the same screen, animated content, and targeted messaging based on time of day or audience demographics.',
    },
    {
      id: 8,
      question: 'Airport Advertising Agency in India',
      answer:
        'Our airport advertising services cover major airports across India including Delhi, Mumbai, Bangalore, Chennai, and Hyderabad. We offer various formats including backlit panels, digital screens, baggage carousel branding, pillar wraps, and more. Airport advertising provides access to a premium, captive audience with high engagement potential.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-base sm:text-lg text-gray-600">
            Find answers to common questions about our services
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={faq.id}
              className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              {/* Question Button */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-5 sm:p-6 text-left focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-inset"
                aria-expanded={openIndex === index}
              >
                <span className="text-base sm:text-lg font-semibold text-gray-900 pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 sm:w-6 sm:h-6 text-gray-600 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Answer Content */}
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0">
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
