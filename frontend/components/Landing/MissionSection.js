"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function MissionSection() {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const title = sectionRef.current.querySelector("h2");
    const subtitle = sectionRef.current.querySelector("p");

    gsap.fromTo(
      [title, subtitle],
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      }
    );

    cardRefs.current.forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          delay: i * 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
          },
        }
      );
    });
  }, []);

  const cards = [
    {
      title: "Leverage Target Audience",
      text: "Reach everyone, wherever they are, whoever they are.",
    },
    {
      title: "Affordability",
      text: "Accessible to all income levels.",
    },
    {
      title: "Multiple Packages",
      text: "Tailored services for every user’s need.",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="bg-white py-20 px-6 overflow-hidden text-center"
    >
      <h2 className="text-4xl font-bold text-blue-900 mb-4">
        300 Million Strong
      </h2>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto">
        Professionals in the diaspora & clients seeking affordable, accessible
        healthcare in Africa.
      </p>

      <div className="mt-14 flex flex-wrap justify-center gap-10">
        {cards.map((card, idx) => (
          <div
            key={idx}
            ref={(el) => (cardRefs.current[idx] = el)}
            className="w-72 bg-blue-50 p-6 rounded-2xl shadow-lg border border-blue-100 hover:shadow-xl transition-all duration-300"
          >
            <h3 className="text-xl font-semibold text-blue-800 mb-2">
              {card.title}
            </h3>
            <p className="text-sm text-gray-700">{card.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
