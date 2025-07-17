import React from 'react';

const PatientTermsAndConditions = () => {
  return (
    <div className="bg-white max-w-6xl mx-auto p-6 text-black">
      <header className="text-center mb-10">
        <h1 className="text-4xl font-bold text-primary">Terms & Conditions – Med Bridge Afrik</h1>
        <p className="mt-2 text-lg text-black">Effective Date: [Insert Date]</p>
      </header>

      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold mb-2">1. Eligibility</h2>
          <ul className="list-disc list-inside">
            <li>Be at least 18 years old, or have guardian consent if younger.</li>
            <li>Reside in Nigeria or other parts of Africa.</li>
            <li>Provide accurate, complete, and updated registration information.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">2. Nature of Services</h2>
          <ul className="list-disc list-inside">
            <li>Connects you with licensed Nigerian doctors, often abroad.</li>
            <li>Not a replacement for emergency care.</li>
            <li>Services are non-urgent and provided “as is.”</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">3. Privacy & Data Protection</h2>
          <ul className="list-disc list-inside">
            <li>Handled under Nigeria’s Data Protection Act (NDPA).</li>
            <li>Consent is required for storage and transfer of health data.</li>
            <li>Platform uses encryption, but no system is 100% secure.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">4. Prescriptions & Referrals</h2>
          <ul className="list-disc list-inside">
            <li>Doctors retain discretion over prescriptions.</li>
            <li>Referrals to partner labs/pharmacies are not guaranteed services.</li>
            <li>We are not a pharmacy or supplier.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">5. Payment & Refunds</h2>
          <ul className="list-disc list-inside">
            <li>Payment is required before consultations.</li>
            <li>No refunds unless caused by platform error.</li>
            <li>Prices are subject to change with notice.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">6. User Responsibilities</h2>
          <ul className="list-disc list-inside">
            <li>No impersonation or false data.</li>
            <li>No unauthorized recording or distribution.</li>
            <li>No illegal or abusive platform use.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">7. Disclaimers & Limitation of Liability</h2>
          <ul className="list-disc list-inside">
            <li>Not liable for doctor decisions or third-party outcomes.</li>
            <li>Not responsible for technical delays or diagnostic errors.</li>
            <li>Use at your own risk.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">8. Jurisdiction & Governing Law</h2>
          <p>Governed by the laws of Nigeria. Disputes handled by Nigerian courts.</p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">9. Contact</h2>
          <p>Email: <a className="text-blue-600 underline" href="mailto:support@medbridgeafrik.com">support@medbridgeafrik.com</a></p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">10. Acceptance</h2>
          <ul className="list-disc list-inside">
            <li>You’ve read and agreed to these terms.</li>
            <li>You consent to digital medical consultation.</li>
            <li>You agree to the responsibilities outlined.</li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default PatientTermsAndConditions;
