// app/privacy-policy/page.tsx
export default function PrivacyPolicyPage() {
  return (
    <main className="bg-[#fafaf8]">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#8b7355] to-[#6b5545] py-16 md:py-20 px-4">
        <div className="container max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Privacy Policy
          </h1>
          <p className="text-base md:text-lg text-white/90">
            Last updated: January 12, 2026
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12 md:py-16 px-4">
        <div className="container max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm p-6 md:p-10 space-y-6 md:space-y-8">
            
            {/* Introduction */}
            <div>
              <p className="text-gray-700 leading-relaxed">
                At Sattvik Living, we are committed to protecting your privacy. This Privacy Policy 
                explains how we collect, use, disclose, and safeguard your information when you visit 
                our website or use our services.
              </p>
            </div>

            {/* Information We Collect */}
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
                Information We Collect
              </h2>
              <div className="space-y-3 text-gray-700 leading-relaxed">
                <p>We may collect information about you in a variety of ways, including:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>Personal Data:</strong> Name, email address, phone number, and other 
                    contact information you provide when filling out forms on our website.
                  </li>
                  <li>
                    <strong>Business Information:</strong> Company name, business requirements, 
                    and service preferences.
                  </li>
                  <li>
                    <strong>Technical Data:</strong> IP address, browser type, device information, 
                    and website usage data collected through cookies and similar technologies.
                  </li>
                </ul>
              </div>
            </div>

            {/* How We Use Your Information */}
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
                How We Use Your Information
              </h2>
              <div className="space-y-3 text-gray-700 leading-relaxed">
                <p>We use the information we collect to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Process and respond to your inquiries and service requests</li>
                  <li>Provide, operate, and maintain our services</li>
                  <li>Communicate with you about our services, updates, and promotional offers</li>
                  <li>Improve our website and customer experience</li>
                  <li>Analyze usage patterns and optimize our marketing efforts</li>
                  <li>Comply with legal obligations and prevent fraudulent activities</li>
                </ul>
              </div>
            </div>

            {/* Information Sharing */}
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
                Information Sharing and Disclosure
              </h2>
              <div className="space-y-3 text-gray-700 leading-relaxed">
                <p>
                  We do not sell, trade, or rent your personal information to third parties. We may 
                  share your information only in the following circumstances:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>With your consent or at your direction</li>
                  <li>With service providers who assist in our business operations</li>
                  <li>To comply with legal requirements or protect our rights</li>
                  <li>In connection with a business transfer or merger</li>
                </ul>
              </div>
            </div>

            {/* Data Security */}
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
                Data Security
              </h2>
              <p className="text-gray-700 leading-relaxed">
                We implement appropriate technical and organizational measures to protect your 
                personal information against unauthorized access, alteration, disclosure, or destruction. 
                However, no method of transmission over the internet is 100% secure, and we cannot 
                guarantee absolute security.
              </p>
            </div>

            {/* Cookies */}
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
                Cookies and Tracking Technologies
              </h2>
              <p className="text-gray-700 leading-relaxed">
                We use cookies and similar tracking technologies to enhance your browsing experience, 
                analyze site traffic, and understand where our visitors are coming from. You can control 
                cookie settings through your browser preferences.
              </p>
            </div>

            {/* Your Rights */}
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
                Your Rights
              </h2>
              <div className="space-y-3 text-gray-700 leading-relaxed">
                <p>You have the right to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Access and receive a copy of your personal data</li>
                  <li>Request correction of inaccurate or incomplete information</li>
                  <li>Request deletion of your personal data</li>
                  <li>Opt-out of marketing communications</li>
                  <li>Withdraw consent where we rely on it for processing</li>
                </ul>
              </div>
            </div>

            {/* Third-Party Links */}
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
                Third-Party Links
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Our website may contain links to third-party websites. We are not responsible for the 
                privacy practices or content of these external sites. We encourage you to review their 
                privacy policies before providing any personal information.
              </p>
            </div>

            {/* Children's Privacy */}
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
                Children's Privacy
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Our services are not directed to individuals under the age of 18. We do not knowingly 
                collect personal information from children. If you believe we have collected information 
                from a child, please contact us immediately.
              </p>
            </div>

            {/* Changes to Policy */}
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
                Changes to This Privacy Policy
              </h2>
              <p className="text-gray-700 leading-relaxed">
                We may update this Privacy Policy from time to time. We will notify you of any changes 
                by posting the new policy on this page and updating the "Last updated" date. We encourage 
                you to review this policy periodically.
              </p>
            </div>

            {/* Contact */}
            <div className="pt-6 border-t border-gray-200">
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
                Contact Us
              </h2>
              <div className="text-gray-700 leading-relaxed space-y-2">
                <p>
                  If you have any questions or concerns about this Privacy Policy, please contact us:
                </p>
                <p>
                  <strong>Email:</strong> <a href="mailto:info@sattvikliving.com" className="text-[#8b7355] hover:underline">info@sattvikliving.com</a>
                </p>
                <p>
                  <strong>Phone:</strong> <a href="tel:+91XXXXXXXXXX" className="text-[#8b7355] hover:underline">+91 XXXXX XXXXX</a>
                </p>
                <p>
                  <strong>Address:</strong> Your Office Address, New Delhi, India
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
