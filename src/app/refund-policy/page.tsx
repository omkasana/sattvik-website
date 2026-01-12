// app/refund-policy/page.tsx
export default function RefundPolicyPage() {
  return (
    <main className="bg-[#fafaf8]">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#8b7355] to-[#6b5545] py-16 md:py-20 px-4">
        <div className="container max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Refund Policy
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
                At Sattvik Living, we strive to provide exceptional outdoor advertising services. 
                This Refund Policy outlines the terms and conditions for refunds and cancellations 
                of our services.
              </p>
            </div>

            {/* Booking and Payment */}
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
                Booking and Payment Terms
              </h2>
              <div className="space-y-3 text-gray-700 leading-relaxed">
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    All advertising campaign bookings require advance payment or a deposit as agreed 
                    in the service contract.
                  </li>
                  <li>
                    Payment confirms your booking and secures the advertising space/media for the 
                    specified period.
                  </li>
                  <li>
                    Final payment must be completed before the campaign launch date unless otherwise 
                    agreed in writing.
                  </li>
                </ul>
              </div>
            </div>

            {/* Cancellation Policy */}
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
                Cancellation Policy
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">
                    Cancellation Before Campaign Start:
                  </h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>
                      <strong>30+ days before:</strong> Full refund minus 10% administrative fee
                    </li>
                    <li>
                      <strong>15-29 days before:</strong> 50% refund of the total amount paid
                    </li>
                    <li>
                      <strong>7-14 days before:</strong> 25% refund of the total amount paid
                    </li>
                    <li>
                      <strong>Less than 7 days:</strong> No refund available
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">
                    Cancellation After Campaign Start:
                  </h3>
                  <p>
                    Once the advertising campaign has commenced, no refunds will be provided for 
                    unused days or early termination, except in cases covered under our Service 
                    Guarantee (see below).
                  </p>
                </div>
              </div>
            </div>

            {/* Refund Eligibility */}
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
                Refund Eligibility
              </h2>
              <div className="space-y-3 text-gray-700 leading-relaxed">
                <p>Refunds may be issued in the following circumstances:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>Service Failure:</strong> If we are unable to provide the agreed-upon 
                    advertising space or media due to reasons within our control
                  </li>
                  <li>
                    <strong>Force Majeure:</strong> In cases of natural disasters, government 
                    restrictions, or unforeseen circumstances preventing service delivery, refunds 
                    will be provided on a pro-rata basis for the affected period
                  </li>
                  <li>
                    <strong>Duplicate Payment:</strong> If you have been charged twice for the 
                    same service due to a technical error
                  </li>
                  <li>
                    <strong>Incorrect Billing:</strong> If you were charged an incorrect amount
                  </li>
                </ul>
              </div>
            </div>

            {/* Non-Refundable Items */}
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
                Non-Refundable Items
              </h2>
              <div className="space-y-3 text-gray-700 leading-relaxed">
                <p>The following are non-refundable:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Design and creative development fees once work has commenced</li>
                  <li>Printing and production costs for completed materials</li>
                  <li>Installation and mounting charges for completed work</li>
                  <li>Third-party vendor costs already incurred</li>
                  <li>Administrative and processing fees</li>
                </ul>
              </div>
            </div>

            {/* Refund Process */}
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
                Refund Process
              </h2>
              <div className="space-y-3 text-gray-700 leading-relaxed">
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    To request a refund, contact us at{' '}
                    <a href="mailto:info@sattvikliving.com" className="text-[#8b7355] hover:underline">
                      info@sattvikliving.com
                    </a>{' '}
                    with your booking details and reason for cancellation
                  </li>
                  <li>
                    Refund requests will be reviewed within 5-7 business days
                  </li>
                  <li>
                    Approved refunds will be processed within 10-15 business days
                  </li>
                  <li>
                    Refunds will be issued to the original payment method used for the transaction
                  </li>
                  <li>
                    You will receive a confirmation email once the refund has been processed
                  </li>
                </ul>
              </div>
            </div>

            {/* Modifications */}
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
                Campaign Modifications
              </h2>
              <p className="text-gray-700 leading-relaxed">
                If you wish to modify your campaign (change dates, locations, or media types) instead 
                of canceling, please contact us as soon as possible. We will work with you to accommodate 
                changes subject to availability and may apply modification fees depending on the nature 
                and timing of the changes.
              </p>
            </div>

            {/* Service Guarantee */}
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
                Service Guarantee
              </h2>
              <p className="text-gray-700 leading-relaxed">
                We guarantee that all advertising placements will be executed as per the agreed contract. 
                If we fail to deliver the service as specified due to our error or negligence, you may be 
                eligible for a partial or full refund, or we will provide alternative advertising space 
                of equal or greater value at no additional cost.
              </p>
            </div>

            {/* Disputes */}
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
                Dispute Resolution
              </h2>
              <p className="text-gray-700 leading-relaxed">
                In case of any dispute regarding refunds, we encourage you to contact us directly to 
                resolve the matter amicably. We are committed to finding fair and reasonable solutions 
                for all parties involved.
              </p>
            </div>

            {/* Changes to Policy */}
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
                Changes to This Refund Policy
              </h2>
              <p className="text-gray-700 leading-relaxed">
                We reserve the right to modify this Refund Policy at any time. Changes will be effective 
                immediately upon posting on our website. Your continued use of our services after changes 
                constitutes acceptance of the updated policy.
              </p>
            </div>

            {/* Contact */}
            <div className="pt-6 border-t border-gray-200">
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
                Contact Us
              </h2>
              <div className="text-gray-700 leading-relaxed space-y-2">
                <p>
                  For refund requests or questions about this policy, please contact us:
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
