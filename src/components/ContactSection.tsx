'use client';

import { useState, FormEvent, ChangeEvent } from 'react';

interface FormData {
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
}

const ContactSection = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    serviceType: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const serviceTypes = [
    'OOH Advertising',
    'OOH Innovation',
    'LED Video Wall Screen',
    'Inshop Branding',
    'Transit Media',
    'Creative Designing',
    'Social Media Marketing',
    'Digital Marketing',
    'Video Production & Photography',
    'Public Relation',
    'Events',
    'Radio/TVC',
    'Movie Promotion',
    'Other',
  ];

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^[0-9]{10,15}$/;
    return phoneRegex.test(phone.replace(/\s+/g, ''));
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number (10-15 digits)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitSuccess(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          serviceType: '',
          message: '',
        });
        
        setTimeout(() => setSubmitSuccess(false), 5000);
      }
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-12 lg:py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">
            {/* Left Side - Dark Information Panel - Hidden on Mobile */}
            <div className="hidden lg:block lg:col-span-2 bg-gray-900 text-white p-6 xl:p-8">
              <div>
                <h2 className="text-xl xl:text-2xl font-bold leading-tight mb-1">
                  What can We
                </h2>
                <h2 className="text-xl xl:text-2xl font-bold leading-tight mb-3 pb-2 border-b-4 border-white inline-block">
                  help you with?
                </h2>

                <div className="space-y-5 mt-8">
                  {/* Have a requirement */}
                  <div>
                    <h3 className="text-base font-bold mb-1.5">
                      Have a requirement ?
                    </h3>
                    <p className="text-gray-300 leading-snug text-xs">
                      Tell us your requirements and we will reach you with the
                      brainstormed, creative and most effective solutions
                      instantly.
                    </p>
                  </div>

                  {/* Have a query */}
                  <div>
                    <h3 className="text-base font-bold mb-1.5">Have a query ?</h3>
                    <p className="text-gray-300 leading-snug text-xs">
                      Feel free to write to us. Our reps are right there to
                      answer them all.
                    </p>
                  </div>

                  {/* Have a suggestion */}
                  <div>
                    <h3 className="text-base font-bold mb-1.5">
                      Have a suggestion?
                    </h3>
                    <p className="text-gray-300 leading-snug text-xs">
                      Your feedback and suggestions are always welcome. We are
                      constantly striving to be better than what we were
                      yesterday.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Form */}
            <div className="lg:col-span-3 bg-gray-50 p-6 sm:p-8 lg:p-10">
              <div className="max-w-xl mx-auto">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-1">
                  Talk to us!
                </h2>
                <p className="text-xs text-gray-600 mb-6">*Please fill all the details.</p>

                {submitSuccess && (
                  <div className="mb-4 p-3 bg-green-50 border-l-4 border-green-500 text-green-800 text-xs">
                    Thank you! Your message has been sent successfully.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name Field */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs text-gray-600 mb-1"
                    >
                      Name*
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Full Name"
                      className={`w-full bg-transparent border-0 border-b-2 ${
                        errors.name ? 'border-red-500' : 'border-gray-300'
                      } px-0 py-1.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900 transition-colors`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                    )}
                  </div>

                  {/* Email and Phone Fields - Two Columns */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs text-gray-600 mb-1"
                      >
                        Email*
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Your Mail ID"
                        className={`w-full bg-transparent border-0 border-b-2 ${
                          errors.email ? 'border-red-500' : 'border-gray-300'
                        } px-0 py-1.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900 transition-colors`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs text-gray-600 mb-1"
                      >
                        phone*
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="012 3456 789"
                        className={`w-full bg-transparent border-0 border-b-2 ${
                          errors.phone ? 'border-red-500' : 'border-gray-300'
                        } px-0 py-1.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900 transition-colors`}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  {/* Service Type Dropdown */}
                  <div>
                    <label
                      htmlFor="serviceType"
                      className="block text-xs text-gray-600 mb-1"
                    >
                      Service Type
                    </label>
                    <select
                      id="serviceType"
                      name="serviceType"
                      value={formData.serviceType}
                      onChange={handleChange}
                      className="w-full bg-transparent border-0 border-b-2 border-gray-300 px-0 py-1.5 text-sm text-gray-900 focus:outline-none focus:border-gray-900 transition-colors"
                    >
                      <option value="">Select a service</option>
                      {serviceTypes.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message Field */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs text-gray-600 mb-1"
                    >
                      Message*
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your message.."
                      rows={3}
                      className="w-full bg-transparent border-0 border-b-2 border-gray-300 px-0 py-1.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900 transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-gray-900 hover:bg-gray-800 text-white font-bold text-sm px-7 py-2.5 rounded-md shadow-lg transition-all duration-200 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
