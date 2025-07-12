// PatientSubscription.js
import React from "react";

const plans = [
  {
    id: "swift",
    name: "Swift Health",
    price: 1000,
    coverage: "1 person, no visits",
    features: [
      "7‑day plan duration",
      "24/7 technical support",
      "Instant teleconsultation",
    ],
  },
  {
    id: "basic",
    name: "Basic",
    price: 3000,
    coverage: "1 person, 1 outpatient visit",
    features: [
      "Outpatient care",
      "Inpatient hospital care",
      "Emergency / clinic visits",
      "Prescription drugs",
      "Instant teleconsultation",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: 5000,
    coverage: "1 person, unlimited visits",
    features: [
      "Unlimited doctor visits",
      "Preventive care",
      "Diagnostics & investigations",
      "Prescription drugs",
      "Emergency services",
    ],
  },
  {
    id: "family",
    name: "Family",
    price: 19000,
    coverage: "Up to 6 people, unlimited visits",
    features: [
      "Full Premium benefits for family",
      "Fertility & maternity care",
      "Emergency services",
      "Prescription drugs",
      "Preventive and inpatient care",
    ],
  },
];

const PatientSubscription = ({ onSubscribe }) => {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-center mb-6 text-indigo-700">
        MedBridgeAfrik Subscription Plans
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className="border rounded-2xl shadow p-5 hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{plan.name}</h3>
            <p className="text-indigo-600 text-2xl font-bold mb-1">₦{plan.price.toLocaleString()} / mo</p>
            <p className="text-gray-500 text-sm italic mb-4">{plan.coverage}</p>
            <ul className="list-disc list-inside text-sm text-gray-700 mb-4">
              {plan.features.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
            <button
              onClick={() => onSubscribe(plan)}
              className="bg-indigo-600 text-white w-full py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Subscribe
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PatientSubscription;
