// app/privacy/page.js
'use client';

import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="max-w-6xl mx-auto p-6 text-black bg-white shadow-md rounded-md">
      <header className="text-center mb-10">
        <h1 className="text-4xl font-bold text-primary">Privacy Policy</h1>
        <p className="mt-2 text-lg text-gray-600">
          Last updated: May 10, 2025
        </p>
      </header>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">1. Introduction</h2>
        <p>
          Accessible Healthcare for Africa (&ldquo;we&rdquo;, &ldquo;our&rdquo;,
          &ldquo;us&rdquo;) is committed to protecting your privacy. This
          Privacy Policy outlines how we collect, use, and protect your
          personal information when you use our services.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">2. Information We Collect</h2>
        <div className="space-y-2">
          <p>We collect the following types of information:</p>
          <ul className="list-disc list-inside text-gray-700">
            <li>
              <strong>Personal Info:</strong> Name, email, phone number, date of
              birth
            </li>
            <li>
              <strong>Medical Info:</strong> Medical history, test results,
              prescriptions
            </li>
            <li>
              <strong>Professional Info:</strong> Doctor credentials, licenses,
              certifications
            </li>
            <li>
              <strong>Usage Data:</strong> IP address, browser type, pages
              visited
            </li>
            <li>
              <strong>Communication:</strong> Messages, consultation notes,
              support queries
            </li>
          </ul>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">3. How We Use Your Information</h2>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>To facilitate secure consultations between doctors and patients</li>
          <li>To store and retrieve medical data for patient care continuity</li>
          <li>To match patients with verified doctors based on needs</li>
          <li>To process payments and generate invoices</li>
          <li>To improve platform functionality and user experience</li>
          <li>To comply with legal and regulatory obligations</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">4. Data Sharing &amp; Disclosure</h2>
        <p>We do not sell your personal data. We may share data only with:</p>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>Verified doctors for consultation purposes</li>
          <li>Laboratories and pharmacies involved in your care</li>
          <li>Payment gateways and insurance processors</li>
          <li>Authorized legal authorities when required by law</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">5. Data Security</h2>
        <p>
          We use encryption, firewalls, and role-based access control to protect
          your data. Patient and doctor information is stored securely and
          monitored continuously.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">6. Your Rights</h2>
        <p>You have the right to:</p>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>Access the personal data we hold about you</li>
          <li>Request corrections or deletion of your data</li>
          <li>Withdraw consent at any time</li>
          <li>Export your health records (where applicable)</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">7. Cookies &amp; Tracking</h2>
        <p>
          We use cookies to enhance user experience and gather analytics. You may
          disable cookies in your browser settings, but this may impact
          functionality.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">8. Children&rsquo;s Privacy</h2>
        <p>
          Our platform is not intended for individuals under 18 without parental
          consent. We do not knowingly collect data from minors without
          verified authorization.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">9. Data Retention</h2>
        <p>
          We retain your data for as long as your account is active or as
          required by applicable health laws. You may request deletion at any
          time.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">10. International Users</h2>
        <p>
          Data may be transferred and stored outside your country of residence.
          We ensure all transfers comply with data protection laws and
          encryption standards.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-2">11. Contact Us</h2>
        <p>
          For any concerns or questions about your privacy, please contact us
          at:{' '}
          <a
            href="mailto:privacy@healthcareforafrica.com"
            className="text-blue-600 underline"
          >
            privacy@healthcareforafrica.com
          </a>
        </p>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
