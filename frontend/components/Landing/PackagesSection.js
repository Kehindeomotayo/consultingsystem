'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';

gsap.registerPlugin(ScrollTrigger);

const plans = [
  {
    id: 'swift',
    name: 'Swift Health',
    price: 1000,
    coverage: '1 person, no visits',
    duration: '7 days',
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
    duration: '30 days',
    features: [
      'Doctor Call-Out',
      'Lab Tests Suggestions',
      'Prescription drugs',
      'Instant teleconsultation',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 7000,
    coverage: '1 person, unlimited visits',
    duration: '30 days',
    features: [
      'Unlimited doctor visits',
      'Preventive care',
      'Diagnostics & investigations',
      'Prescription drugs',
      'Lab Tests Suggestions',
    ],
  },
  {
    id: 'family',
    name: 'Family',
    price: 19000,
    coverage: 'Up to 6 people, unlimited visits',
    duration: '30 days',
    features: [
      'Full Premium benefits for family',
      'Access to general practitioners',
      'Lab tests',
      'Prescription drugs',
      'Doctor Call-Out',
    ],
  },
];

export default function PackagesSection() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const router = useRouter();
  const userData = useAuthStore((state) => state.user);
  const user = userData?.profile || null;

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
    if (!user) {
      router.push('/login');
    } else {
      // You can optionally pass the plan via query or store
      localStorage.setItem('selectedPlan', JSON.stringify(plan));
      router.push('/dashboard/patient/subscription');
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
              ₦{plan.price.toLocaleString()} / {plan.duration === '7 days' ? 'week' : 'month'}
            </p>
            <p className="text-sm text-gray-600 italic mb-3">{plan.coverage}</p>
            <p className="text-gray-600 mb-2">
              <strong>Duration:</strong> {plan.duration}
            </p>
            <h4 className="text-gray-700 font-medium mb-2">Features:</h4>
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
    </section>
  );
}
