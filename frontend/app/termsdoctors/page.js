import React from 'react';

const DoctorTermsAndConditions = () => {
  const currentDate = new Date().toLocaleDateString();
  return (
    <div className="bg-white max-w-6xl mx-auto p-6 text-black">
      <header className="text-center mb-10">
        <h1 className="text-4xl font-bold text-primary">Med Bridge Afrik – Terms & Conditions for Doctors</h1>
        <p className="mt-2 text-lg text-black">Effective Date: {currentDate}</p>
      </header>

      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold mb-2">1. Eligibility & Registration</h2>
          <ul className="list-disc list-inside">
            <li>Licensed by MDCN or equivalent body.</li>
            <li>Valid license in your country of practice.</li>
            <li>Provide authentic documents and references.</li>
            <li>Complete vetting and onboarding.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">2. Scope of Engagement</h2>
          <ul className="list-disc list-inside">
            <li>Provide non-emergency general consultations.</li>
            <li>Comply with medical and ethical standards.</li>
            <li>Act as an independent provider (not employee).</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">3. Availability & Scheduling</h2>
          <ul className="list-disc list-inside">
            <li>Manage your own availability.</li>
            <li>Notify absences at least 4 hours before scheduled slots.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">4. Clinical Responsibility</h2>
          <ul className="list-disc list-inside">
            <li>Keep detailed consultation records.</li>
            <li>Maintain confidentiality and follow NDPA.</li>
            <li>Avoid restricted drugs and unverified diagnoses.</li>
            <li>Refer locally when necessary.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">5. Data Confidentiality & Compliance</h2>
          <ul className="list-disc list-inside">
            <li>Comply with NDPA or local laws (e.g., HIPAA).</li>
            <li>Protect all patient data.</li>
            <li>No unauthorized sharing or downloads.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">6. Compensation & Payment</h2>
          <ul className="list-disc list-inside">
            <li>Paid per consultation.</li>
            <li>Monthly disbursement minus platform fees.</li>
            <li>You are responsible for your taxes.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">7. Prohibited Conduct</h2>
          <ul className="list-disc list-inside">
            <li>No misrepresentation or identity fraud.</li>
            <li>No patient solicitation off-platform.</li>
            <li>No recording without consent.</li>
            <li>No abusive, discriminatory behavior.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">8. Indemnity & Liability</h2>
          <ul className="list-disc list-inside">
            <li>You indemnify us from clinical errors or lawsuits.</li>
            <li>We are not liable for your medical actions or downtime.</li>
            <li>Professional indemnity insurance is advised.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">9. Suspension or Termination</h2>
          <ul className="list-disc list-inside">
            <li>May occur due to violations, false documents, or patient complaints.</li>
            <li>Subject to compliance reviews.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">10. Governing Law</h2>
          <p>These Terms are governed by Nigerian law. Disputes will be settled in Nigerian courts.</p>
        </div>
      </section>
    </div>
  );
};

export default DoctorTermsAndConditions;
