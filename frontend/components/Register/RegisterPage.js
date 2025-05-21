"use client";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { useSignup } from "@/hooks/useAuth";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";

export default function RegisterPage() {
    const formRef = useRef(null);
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [role, setRole] = useState("patient");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        licenceNumber: "",
        labName: "",
        pharmacyName: "",
    });

    const { mutate: signup, isLoading } = useSignup();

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
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const nextStep = () => setStep((prev) => Math.min(prev + 1, 4));
    const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setIsSubmitting(true);

        const payload = {
            role,
            ...formData,
        };

        signup(payload, {
            onSuccess: (data) => {
                setSuccess(data.message);
                setError("");
                setIsSubmitting(false);
                router.push(`/verify-email?email=${encodeURIComponent(formData.email)}`)
            },
            onError: (error) => {
                setIsSubmitting(false);
                setError(error.message || "Something went wrong. Please try again.");
                setSuccess("");
            },
        });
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

                           
                            <div className="relative">
                                <input
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Password"
                                    className="w-full px-4 py-2 rounded-lg border pr-12"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-500 hover:text-blue-700"
                                    tabIndex={-1}
                                >
                                    {showPassword ? (
                                        <EyeSlashIcon className="h-5 w-5" />
                                    ) : (
                                        <EyeIcon className="h-5 w-5" />
                                    )}
                                </button>
                            </div>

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
                                {error && <div className="text-red-500 text-sm mt-2">{error}</div>}
                                {success && <div className="text-green-500 text-sm mt-2">{success}</div>}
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
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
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
                </form>
            </div>
        </section>
    );
}
