// pages/terms-and-conditions.js

import React from 'react';

const TermsAndConditions = () => {
  return (
    <div className="bg-white max-w-6xl mx-auto p-6 text-black">
      <header className="text-center mb-10">
        <h1 className="text-4xl font-bold text-primary">Terms and Conditions</h1>
        <p className="mt-2 text-lg text-black">
          Last updated: May 10, 2025
        </p>
      </header>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">Introduction</h2>
        <p>
          Welcome to Accessible Healthcare for Africa! By accessing or using our platform, you agree to these Terms and Conditions. If you disagree with any part, you should refrain from using our services.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">1. Mission and Purpose</h2>
        <p>
          We aim to connect diaspora-based medical professionals with clients across Africa, delivering affordable, real-time healthcare and laboratory services regardless of location or demographic.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">2. User Responsibilities</h2>
        <p>
          Users must provide accurate information during registration and maintain confidentiality of their login credentials. Misuse of the platform or submission of false data will result in suspension.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">3. Professional Onboarding & Verification</h2>
        <div className="space-y-2">
          <p>The onboarding process for doctors includes:</p>
          <ul className="list-disc list-inside text-black">
            <li>Uploading valid CV, degrees, and certifications</li>
            <li>Review and validation by our admin team</li>
            <li>Country-specific compliance checks</li>
            <li>Gaining access to the consultation dashboard after approval</li>
          </ul>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">4. Patient Services</h2>
        <div className="space-y-2">
          <p>Our services for patients include:</p>
          <ul className="list-disc list-inside text-black">
            <li>Text and video consultations with licensed doctors</li>
            <li>Access to lab and test results</li>
            <li>Prescription management and referrals</li>
            <li>Real-time messaging and consultation history</li>
          </ul>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">5. Healthcare Packages</h2>
        <div className="space-y-2">
          <p>We offer the following packages:</p>
          <ul className="list-disc list-inside text-black">
            <li><strong>Basic ($10)</strong> – One consultation, text chat, 7 days access</li>
            <li><strong>Premium ($30)</strong> – Video call, lab integration, 30 days access</li>
            <li><strong>Pro ($50)</strong> – Full access, specialist consults, priority support</li>
          </ul>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">6. Payments and Insurance</h2>
        <p>
          Payments are processed securely. Where applicable, insurance is integrated and accepted for covered services. Receipts and digital invoices are generated automatically.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">7. Consultation & Post-Care</h2>
        <p>
          Patients can consult via chat or video, receive prescriptions, and get automated AI health reminders. History is securely stored and available for future reference.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">8. Doctor Responsibilities</h2>
        <div className="space-y-2">
          <p>Doctors agree to:</p>
          <ul className="list-disc list-inside text-black">
            <li>Submit and maintain valid credentials</li>
            <li>Provide ethical and compliant healthcare services</li>
            <li>Protect patient data and maintain confidentiality</li>
            <li>Manage appointments and availability professionally</li>
          </ul>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">9. Data Privacy & Security</h2>
        <p>
          Your personal and health information is protected using end-to-end encryption and secure storage protocols. Refer to our <a href="/privacy" className="text-blue-600 underline">Privacy Policy</a> for full details.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">10. Limitation of Liability</h2>
        <p>
          While we facilitate consultations, we are not responsible for medical outcomes. Users agree to seek in-person care when advised and assume responsibility for their healthcare decisions.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">11. Modifications</h2>
        <p>
          We reserve the right to update these terms. Changes will be communicated via email or the platform. Continued use indicates acceptance of the revised terms.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-2">12. Contact</h2>
        <p>
          For questions or support, please email us at <a href="mailto:support@healthcareforafrica.com" className="text-blue-600 underline">support@healthcareforafrica.com</a>.
        </p>
      </section>
    </div>
  );
};

export default TermsAndConditions;
