'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeartHandshake, Eye, ShieldCheck, Star, Smile, Users } from 'lucide-react';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

export default function AboutPage() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  const values = [
    {
      icon: <ShieldCheck className="w-8 h-8 text-blue-800" />,
      title: 'Trust and Security',
      desc: 'We prioritize patient privacy, data protection, and secure consultations.',
    },
    {
      icon: <Smile className="w-8 h-8 text-blue-800" />,
      title: 'Patient-Centric',
      desc: 'Our system is designed with the African patient at its heart.',
    },
    {
      icon: <Users className="w-8 h-8 text-blue-800" />,
      title: 'Collaboration',
      desc: 'Connecting diaspora doctors with local labs and pharmacies for unified care.',
    },
  ];

  useEffect(() => {
    gsap.fromTo(
      sectionRef.current.querySelectorAll('h2, p'),
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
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
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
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
      <h2 className="text-3xl md:text-4xl font-bold text-blue-900">
        About Our Healthcare System
      </h2>
      <p className="mt-3 text-gray-700 text-lg max-w-2xl mx-auto">
        We&rsquo;re transforming healthcare access for millions in Africa by
        connecting patients with diaspora-based doctors, labs, and pharmacies
        through secure, modern technology.
      </p>

      <div className="mt-12 grid md:grid-cols-2 gap-12 max-w-6xl mx-auto text-left">
        <div>
          <div className="flex items-center gap-4 mb-3">
            <HeartHandshake className="w-8 h-8 text-blue-800" />
            <h3 className="text-2xl font-semibold text-blue-800">Our Mission</h3>
          </div>
          <p className="text-gray-700 text-md">
            To make healthcare affordable and accessible to every African by
            leveraging digital tools and connecting local communities with
            global healthcare expertise.
          </p>
        </div>

        <div>
          <div className="flex items-center gap-4 mb-3">
            <Eye className="w-8 h-8 text-blue-800" />
            <h3 className="text-2xl font-semibold text-blue-800">Our Vision</h3>
          </div>
          <p className="text-gray-700 text-md">
            A healthier Africa where distance, cost, and access are no longer
            barriers to quality care.
          </p>
        </div>
      </div>

      {/* Decorative image */}
      <div className="mt-16 flex justify-center">
        <div className="relative w-full max-w-3xl h-[300px] md:h-[400px]">
          <Image
            src="/images/about-illustration.png"
            alt="Patient using healthcare system"
            fill
            className="rounded-xl shadow-md object-cover"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mt-12 max-w-6xl mx-auto">
        {values.map((val, idx) => (
          <div
            key={idx}
            ref={(el) => (cardsRef.current[idx] = el)}
            className="p-6 bg-blue-50 rounded-2xl border border-blue-100 shadow-xl hover:scale-105 transition-transform duration-300"
          >
            {val.icon}
            <h4 className="text-lg font-semibold text-blue-800 mt-3">
              {val.title}
            </h4>
            <p className="text-sm text-gray-700 mt-2">{val.desc}</p>
          </div>
        ))}
      </div>

      <h2 className="text-3xl font-bold text-blue-900 mt-20">Why Choose Us</h2>
      <p className="mt-3 text-gray-700 text-lg max-w-2xl mx-auto">
        We combine technology, trust, and a deep understanding of Africa&rsquo;s
        healthcare needs to create lasting impact.
      </p>
    </section>
  );
}
