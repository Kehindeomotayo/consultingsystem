// app/sla/page.js
export default function SLAAgreementPage() {
    return (
      <main className="p-8 max-w-6xl mx-auto text-gray-800 bg-white shadow-md rounded-md">
        <h1 className="text-3xl font-bold mb-4">SERVICE LEVEL AGREEMENT (SLA)</h1>
        <p className="mb-4">Between<br /> <strong>[Virtual Health Provider Company Name]</strong><br />and<br /><strong>[Doctor/Nurse Name or Medical Practice Name]</strong></p>
        <p className="mb-4">Effective Date: <strong>[Sign-Up Date]</strong><br />Duration: <strong>[Renewable Annually]</strong></p>
  
        <h2 className="text-xl font-semibold mt-6 mb-2">1. Purpose</h2>
        <p className="mb-4">This Service Level Agreement (SLA) defines the obligations, expectations, and legal parameters for doctors and licensed medical practitioners who deliver services through [Virtual Health Provider Company Name] to ensure patient care, confidentiality, and compliance with applicable laws.</p>
  
        <h2 className="text-xl font-semibold mt-6 mb-2">2. Scope of Services</h2>
        <h3 className="font-semibold">2.1 Medical Consultations</h3>
        <ul className="list-disc list-inside mb-4">
          <li>Provide virtual consultations via the platform in accordance with national and international medical standards.</li>
          <li>Maintain professionalism and ethical conduct during all interactions.</li>
        </ul>
  
        <h3 className="font-semibold">2.2 Documentation and Prescriptions</h3>
        <ul className="list-disc list-inside mb-4">
          <li>Document consultations accurately and prescribe medication only after due diligence.</li>
          <li>Upload or generate medical records, prescriptions, or referrals through the designated system.</li>
        </ul>
  
        <h3 className="font-semibold">2.3 Follow-Ups and Referrals</h3>
        <ul className="list-disc list-inside mb-4">
          <li>Provide appropriate follow-up instructions.</li>
          <li>Refer patients for further investigation or specialist care when necessary.</li>
        </ul>
  
        <h2 className="text-xl font-semibold mt-6 mb-2">3. Confidentiality & Data Protection</h2>
        <ul className="list-disc list-inside mb-4">
          <li>Doctors must maintain strict patient confidentiality in accordance with medical ethics and laws such as HIPAA, GDPR, or other relevant data protection regulations.</li>
          <li>No patient data may be downloaded, printed, or stored outside the platform unless explicitly authorized.</li>
          <li>Unauthorized disclosure of patient information is grounds for immediate termination and potential legal action.</li>
          <li>Practitioners must report any data breach or system compromise within 24 hours of discovery.</li>
        </ul>
  
        <h2 className="text-xl font-semibold mt-6 mb-2">4. Legal Compliance & Professional Credentials</h2>
        <ul className="list-disc list-inside mb-4">
          <li>Doctors must hold active, verifiable medical licenses in their practicing jurisdiction.</li>
          <li>Any change in licensing status must be reported within 7 days.</li>
          <li>Practitioners are individually liable for medical decisions and prescriptions they issue via the platform.</li>
        </ul>
  
        <h2 className="text-xl font-semibold mt-6 mb-2">5. Service Performance Standards</h2>
        <table className="w-full mb-4 border border-gray-300">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2 text-left">Service Type</th>
              <th className="border p-2 text-left">SLA Metric</th>
              <th className="border p-2 text-left">Target Performance</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">Consultation Quality</td>
              <td className="border p-2">Patient satisfaction ratings</td>
              <td className="border p-2">90%+ satisfaction monthly</td>
            </tr>
            <tr>
              <td className="border p-2">Response Time</td>
              <td className="border p-2">Time to accept/respond to consultation requests</td>
              <td className="border p-2">95% within 2 hours</td>
            </tr>
            <tr>
              <td className="border p-2">Documentation Accuracy</td>
              <td className="border p-2">Error/omission rate in records or prescriptions</td>
              <td className="border p-2">&lt;1% per month</td>
            </tr>
            <tr>
              <td className="border p-2">Confidentiality</td>
              <td className="border p-2">Data privacy incidents reported</td>
              <td className="border p-2">0 breaches per year</td>
            </tr>
          </tbody>
        </table>
  
        <h2 className="text-xl font-semibold mt-6 mb-2">6. Patient Terms & Legal Assurance</h2>
        <ul className="list-disc list-inside mb-4">
          <li>Patients must agree to the platform’s Terms & Conditions before consultations.</li>
          <li>These Terms will include consent to care, data use, and communication policies.</li>
          <li>Doctors will be notified that patient consent has been secured before they initiate care.</li>
        </ul>
  
        <h2 className="text-xl font-semibold mt-6 mb-2">7. Monitoring and Quality Assurance</h2>
        <ul className="list-disc list-inside mb-4">
          <li>Random audits of consultation notes and platform performance.</li>
          <li>Monthly reports will be shared with doctors for performance and feedback.</li>
          <li>Remediation steps will be proposed in the case of SLA breaches.</li>
        </ul>
  
        <h2 className="text-xl font-semibold mt-6 mb-2">8. Penalties & Disciplinary Action</h2>
        <ul className="list-disc list-inside mb-4">
          <li>Breach of confidentiality or misrepresentation of credentials leads to immediate suspension.</li>
          <li>Continuous failure to meet SLA standards for 3 consecutive months may lead to deactivation.</li>
          <li>Legal recourse will be pursued for gross negligence or willful misconduct.</li>
        </ul>
  
        <h2 className="text-xl font-semibold mt-6 mb-2">9. Termination Clause</h2>
        <ul className="list-disc list-inside mb-4">
          <li>Either party may terminate this agreement with 30 days’ notice.</li>
          <li>Immediate termination is permitted for non-compliance, misconduct, or breach of confidentiality.</li>
        </ul>
  
        <h2 className="text-xl font-semibold mt-6 mb-2">10. Amendments</h2>
        <p className="mb-4">This SLA may be amended only in writing and signed by both parties.</p>
  
        <h2 className="text-xl font-semibold mt-6 mb-2">Authorized Signatures</h2>
        <p className="mb-2">[Name, Title]<br />[Virtual Health Provider Company Name]<br />Date: ___________</p>
        <p className="mb-2 mt-4">[Doctor/Nurse Name, Medical Title]<br />[Medical Practice or Provider Name]<br />Date: ___________</p>
      </main>
    );
  }
  