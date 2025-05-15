"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
const slides = [
  {
    title: "Accessible Healthcare for Africa",
    text: "Connect with diaspora-based doctors, get lab results, and stay informed from anywhere.",
    image: "/images/carousel1.jpg",
  },
  {
    title: "Affordable Consultations",
    text: "Professional medical advice for all — no matter your location or income.",
    image: "/images/carousel2.jpg",
  },
  {
    title: "Diaspora Professionals",
    text: "Our doctors from the diaspora are ready to serve our communities.",
    image: "/images/carousel3.jpg",
  },
];

export default function HeroSection() {
  const [index, setIndex] = useState(0);
  const slideRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      slideRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
      }
    );
  }, [index]);

  const nextSlide = () => setIndex((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setIndex((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="relative bg-blue-50 min-h-screen flex items-center py-12 md:py-20 overflow-hidden">
      <div
        ref={slideRef}
        className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center"
      >
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-blue-900">
            {slides[index].title}
          </h1>
          <p className="mt-6 text-lg text-gray-700">{slides[index].text}</p>
        </div>
        <div className="relative w-full h-64 md:h-96 rounded-xl overflow-hidden shadow-xl">
          <Image
            fill            
            src={slides[index].image}
            alt={slides[index].title}
            width={800}
            height={600}
            className="w-full h-full object-cover transition duration-500"
          />
        </div>
      </div>

      {/* Controls */}
      <div className="absolute top-1/2 transform -translate-y-1/2 left-4 md:left-8 z-10">
        <button
          onClick={prevSlide}
          className="p-2 bg-white rounded-full shadow-md hover:bg-blue-100 transition"
        >
          <ChevronLeft className="text-blue-700" />
        </button>
      </div>
      <div className="absolute top-1/2 transform -translate-y-1/2 right-4 md:right-8 z-10">
        <button
          onClick={nextSlide}
          className="p-2 bg-white rounded-full shadow-md hover:bg-blue-100 transition"
        >
          <ChevronRight className="text-blue-700" />
        </button>
      </div>
    </section>
  );
}
