"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import gsap from "gsap";
export default function RegisterPage() {
  const formRef = useRef(null);
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [role, setRole] = useState("patient");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [verificationmessage, setverificationmessage] = useState();
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    licenceNumber: "",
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
    setError("");
    setSuccess("");
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 4));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const payload = {
        role,
        ...formData,
      };

      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json(); // Parse JSON response

      if (data.status === "success") {
        setSuccess(data.message);
        setError("");
        setverificationmessage(data.message);
        setStep(4);
      } else {
        setError(data.message || "Something went wrong. Please try again.");
        setSuccess("");
        // alert(data.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error("Error submitting form:", err);
      setError("Network or server error. Please try again later.");
      setSuccess("");
      // alert("Network or server error. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };


  const handleVerifyCode = async () => {
    setIsVerifying(true);
    try {
      const response = await fetch("/api/verify-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: formData.email, verificationCode: confirmationCode }),
      });

      if (response.ok) {
        setSuccess("Verification successful!");
        setError("");
        router.push(`/dashboard/${role}/profile`);
      } else {
        setError("Invalid confirmation code.");
        setSuccess("");
        // alert("Invalid confirmation code.");
      }
    } catch (error) {
      console.error("Verification failed:", error);
      setError("Verification error. Try again.");
      setSuccess("");
      // alert("Verification error. Try again.");
    } finally {
      setIsVerifying(false);
    }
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
                    className={`py-2 rounded-lg font-medium transition-all duration-300 ${role === r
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input name="firstName" value={formData.firstName} onChange={handleChange}
                  placeholder="First Name" className="w-full px-4 py-2 rounded-lg border" required />
                <input name="lastName" value={formData.lastName} onChange={handleChange}
                  placeholder="Last Name" className="w-full px-4 py-2 rounded-lg border" required />
              </div>
              <input name="email" type="email" value={formData.email} onChange={handleChange}
                placeholder="Email Address" className="w-full px-4 py-2 rounded-lg border" required />
              <input name="password" type="password" value={formData.password} onChange={handleChange}
                placeholder="Password" className="w-full px-4 py-2 rounded-lg border" required />

              {role === "doctor" && (
                <input name="licenceNumber" value={formData.licenceNumber} onChange={handleChange}
                  placeholder="Medical License Number" className="w-full px-4 py-2 rounded-lg border" />
              )}
              {role === "lab" && (
                <input name="labName" value={formData.labName} onChange={handleChange}
                  placeholder="Laboratory Name" className="w-full px-4 py-2 rounded-lg border" />
              )}
              {role === "pharmacy" && (
                <input name="pharmacyName" value={formData.pharmacyName} onChange={handleChange}
                  placeholder="Pharmacy Name" className="w-full px-4 py-2 rounded-lg border" />
              )}

              <div className="flex justify-between">
                <button type="button" onClick={prevStep} className="text-blue-700 hover:underline">
                  Back
                </button>
                <button type="button" onClick={nextStep} className="bg-blue-800 text-white px-6 py-2 rounded-lg">
                  Next
                </button>
              </div>
            </>
          )}

          {/* Step 3: Agreements */}
          {step === 3 && (
            <>
              <div className="text-center mb-6">
                <h2 className="text-3xl font-bold text-blue-900 mb-2">Almost there!</h2>
                <p className="text-blue-800">Please review and accept the terms below:</p>
                {{ error } && (
                  <div className="text-red-500 text-sm">{error}</div>
                )}
                {{ success } && (
                  <div className="text-green-500 text-sm">{success}</div>
                )}
              </div>
              {role === "doctor" && (
                <div>
                  <input type="checkbox" required /> I agree to the{" "}
                  <a href="/agreementdoctor" target="_blank" className="underline">SLA</a>.
                </div>
              )}
              {role === "patient" && (
                <div>
                  <input type="checkbox" required /> I agree to the{" "}
                  <a href="/terms" target="_blank" className="underline">Terms</a>.
                </div>
              )}
              {(role === "lab" || role === "pharmacy") && (
                <div>
                  <input type="checkbox" required /> I agree to the{" "}
                  <a href="/agreementlabpharmacy" target="_blank" className="underline">SLA</a>.
                </div>
              )}

              <div className="flex justify-between items-center mt-4">
                <button type="button" onClick={prevStep} className="text-blue-700 hover:underline">
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`flex items-center justify-center bg-blue-800 text-white font-semibold py-2 px-6 rounded-lg transition duration-300 ${isSubmitting ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-5 w-5 mr-2 text-white" viewBox="0 0 24 24">
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                        />
                      </svg>
                      Creating Profile ...
                    </>
                  ) : (
                    "Register"
                  )}
                </button>
              </div>
            </>
          )}

          {/* Step 4: Confirmation Code */}
          {step === 4 && (
            <div className="text-center space-y-6">
              {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                  {error}
                </div>
              )}
              {success && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
                  {success}
                </div>
              )}
              <div className="text-2xl font-bold text-blue-900">Verification</div>
              <p className="text-sm text-blue-800">Please check your inbox and enter the code below.</p>
              <div className="text-4xl font-bold text-blue-900">Let&apos;s go!</div>
              <div className="flex justify-center">
                <Image src="/images/mail-icon.png" alt="Mail Icon" width={64} height={64} className="w-16 h-16" />
              </div>
              
              <p className="text-sm text-blue-900">Please enter the code we emailed you:<br />{formData.email}</p>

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
                className="w-full py-3 bg-blue-800 text-white font-bold rounded-lg flex items-center justify-center"
                disabled={isVerifying}
              >
                {isVerifying ? (
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
                  </svg>
                ) : (
                  'Verify'
                )}
              </button>


              <div className="text-sm text-blue-700">
                <a href="#" className="underline mr-4">Resend code</a>
                <a href="/logout" className="underline">Logout</a>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
