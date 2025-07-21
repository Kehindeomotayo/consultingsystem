'use client';

import React from 'react';
import Navbar from '../../components/Common/Navbar';
import Footer from '../../components/Common/Footer';

export default function PatientTermsAndConditions() {
  return (
    <>
      <Navbar/>
      <main className="bg-white min-h-screen text-gray-800 mt-6">
        <div className="max-w-5xl mx-auto px-6 py-12 mt-6">
          <header className="text-center mb-12 mt-6">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mt-12">
              Terms & Conditions – Med Bridge Afrik
            </h1>
          </header>

          <div className="prose max-w-none prose-headings:text-primary prose-li:marker:text-primary">
            <section className="border-b border-gray-200 pb-6 mb-8">
              <h2>1. Eligibility</h2>
              <ul>
                <li>Be at least 18 years old, or have guardian consent if younger.</li>
                <li>Reside in Nigeria or other parts of Africa.</li>
                <li>Provide accurate, complete, and updated registration information.</li>
              </ul>
            </section>

            <section className="border-b border-gray-200 pb-6 mb-8">
              <h2>2. Nature of Services</h2>
              <ul>
                <li>Connects you with licensed Nigerian doctors, often abroad.</li>
                <li>Not a replacement for emergency care.</li>
                <li>Services are non-urgent and provided “as is.”</li>
              </ul>
            </section>

            <section className="border-b border-gray-200 pb-6 mb-8">
              <h2>3. Privacy & Data Protection</h2>
              <ul>
                <li>Handled under Nigeria’s Data Protection Act (NDPA).</li>
                <li>Consent is required for storage and transfer of health data.</li>
                <li>Platform uses encryption, but no system is 100% secure.</li>
              </ul>
            </section>

            <section className="border-b border-gray-200 pb-6 mb-8">
              <h2>4. Prescriptions & Referrals</h2>
              <ul>
                <li>Doctors retain discretion over prescriptions.</li>
                <li>Referrals to partner labs/pharmacies are not guaranteed services.</li>
                <li>We are not a pharmacy or supplier.</li>
              </ul>
            </section>

            <section className="border-b border-gray-200 pb-6 mb-8">
              <h2>5. Payment & Refunds</h2>
              <ul>
                <li>Payment is required before consultations.</li>
                <li>No refunds unless caused by platform error.</li>
                <li>Prices are subject to change with notice.</li>
              </ul>
            </section>

            <section className="border-b border-gray-200 pb-6 mb-8">
              <h2>6. User Responsibilities</h2>
              <ul>
                <li>No impersonation or false data.</li>
                <li>No unauthorized recording or distribution.</li>
                <li>No illegal or abusive platform use.</li>
              </ul>
            </section>

            <section className="border-b border-gray-200 pb-6 mb-8">
              <h2>7. Disclaimers & Limitation of Liability</h2>
              <ul>
                <li>Not liable for doctor decisions or third-party outcomes.</li>
                <li>Not responsible for technical delays or diagnostic errors.</li>
                <li>Use at your own risk.</li>
              </ul>
            </section>

            <section className="border-b border-gray-200 pb-6 mb-8">
              <h2>8. Jurisdiction & Governing Law</h2>
              <p>
                Governed by the laws of Nigeria. Disputes will be resolved in Nigerian courts.
              </p>
            </section>

            <section className="border-b border-gray-200 pb-6 mb-8">
              <h2>9. Contact</h2>
              <p>
                Email:{' '}
                <a
                  className="text-primary underline font-medium"
                  href="mailto:support@medbridgeafrik.com"
                >
                  support@medbridgeafrik.com
                </a>
              </p>
            </section>

            <section className="pb-6 mb-4">
              <h2>10. Acceptance</h2>
              <ul>
                <li>You’ve read and agreed to these terms.</li>
                <li>You consent to digital medical consultation.</li>
                <li>You agree to the responsibilities outlined.</li>
              </ul>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
