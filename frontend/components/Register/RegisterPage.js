"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function RegisterPage() {
  const formRef = useRef(null);
  const [role, setRole] = useState("patient");
  const [showModal, setShowModal] = useState(false);
  const [slaAgreed, setSlaAgreed] = useState(false);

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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!slaAgreed) {
      alert("You must agree to the SLA before registering.");
      return;
    }
    // Proceed with registration logic
    alert("Registration submitted successfully!");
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
              className={`py-2 rounded-lg font-medium transition-all duration-300 ${
                role === r
                  ? "bg-blue-800 text-white"
                  : "bg-white border border-blue-300 text-blue-800"
              }`}
            >
              {r.charAt(0).toUpperCase() + r.slice(1)}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 text-black">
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

          <div className="flex items-start space-x-2">
            <input
              type="checkbox"
              id="slaAgree"
              className="mt-1"
              checked={slaAgreed}
              onChange={(e) => setSlaAgreed(e.target.checked)}
              required
            />
            <label htmlFor="slaAgree" className="text-sm text-blue-800">
              I agree to the{" "}
              <button
                type="button"
                onClick={() => setShowModal(true)}
                className="underline text-blue-600 hover:text-blue-900"
              >
                SLA Terms & Conditions
              </button>
            </label>
          </div>

          <button
            type="submit"
            disabled={!slaAgreed}
            className={`w-full font-semibold py-2 rounded-lg transition-all duration-300 ${
              slaAgreed
                ? "bg-blue-800 hover:bg-blue-900 text-white"
                : "bg-gray-300 text-gray-600 cursor-not-allowed"
            }`}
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

      {/* SLA Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white w-full max-w-2xl p-6 rounded-lg shadow-lg relative max-h-[80vh] overflow-y-auto">
            <h3 className="text-xl font-semibold text-blue-900 mb-4">
              Service Level Agreement (SLA)
            </h3>
            <div className="text-sm text-gray-700 space-y-4">
              {/* Replace with actual SLA content or dynamically inject from Word */}
              <p>
                By registering on this platform, you agree to comply with the
                terms set forth in this SLA including responsibilities as a
                doctor, patient, lab or pharmacy. The SLA outlines acceptable
                use, confidentiality, response timelines, data handling, and
                professional obligations.
              </p>
              <p>
                Breach of this agreement may lead to suspension or termination
                of your access depending on severity.
              </p>
              <p>
                For full details, please download or request a signed copy from
                admin@healthportal.com.
              </p>
            </div>
            <button
              onClick={() => setShowModal(false)}
              className="mt-6 bg-blue-800 text-white px-4 py-2 rounded hover:bg-blue-900"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
