'use client';

import React from 'react';
import Navbar from '../../components/Common/Navbar';
import Footer from '../../components/Common/Footer';

export default function DoctorTermsAndConditions() {
  const currentDate = new Date().toLocaleDateString();

  return (
    <>
      <Navbar />
      <main className="bg-white min-h-screen text-gray-800">
        <div className="max-w-5xl mx-auto px-6 py-12 mt-6">
          <header className="text-center mb-12 mt-6">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mt-12">
              Med Bridge Afrik – Terms & Conditions for Doctors
            </h1>
          </header>

          <div className="prose max-w-none prose-headings:text-primary prose-li:marker:text-primary">
            <section className="border-b border-gray-200 pb-6 mb-8">
              <h2>1. Eligibility & Registration</h2>
              <ul>
                <li>Licensed by MDCN or equivalent body.</li>
                <li>Valid license in your country of practice.</li>
                <li>Provide authentic documents and references.</li>
                <li>Complete vetting and onboarding.</li>
              </ul>
            </section>

            <section className="border-b border-gray-200 pb-6 mb-8">
              <h2>2. Scope of Engagement</h2>
              <ul>
                <li>Provide non-emergency general consultations.</li>
                <li>Comply with medical and ethical standards.</li>
                <li>Act as an independent provider (not employee).</li>
              </ul>
            </section>

            <section className="border-b border-gray-200 pb-6 mb-8">
              <h2>3. Availability & Scheduling</h2>
              <ul>
                <li>Manage your own availability.</li>
                <li>Notify absences at least 4 hours before scheduled slots.</li>
              </ul>
            </section>

            <section className="border-b border-gray-200 pb-6 mb-8">
              <h2>4. Clinical Responsibility</h2>
              <ul>
                <li>Keep detailed consultation records.</li>
                <li>Maintain confidentiality and follow NDPA.</li>
                <li>Avoid restricted drugs and unverified diagnoses.</li>
                <li>Refer locally when necessary.</li>
              </ul>
            </section>

            <section className="border-b border-gray-200 pb-6 mb-8">
              <h2>5. Data Confidentiality & Compliance</h2>
              <ul>
                <li>Comply with NDPA or local laws (e.g., HIPAA).</li>
                <li>Protect all patient data.</li>
                <li>No unauthorized sharing or downloads.</li>
              </ul>
            </section>

            <section className="border-b border-gray-200 pb-6 mb-8">
              <h2>6. Compensation & Payment</h2>
              <ul>
                <li>Paid per consultation.</li>
                <li>Monthly disbursement minus platform fees.</li>
                <li>You are responsible for your taxes.</li>
              </ul>
            </section>

            <section className="border-b border-gray-200 pb-6 mb-8">
              <h2>7. Prohibited Conduct</h2>
              <ul>
                <li>No misrepresentation or identity fraud.</li>
                <li>No patient solicitation off-platform.</li>
                <li>No recording without consent.</li>
                <li>No abusive, discriminatory behavior.</li>
              </ul>
            </section>

            <section className="border-b border-gray-200 pb-6 mb-8">
              <h2>8. Indemnity & Liability</h2>
              <ul>
                <li>You indemnify us from clinical errors or lawsuits.</li>
                <li>We are not liable for your medical actions or downtime.</li>
                <li>Professional indemnity insurance is advised.</li>
              </ul>
            </section>

            <section className="border-b border-gray-200 pb-6 mb-8">
              <h2>9. Suspension or Termination</h2>
              <ul>
                <li>May occur due to violations, false documents, or patient complaints.</li>
                <li>Subject to compliance reviews.</li>
              </ul>
            </section>

            <section className="pb-6 mb-4">
              <h2>10. Governing Law</h2>
              <p>
                These Terms are governed by Nigerian law. Disputes will be settled in Nigerian courts.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
