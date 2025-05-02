"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function RegisterPage() {
  const formRef = useRef(null);
  const [role, setRole] = useState("patient");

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
    </section>
  );
}
