'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

import paypalIcon from '../../public/images/payments/paypal.png';
import paystackIcon from '../../public/images/payments/paystack.png';
import flutterwaveIcon from '../../public/images/payments/flutterwave.png';
import remitaIcon from '../../public/images/payments/remita.png';
import pagaIcon from '../../public/images/payments/paga.png';


gsap.registerPlugin(ScrollTrigger);

const paymentMethods = [
  { name: 'PayPal', icon: paypalIcon },
  { name: 'Paystack', icon: paystackIcon },
  { name: 'Flutterwave', icon: flutterwaveIcon },
  { name: 'Remita', icon: remitaIcon },
  { name: 'Paga', icon: pagaIcon },
];


const plans = [
  {
    id: 'swift',
    name: 'Swift Health',
    price: 1000,
    coverage: '1 person, no visits',
    features: [
      '7‑day plan duration',
      '24/7 technical support',
      'Instant teleconsultation',
    ],
  },
  {
    id: 'basic',
    name: 'Basic',
    price: 3000,
    coverage: '1 person, 1 outpatient visit',
    features: [
      'Outpatient care',
      'Inpatient hospital care',
      'Emergency / clinic visits',
      'Prescription drugs',
      'Instant teleconsultation',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 5000,
    coverage: '1 person, unlimited visits',
    features: [
      'Unlimited doctor visits',
      'Preventive care',
      'Diagnostics & investigations',
      'Prescription drugs',
      'Emergency services',
    ],
  },
  {
    id: 'family',
    name: 'Family',
    price: 19000,
    coverage: 'Up to 6 people, unlimited visits',
    features: [
      'Full Premium benefits for family',
      'Fertility & maternity care',
      'Emergency services',
      'Prescription drugs',
      'Preventive and inpatient care',
    ],
  },
];

export default function PackagesSection() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    gsap.fromTo(
      sectionRef.current.querySelector('h2'),
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      }
    );

    gsap.fromTo(
      cardsRef.current,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power2.out',
        stagger: 0.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
        },
      }
    );
  }, []);

  const handleSubscribe = (plan) => {
    setSelectedPlan(plan);
    setIsModalOpen(true);
  };

  const processPayment = async (method) => {
    const payload = {
      planId: selectedPlan.id,
      planName: selectedPlan.name,
      amount: selectedPlan.price,
      duration: selectedPlan.features.includes('7‑day') ? '7-day' : 'monthly',
      paymentMethod: method,
    };

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || 'Payment error');

      alert(`Redirecting to ${method} gateway...`);
      setIsModalOpen(false);

      // For production: window.location.href = data.redirectUrl;
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="bg-blue-100 py-20 px-6 text-center overflow-hidden"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-blue-900">
        MedBridgeAfrik Subscription Plans
      </h2>
      <p className="mt-3 text-gray-700 text-lg max-w-2xl mx-auto">
        Affordable healthcare packages for individuals, families, and communities — powered by reliable telemedicine and responsive care.
      </p>

      <div className="flex justify-center gap-6 mt-12 flex-wrap">
        {plans.map((plan, i) => (
          <div
            key={plan.id}
            ref={(el) => (cardsRef.current[i] = el)}
            className="w-80 bg-white/80 backdrop-blur-lg border border-white/40 p-8 rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-300"
          >
            <h3 className="text-xl font-semibold text-blue-800">{plan.name}</h3>
            <p className="text-3xl font-bold my-4 text-blue-900">
              ₦{plan.price.toLocaleString()}
              <span className="text-sm text-gray-600"> /mo</span>
            </p>
            <p className="text-sm text-gray-600 italic mb-3">{plan.coverage}</p>
            <ul className="text-sm text-gray-700 text-left list-disc list-inside mb-4">
              {plan.features.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
            <button
              onClick={() => handleSubscribe(plan)}
              className="bg-indigo-600 text-white w-full py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Subscribe
            </button>
          </div>
        ))}
      </div>

      {/* Payment Modal */}
      {isModalOpen && selectedPlan && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-black"
            >
              ✕
            </button>
            <h3 className="text-xl font-bold text-blue-800 mb-2">
              Choose Payment Method
            </h3>
            <p className="text-gray-700 mb-4">
              You selected <strong>{selectedPlan.name}</strong> — ₦{selectedPlan.price.toLocaleString()}
            </p>

            <div className="grid grid-cols-2 gap-3">
              {paymentMethods.map(({ name, icon }) => (
                <button
                  key={name}
                  onClick={() => processPayment(name)}
                  className="border border-blue-500 text-blue-700 font-medium py-3 px-4 rounded flex items-center justify-start gap-3 hover:bg-blue-50 transition w-full"
                >
                  <Image
                    src={icon}
                    alt={name}
                    width={36}
                    height={36}
                    className="object-contain"
                  />
                  <span className="text-base">{name}</span>
                </button>
              ))}
            </div>


          </div>
        </div>
      )}
    </section>
  );
}
