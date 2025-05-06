"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function PackagesSection() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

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

    gsap.fromTo(
      cardsRef.current,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
        stagger: 0.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        },
      }
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-blue-100 py-20 px-6 text-center overflow-hidden"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-blue-900">
        Flexible Healthcare Packages
      </h2>
      <p className="mt-3 text-gray-700 text-lg">
        Affordable solutions for families, individuals, and rural communities
      </p>

      <div className="flex justify-center gap-6 mt-12 flex-wrap">
        {[
          {
            title: "Basic",
            price: "$10",
            features: "Single Consultation, Text Chat, 7 Days Access",
          },
          {
            title: "Premium",
            price: "$30",
            features: "Video Call, Lab Integration, 30 Days Access",
          },
          {
            title: "Pro",
            price: "$50",
            features: "Full Access, Specialist Consults, Priority Support",
          },
        ].map((pkg, i) => (
          <div
            key={i}
            ref={(el) => (cardsRef.current[i] = el)}
            className="w-72 bg-white/80 backdrop-blur-lg border border-white/40 p-8 rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-300"
          >
            <h3 className="text-xl font-semibold text-blue-800">{pkg.title}</h3>
            <p className="text-3xl font-bold my-4 text-blue-900">{pkg.price}</p>
            <p className="text-sm text-gray-700">{pkg.features}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
