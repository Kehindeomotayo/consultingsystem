// app/sla/page.js
export default function SLA() {
    return (
      <main className="max-w-6xl mx-auto p-6 text-gray-800 bg-white shadow-md rounded-lg mt-10">
        <h1 className="text-3xl font-bold text-center mb-4">SERVICE LEVEL AGREEMENT (SLA)</h1>
        <p className="text-center mb-6">Between<br />
          <strong>[Virtual Health Provider Company Name]</strong><br />
          and<br />
          <strong>[Third Party Name – Laboratory or Pharmacy]</strong>
        </p>
  
        <p><strong>Effective Date:</strong> [Sign Up Date]</p>
        <p><strong>Duration:</strong> [renewable annually]</p>
  
        <h2 className="text-2xl font-semibold mt-6 mb-2">1. Purpose</h2>
        <p>
          This Service Level Agreement outlines the terms and conditions under which
          [Third Party Name] will provide services to support the operations of
          [Virtual Health Provider Company Name] in delivering digital health services.
        </p>
  
        <h2 className="text-2xl font-semibold mt-6 mb-2">2. Scope of Services</h2>
        <h3 className="text-xl font-semibold mt-4">2.1 Laboratory Services:</h3>
        <ul className="list-disc ml-6">
          <li>Accept and process test orders from the digital platform.</li>
          <li>Collect and/or process patient samples in accordance with regulatory and medical standards.</li>
          <li>Deliver test results electronically within the agreed timeframe (e.g., 24-48 hours for routine tests).</li>
        </ul>
  
        <h3 className="text-xl font-semibold mt-4">2.2 Pharmacy Services:</h3>
        <ul className="list-disc ml-6">
          <li>Fill prescriptions received through the virtual platform.</li>
          <li>Provide medication counseling when applicable.</li>
          <li>Ensure delivery or pickup within specified timelines (e.g., within 4 hours in urban areas).</li>
        </ul>
  
        <h2 className="text-2xl font-semibold mt-6 mb-2">3. Service Performance Standards</h2>
        <table className="w-full border mt-2 text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-2 py-1">Service Type</th>
              <th className="border px-2 py-1">SLA Metric</th>
              <th className="border px-2 py-1">Target Performance</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border px-2 py-1">Lab Test Turnaround</td>
              <td className="border px-2 py-1">Time from sample receipt to result delivery</td>
              <td className="border px-2 py-1">95% within 48 hours</td>
            </tr>
            <tr>
              <td className="border px-2 py-1">Prescription Fulfillment</td>
              <td className="border px-2 py-1">Time from receipt to delivery or pickup ready</td>
              <td className="border px-2 py-1">90% within 4 hours</td>
            </tr>
            <tr>
              <td className="border px-2 py-1">Data Accuracy</td>
              <td className="border px-2 py-1">Error rate in test results or prescriptions</td>
              <td className="border px-2 py-1">&lt;1% per month</td>
            </tr>
            <tr>
              <td className="border px-2 py-1">Availability</td>
              <td className="border px-2 py-1">System connectivity & communication uptime</td>
              <td className="border px-2 py-1">99.5% monthly</td>
            </tr>
          </tbody>
        </table>
  
        <h2 className="text-2xl font-semibold mt-6 mb-2">4. Roles and Responsibilities</h2>
        <p><strong>Virtual Health Provider:</strong></p>
        <ul className="list-disc ml-6">
          <li>Provide clear and complete electronic orders.</li>
          <li>Notify the third party of urgent or special cases.</li>
          <li>Maintain a platform for reliable communication and data exchange.</li>
        </ul>
  
        <p className="mt-2"><strong>Third Party:</strong></p>
        <ul className="list-disc ml-6">
          <li>Provide timely and accurate services as per standards.</li>
          <li>Maintain appropriate licenses and certifications.</li>
          <li>Notify of any delays, errors, or incidents.</li>
        </ul>
  
        <h2 className="text-2xl font-semibold mt-6 mb-2">5. Data Privacy & Compliance</h2>
        <ul className="list-disc ml-6">
          <li>Both parties must comply with applicable health data regulations (e.g., HIPAA, GDPR).</li>
          <li>All patient data must be encrypted during transmission and storage.</li>
          <li>Breaches must be reported within 24 hours of detection.</li>
        </ul>
  
        <h2 className="text-2xl font-semibold mt-6 mb-2">6. Monitoring and Reporting</h2>
        <ul className="list-disc ml-6">
          <li>Monthly performance reports will be shared and reviewed.</li>
          <li>KPIs will be monitored jointly with corrective actions identified for SLA breaches.</li>
        </ul>
  
        <h2 className="text-2xl font-semibold mt-6 mb-2">7. Penalties for Non-Compliance</h2>
        <p>
          Failure to meet SLA targets may result in financial penalties or service reviews.
          Three consecutive months of underperformance may lead to contract termination.
        </p>
  
        <h2 className="text-2xl font-semibold mt-6 mb-2">8. Termination Clause</h2>
        <p>
          Either party may terminate the agreement with 30 days’ notice for convenience or immediately for breach.
        </p>
  
        <h2 className="text-2xl font-semibold mt-6 mb-2">9. Amendments</h2>
        <p>
          This SLA may be amended only in writing and signed by authorized representatives of both parties.
        </p>
  
        <h2 className="text-2xl font-semibold mt-6 mb-2">Authorized Signatures</h2>
        <div className="mt-4">
          <p>[Name, Title]<br />
            [Virtual Health Provider Company Name]<br />
            Date: _____</p>
          <p className="mt-6">[Name, Title]<br />
            [Third Party Provider – Lab/Pharmacy]<br />
            Date: _____</p>
        </div>
      </main>
    );
  }
  