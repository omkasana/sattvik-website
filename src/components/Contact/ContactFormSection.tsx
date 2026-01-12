// components/Contact/ContactFormSection.tsx
'use client';

import { useState } from 'react';

const services = [
    'Traditional OOH',
    'Mall Media',
    'Digital OOH Media',
    'Airport Branding',
    'Office Branding',
    'Transit Media',
    'Metro Branding',
    'Bus Shelter',
    'Hoardings',
    'Unipole',
    'Gantry',
    'Billboard',
    'Radio/TVC',
    'Movie Promotion',
    'Not Decided'
];

export default function ContactFormSection() {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        service: '',
        email: '',
        message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission
        console.log('Form submitted:', formData);
    };

    return (
        <section className="py-12 md:py-16 lg:py-24 px-4 bg-[#fafaf8]">
            <div className="container max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12">
                    {/* Google Map */}
                    <div className="order-2 lg:order-1 w-full">
                        <div className="bg-white rounded-lg shadow-lg overflow-hidden h-[300px] md:h-[400px] lg:h-[500px] w-full">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.89793717564!2d77.04417144999999!3d28.527554299999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x52c2b7494e204dce!2sNew%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="w-full h-full"
                            />
                        </div>

                        {/* Contact Info Below Map */}
                        <div className="mt-3 md:mt-4 space-y-2 md:space-y-3">

                            <div className="bg-white px-3 py-2.5 md:px-4 md:py-3 rounded-md shadow-sm">
                                <h3 className="font-semibold text-gray-800 text-xs md:text-sm mb-0.5">
                                    Address
                                </h3>
                                <p className="text-gray-600 text-xs md:text-sm leading-snug">
                                    Your Office Address Here<br />
                                    New Delhi, India
                                </p>
                            </div>

                            <div className="bg-white px-3 py-2.5 md:px-4 md:py-3 rounded-md shadow-sm">
                                <h3 className="font-semibold text-gray-800 text-xs md:text-sm mb-0.5">
                                    Phone
                                </h3>
                                <p className="text-gray-600 text-xs md:text-sm leading-snug">
                                    <a href="tel:+91XXXXXXXXXX" className="hover:text-[#8b7355]">
                                        +91 XXXXX XXXXX
                                    </a>
                                </p>
                            </div>

                            <div className="bg-white px-3 py-2.5 md:px-4 md:py-3 rounded-md shadow-sm">
                                <h3 className="font-semibold text-gray-800 text-xs md:text-sm mb-0.5">
                                    Email
                                </h3>
                                <p className="text-gray-600 text-xs md:text-sm leading-snug">
                                    <a href="mailto:info@sattvikliving.com" className="hover:text-[#8b7355]">
                                        info@sattvikliving.com
                                    </a>
                                </p>
                            </div>

                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="order-1 lg:order-2 w-full">
                        <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg">
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 md:mb-6">
                                Get In Touch
                            </h2>

                            <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
                                {/* Name - Required */}
                                <div>
                                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                                        Name <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full px-3 md:px-4 py-2 md:py-3 text-sm md:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8b7355] focus:border-transparent"
                                        placeholder="Your full name"
                                    />
                                </div>

                                {/* Phone Number - Required */}
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                                        Phone Number <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full px-3 md:px-4 py-2 md:py-3 text-sm md:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8b7355] focus:border-transparent"
                                        placeholder="+91 XXXXX XXXXX"
                                    />
                                </div>

                                {/* Service Selection - Required */}
                                <div>
                                    <label htmlFor="service" className="block text-sm font-semibold text-gray-700 mb-2">
                                        Service Required <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        id="service"
                                        name="service"
                                        required
                                        value={formData.service}
                                        onChange={handleChange}
                                        className="w-full px-3 md:px-4 py-2 md:py-3 text-sm md:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8b7355] focus:border-transparent bg-white appearance-none cursor-pointer"
                                        style={{
                                            backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                                            backgroundPosition: 'right 0.5rem center',
                                            backgroundRepeat: 'no-repeat',
                                            backgroundSize: '1.5em 1.5em',
                                            paddingRight: '2.5rem'
                                        }}
                                    >
                                        <option value="">Select a service</option>
                                        {services.map((service, index) => (
                                            <option key={index} value={service}>
                                                {service}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Email - Optional */}
                                <div>
                                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                                        Email <span className="text-gray-400 text-xs">(Optional)</span>
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-3 md:px-4 py-2 md:py-3 text-sm md:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8b7355] focus:border-transparent"
                                        placeholder="your.email@example.com"
                                    />
                                </div>

                                {/* Message - Optional */}
                                <div>
                                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                                        Message <span className="text-gray-400 text-xs">(Optional)</span>
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={4}
                                        value={formData.message}
                                        onChange={handleChange}
                                        className="w-full px-3 md:px-4 py-2 md:py-3 text-sm md:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8b7355] focus:border-transparent resize-none"
                                        placeholder="Tell us about your requirements..."
                                    />
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    className="w-full bg-[#8b7355] text-white py-3 md:py-4 rounded-lg font-bold text-base md:text-lg hover:bg-[#6b5545] transition-colors active:scale-95"
                                >
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
