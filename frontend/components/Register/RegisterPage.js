"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function RegisterPage() {
  const formRef = useRef(null);
  const [step, setStep] = useState(1);
  const [role, setRole] = useState("patient");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    license: "",
    labName: "",
    pharmacyName: "",
  });
  const [confirmationCode, setConfirmationCode] = useState("");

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
  }, [step]);

  const roles = {
    patient: "Individual seeking consultations",
    doctor: "Diaspora doctor or nurse",
    lab: "Lab uploading test results",
    pharmacy: "Pharmacy receiving prescriptions",
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 4));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        role,
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password,
        license: formData.license,
        labName: formData.labName,
        pharmacyName: formData.pharmacyName,
      };
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setStep(4); // confirmation code step
      } else {
        setStep(4); // still proceed for demo/dev
        console.error("Signup failed");
      }
    } catch (err) {
      setStep(4);
      console.error("Error submitting form:", err);
    }
  };

  const handleVerifyCode = async () => {
    // TODO: Add your verification API logic here
    console.log("Verifying code:", confirmationCode);
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 px-6">
      <div
        ref={formRef}
        className="w-full max-w-2xl p-8 rounded-2xl bg-white/60 backdrop-blur-md shadow-2xl border border-blue-100"
      >
        {step < 4 && (
          <>
            <h2 className="text-3xl font-bold text-blue-900 mb-2 text-center">
              Create Your Account
            </h2>
            <p className="text-blue-800 text-center mb-6">{roles[role]}</p>
          </>
        )}

        <form className="space-y-5 text-black" onSubmit={handleSubmit}>
          {/* Step 1: Role Selection */}
          {step === 1 && (
            <>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-6">
                {Object.keys(roles).map((r) => (
                  <button
                    type="button"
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
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={nextStep}
                  className="bg-blue-800 hover:bg-blue-900 text-white px-6 py-2 rounded-lg"
                >
                  Next
                </button>
              </div>
            </>
          )}

          {/* Step 2: Personal Info */}
          {step === 2 && (
            <>
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="First Name"
                  className="w-full px-4 py-2 rounded-lg border"
                  required
                />
                <input
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Last Name"
                  className="w-full px-4 py-2 rounded-lg border"
                  required
                />
              </div>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
                className="w-full px-4 py-2 rounded-lg border"
                required
              />
              <input
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                className="w-full px-4 py-2 rounded-lg border"
                required
              />

              {role === "doctor" && (
                <input
                  name="license"
                  value={formData.license}
                  onChange={handleChange}
                  placeholder="Medical License Number"
                  className="w-full px-4 py-2 rounded-lg border"
                />
              )}
              {role === "lab" && (
                <input
                  name="labName"
                  value={formData.labName}
                  onChange={handleChange}
                  placeholder="Laboratory Name"
                  className="w-full px-4 py-2 rounded-lg border"
                />
              )}
              {role === "pharmacy" && (
                <input
                  name="pharmacyName"
                  value={formData.pharmacyName}
                  onChange={handleChange}
                  placeholder="Pharmacy Name"
                  className="w-full px-4 py-2 rounded-lg border"
                />
              )}

              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={prevStep}
                  className="text-blue-700 hover:underline"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={nextStep}
                  className="bg-blue-800 text-white px-6 py-2 rounded-lg"
                >
                  Next
                </button>
              </div>
            </>
          )}

          {/* Step 3: Agreements */}
          {step === 3 && (
            <>
              {role === "doctor" && (
                <div>
                  <input type="checkbox" required /> I agree to the{" "}
                  <a
                    href="/agreementdoctor"
                    target="_blank"
                    className="underline"
                  >
                    SLA
                  </a>
                  .
                </div>
              )}
              {role === "patient" && (
                <div>
                  <input type="checkbox" required /> I agree to the{" "}
                  <a href="/terms" target="_blank" className="underline">
                    Terms
                  </a>
                  .
                </div>
              )}
              {(role === "lab" || role === "pharmacy") && (
                <div>
                  <input type="checkbox" required /> I agree to the{" "}
                  <a
                    href="/agreementlabpharmacy"
                    target="_blank"
                    className="underline"
                  >
                    SLA
                  </a>
                  .
                </div>
              )}

              <div className="flex justify-between items-center mt-4">
                <button
                  type="button"
                  onClick={prevStep}
                  className="text-blue-700 hover:underline"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="bg-blue-800 text-white font-semibold py-2 px-6 rounded-lg"
                >
                  Register
                </button>
              </div>
            </>
          )}

          {/* Step 4: Confirmation Code */}
          {step === 4 && (
            <div className="text-center space-y-6">
              <div className="text-4xl font-bold text-blue-900">Let's go!</div>
              <div className="flex justify-center">
                <img
                  src="/images/mail-icon.png"
                  alt="Mail Icon"
                  className="w-16 h-16"
                />
              </div>
              <p className="text-lg">We just emailed you.</p>
              <p className="text-sm text-blue-900">
                Please enter the code we emailed you:
                <br />
                {formData.email}
              </p>

              <input
                type="text"
                value={confirmationCode}
                onChange={(e) => setConfirmationCode(e.target.value)}
                placeholder="Enter confirmation code"
                className="w-full px-4 py-3 border border-blue-200 rounded-lg text-center font-semibold tracking-widest"
                maxLength={6}
              />

              <button
                type="button"
                onClick={handleVerifyCode}
                className="w-full py-3 bg-blue-800 text-white font-bold rounded-lg"
              >
                Verify
              </button>

              <div className="text-sm text-blue-700">
                <a href="#" className="underline mr-4">
                  Resend code
                </a>
                <a href="/logout" className="underline">
                  Logout
                </a>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
