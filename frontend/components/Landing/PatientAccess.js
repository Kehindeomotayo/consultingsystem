"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function PatientAccess() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  const benefits = [
    { title: "Consult Doctors", desc: "Instant chat or video call with professionals." },
    { title: "Test Results", desc: "Get paternity or blood test results from labs." },
    { title: "Consultation History", desc: "View records of past consultations." },
    { title: "Medication & Referrals", desc: "Access doctor-recommended prescriptions." },
    { title: "Real-Time Messaging", desc: "Get notifications and communicate easily." },
    { title: "Designated Doctor", desc: "Choose and connect with your preferred doctor." },
  ];

  useEffect(() => {
    gsap.fromTo(
      sectionRef.current.querySelector("h2"),
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      }
    );

    cardsRef.current.forEach((card, index) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: index * 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
          },
        }
      );
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-white py-20 px-6 text-center overflow-hidden"
    >
      <h2 className="text-3xl font-bold text-blue-900 mb-6">
        Patient Benefits
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {benefits.map((item, idx) => (
          <div
            key={idx}
            ref={(el) => (cardsRef.current[idx] = el)}
            className="p-6 bg-blue-50 rounded-2xl shadow hover:shadow-lg border border-blue-100 transition-shadow duration-300"
          >
            <h3 className="text-xl font-semibold text-blue-800 mb-2">
              {item.title}
            </h3>
            <p className="text-sm text-gray-600">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
