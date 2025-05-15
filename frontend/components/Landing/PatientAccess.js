"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
gsap.registerPlugin(ScrollTrigger);

export default function PatientAccess() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  const benefits = [
    { title: "Consult Doctors", desc: "Instant chat or video call with qualified professionals across specializations." },
    { title: "Test Results", desc: "Secure access to paternity, blood, and lab results from verified partners." },
    { title: "Consultation History", desc: "View and manage a full record of all past consultations anytime." },
    { title: "Medication & Referrals", desc: "Get doctor-recommended prescriptions and specialist referrals." },
    { title: "Real-Time Messaging", desc: "Receive instant alerts and communicate seamlessly with your care team." },
    { title: "Designated Doctor", desc: "Choose your personal doctor and build a consistent healthcare relationship." },
  ];

  useEffect(() => {
    gsap.fromTo(
      sectionRef.current.querySelector("h2"),
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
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
          duration: 1,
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
      className="bg-gradient-to-br from-blue-50 via-white to-blue-100 py-20 px-6 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-blue-900">
          Empowering Patients Across Africa
        </h2>
        <p className="mt-4 text-lg text-gray-700 max-w-2xl mx-auto">
          Access healthcare with ease — secure, real-time services tailored for every patient.
        </p>
      </div>

      {/* Image and cards grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mt-16 max-w-7xl mx-auto px-4">
        {benefits.map((item, idx) => (
          <div
            key={idx}
            ref={(el) => (cardsRef.current[idx] = el)}
            className="p-6 bg-white rounded-2xl shadow-lg border border-blue-100 transition-transform duration-300 hover:scale-105"
          >
            <h3 className="text-xl font-semibold text-blue-800 mb-2">
              {item.title}
            </h3>
            <p className="text-gray-600 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Decorative image */}
      <div className="mt-16 flex justify-center">
        <Image
          src="/images/patient-access-illustration.png"
          alt="Patient using healthcare system"
          width={1200}
          height={675}
          className="w-full max-w-3xl rounded-xl shadow-md"
        />
      </div>
    </section>
  );
}
