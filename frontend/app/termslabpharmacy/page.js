// pages/terms-and-conditions.js

import React from 'react';

const TermsAndConditions = () => {
  return (
    <div className="bg-white max-w-6xl mx-auto p-6 text-black">
      <header className="text-center mb-10">
        <h1 className="text-4xl font-bold text-primary">Terms and Conditions</h1>
        <p className="mt-2 text-lg text-black">Last updated: July 16, 2025</p>
      </header>

      {/* General User Terms */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">Introduction</h2>
        <p>
          Welcome to Medbridge Afrik! By accessing or using our platform, you agree to these Terms and Conditions. If you disagree with any part, you should refrain from using our services.
        </p>
      </section>


      {/* LABS & PHARMACY SECTION */}
      <section className="mb-12 mt-20">
        <h2 className="text-3xl font-bold text-primary mb-4">Terms and Conditions for Laboratory and Pharmacy Companies – Medbridge Afrik</h2>

        <div className="space-y-8 text-black">
          <div>
            <h3 className="text-2xl font-semibold mb-2">1. Introduction</h3>
            <p>
              These Terms and Conditions govern the registration and use of Medbridge Afrik’s virtual consultation services by laboratory and pharmacy companies. By registering, you agree to adhere to these terms.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-2">2. Eligibility</h3>
            <p>
              To register, your company must be a licensed laboratory or pharmacy in Nigeria. You are responsible for providing proof of licensing and compliance with relevant regulations.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-2">3. Registration Process</h3>
            <ul className="list-disc list-inside">
              <li>Companies must complete the registration form with accurate information.</li>
              <li>Medbridge Afrik reserves the right to approve or deny registration based on provided information and documentation.</li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-2">4. Use of Services</h3>
            <ul className="list-disc list-inside">
              <li>Registered laboratories and pharmacies can access Medbridge Afrik’s virtual consultation services to facilitate patient care.</li>
              <li>Services include receiving referrals, managing prescriptions, and providing test results.</li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-2">5. Compliance with Regulations</h3>
            <ul className="list-disc list-inside">
              <li>Patient confidentiality and data protection laws.</li>
              <li>Regulatory standards for laboratory testing and pharmacy practices.</li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-2">6. Fees and Payments</h3>
            <ul className="list-disc list-inside">
              <li>Fees for services provided through Medbridge Afrik will be outlined during the registration process.</li>
              <li>Payment terms will be specified and must be adhered to by the registered entities.</li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-2">7. Responsibilities</h3>
            <ul className="list-disc list-inside">
              <li>Companies are responsible for the accuracy and quality of services provided to patients.</li>
              <li>All communication and transactions must be carried out in a professional manner.</li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-2">8. Confidentiality and Data Security</h3>
            <ul className="list-disc list-inside">
              <li>All patient data must be handled in accordance with Nigeria’s data protection regulations.</li>
              <li>Confidentiality of patient information must be maintained at all times.</li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-2">9. Termination of Agreement</h3>
            <p>
              Medbridge Afrik reserves the right to terminate access to services if a company fails to comply with these Terms and Conditions or any applicable laws.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-2">10. Limitation of Liability</h3>
            <p>
              Medbridge Afrik is not liable for any direct or indirect damages arising from the use of its services by registered laboratories and pharmacies.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-2">11. Modifications to Terms</h3>
            <p>
              Medbridge Afrik may modify these Terms and Conditions. Registered companies will be notified of significant changes.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-2">12. Governing Law</h3>
            <p>
              These Terms and Conditions shall be governed by the laws of Nigeria.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-2">13. Contact Information</h3>
            <p>
              For inquiries or concerns regarding these Terms and Conditions, please contact us at <a href="mailto:support@medbridgeafrik.com" className="text-blue-600 underline">support@medbridgeafrik.com</a>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsAndConditions;
