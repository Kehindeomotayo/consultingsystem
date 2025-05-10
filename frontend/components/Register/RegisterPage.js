"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function RegisterPage() {
  const formRef = useRef(null);
  const [role, setRole] = useState("patient");
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    gsap.fromTo(
      formRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
      }
    );
  }, []);

  const roles = {
    patient: "Individual seeking consultations",
    doctor: "Diaspora doctor or nurse",
    lab: "Lab uploading test results",
    pharmacy: "Pharmacy receiving prescriptions",
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 px-6">
      <div
        ref={formRef}
        className="w-full max-w-2xl p-8 rounded-2xl bg-white/60 backdrop-blur-md shadow-2xl border border-blue-100"
      >
        <h2 className="text-3xl font-bold text-blue-900 mb-2 text-center">
          Create Your Account
        </h2>
        <p className="text-blue-800 text-center mb-6">{roles[role]}</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-6">
          {Object.keys(roles).map((r) => (
            <button
              key={r}
              onClick={() => setRole(r)}
              className={`py-2 rounded-lg font-medium transition-all duration-300 ${role === r
                  ? "bg-blue-800 text-white"
                  : "bg-white border border-blue-300 text-blue-800"
                }`}
            >
              {r.charAt(0).toUpperCase() + r.slice(1)}
            </button>
          ))}
        </div>

        <form className="space-y-5 text-black">
          <div>
            <label className="block text-blue-800 mb-1 font-medium">
              Full Name
            </label>
            <input
              type="text"
              className="w-full px-4 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-400 focus:outline-none"
              placeholder="John Doe"
              required
            />
          </div>

          <div>
            <label className="block text-blue-800 mb-1 font-medium">
              Email Address
            </label>
            <input
              type="email"
              className="w-full px-4 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-400 focus:outline-none"
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label className="block text-blue-800 mb-1 font-medium">
              Password
            </label>
            <input
              type="password"
              className="w-full px-4 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-400 focus:outline-none"
              placeholder="••••••••"
              required
            />
          </div>

          {role === "doctor" && (
            <div>
              <label className="block text-blue-800 mb-1 font-medium">
                Medical License Number
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                placeholder="D123456"
              />
            </div>
          )}
          {/* Doctor confidentiality notice */}
          {role === "doctor" && (
            <div className="bg-blue-50 border border-blue-200 p-3 rounded-md text-sm text-blue-900">
              By registering as a medical professional, you acknowledge that you will
              access sensitive patient data and agree to maintain full confidentiality
              in compliance with HIPAA/GDPR regulations and local laws. Any misuse or
              unauthorized access will lead to account suspension and legal action.
            </div>
          )}

          {/* Patient terms & conditions checkbox */}
          {role === "patient" && (
            <div className="flex items-start gap-2 text-sm text-blue-900">
              <input
                type="checkbox"
                id="terms"
                required
                className="mt-1"
              />
              <label htmlFor="terms">
                I agree to the{" "}
                <a href="/terms" className="underline hover:text-blue-700" target="_blank">
                  Terms and Conditions
                </a>
                .
              </label>
            </div>
          )}

          {role === "lab" && (
            <div>
              <label className="block text-blue-800 mb-1 font-medium">
                Laboratory Name
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                placeholder="Example Labs Ltd."
              />
            </div>
          )}

          {role === "pharmacy" && (
            <div>
              <label className="block text-blue-800 mb-1 font-medium">
                Pharmacy Name
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                placeholder="Green Life Pharmacy"
              />
            </div>
          )}

          {(role === "lab" || role === "pharmacy") && (
            <p className="text-xs text-blue-800">
              By registering, you agree to our{" "}
              <button
                type="button"
                onClick={() => setShowModal(true)}
                className="underline hover:text-blue-600"
              >
                Service Level Agreement
              </button>
              .
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-blue-800 hover:bg-blue-900 text-white font-semibold py-2 rounded-lg transition-all duration-300"
          >
            Register
          </button>
        </form>

        <p className="text-sm text-blue-800 mt-4 text-center">
          Already have an account?{" "}
          <a href="/login" className="underline hover:text-blue-600">
            Log in
          </a>
        </p>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
          <div className="bg-white max-w-2xl p-6 rounded-xl shadow-xl overflow-y-auto max-h-[80vh] relative">
            <h3 className="text-xl font-bold text-blue-900 mb-4 text-center">
              Service Level Agreement (SLA)
            </h3>
            <div className="text-sm text-gray-800 space-y-3">
              <p><strong>Between:</strong> [Virtual Health Provider Company Name] and [Third Party Name – Laboratory or Pharmacy]</p>
              <p><strong>Effective Date:</strong> [Sign Up Date]<br /><strong>Duration:</strong> Renewable annually</p>

              <p><strong>1. Purpose:</strong> This SLA outlines the terms under which [Third Party Name] provides services to support digital healthcare delivery.</p>

              <p><strong>2. Scope of Services</strong></p>
              <ul className="list-disc ml-5">
                <li><strong>Lab Services:</strong> Accept and process test orders, handle patient samples, and deliver results within 24–48 hours.</li>
                <li><strong>Pharmacy Services:</strong> Fulfill prescriptions, counsel on medications, and deliver within 4 hours in urban areas.</li>
              </ul>

              <p><strong>3. Service Performance Standards:</strong></p>
              <table className="w-full text-xs border border-gray-300">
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
                    <td className="border px-2 py-1">Time to delivery or pickup</td>
                    <td className="border px-2 py-1">90% within 4 hours</td>
                  </tr>
                  <tr>
                    <td className="border px-2 py-1">Data Accuracy</td>
                    <td className="border px-2 py-1">Error rate in results/prescriptions</td>
                    <td className="border px-2 py-1">&lt;1% per month</td>
                  </tr>
                  <tr>
                    <td className="border px-2 py-1">Availability</td>
                    <td className="border px-2 py-1">System uptime</td>
                    <td className="border px-2 py-1">99.5% monthly</td>
                  </tr>
                </tbody>
              </table>

              <p><strong>4. Responsibilities:</strong></p>
              <p><strong>Provider:</strong> Ensure orders, urgent notifications, and platform reliability.<br />
                <strong>Third Party:</strong> Provide timely services, maintain licenses, notify delays.</p>

              <p><strong>5. Data Privacy & Compliance:</strong> Follow HIPAA/GDPR, encrypt data, report breaches within 24 hours.</p>

              <p><strong>6. Monitoring:</strong> Monthly reviews, shared KPIs, breach follow-ups.</p>

              <p><strong>7. Penalties:</strong> Repeated underperformance may lead to termination.</p>

              <p><strong>8. Termination:</strong> 30-day notice or immediate on breach.</p>

              <p><strong>9. Amendments:</strong> Only via written agreement signed by both parties.</p>

              <p className="mt-4">
                📄 <a
                  href="/docs/sla.pdf"
                  className="text-blue-700 underline hover:text-blue-900"
                  download
                >
                  For full details, download the SLA here
                </a>{" "}
                or request a signed copy via{" "}
                <a href="mailto:admin@healthportal.com" className="underline hover:text-blue-600">
                  admin@healthportal.com
                </a>.
              </p>
            </div>

            <button
              onClick={() => setShowModal(false)}
              className="absolute top-2 right-3 text-gray-600 hover:text-red-500 text-lg"
              aria-label="Close"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
