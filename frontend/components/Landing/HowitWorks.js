'use client';

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  UserPlus,
  Search,
  Calendar,
  Video,
  FileText,
  ArrowRight,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function HowItWorksSection() {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const router = useRouter();

  useEffect(() => {
    const section = sectionRef.current;

    // Animate heading and paragraph
    gsap.fromTo(
      section.querySelector("h2"),
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
        },
      }
    );

    gsap.fromTo(
      section.querySelector("p"),
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        delay: 0.3,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
        },
      }
    );

    // Animate cards
    cardRefs.current.forEach((card, idx) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: idx * 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
          },
        }
      );
    });
  }, []);

  const steps = [
    {
      step: "01",
      icon: UserPlus,
      title: "Sign Up",
      description:
        "Create your account as a patient or healthcare provider with secure verification.",
    },
    {
      step: "02",
      icon: Search,
      title: "Find Your Doctor",
      description:
        "Browse verified doctors by specialty, availability, and patient ratings.",
    },
    {
      step: "03",
      icon: Calendar,
      title: "Book Appointment",
      description:
        "Schedule your consultation at a time that works best for you.",
    },
    {
      step: "04",
      icon: Video,
      title: "Meet Virtually",
      description:
        "Join secure video consultations from anywhere with internet access.",
    },
    {
      step: "05",
      icon: FileText,
      title: "Get Treatment",
      description:
        "Receive prescriptions, treatment plans, and follow-up care digitally.",
    },
  ];

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="py-20 bg-blue-50 overflow-hidden"
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-blue-900 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-blue-700">
            Getting quality healthcare online is simple with our streamlined
            process. Follow these easy steps to connect with top doctors.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Line Between Steps */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-blue-200 transform -translate-y-1/2 z-0"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 relative z-10">
            {steps.map((step, index) => (
              <Card
                key={index}
                ref={(el) => (cardRefs.current[index] = el)}
                className="bg-white border border-blue-100 hover:shadow-lg transition-all group relative"
              >
                <CardContent className="p-6 text-center">
                  <div className="text-xs font-bold text-blue-600 mb-4">
                    STEP {step.step}
                  </div>

                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <step.icon className="h-8 w-8" />
                  </div>

                  <h3 className="text-lg font-semibold text-blue-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-blue-700">
                    {step.description}
                  </p>

                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                      <ArrowRight className="h-6 w-6 text-blue-300" />
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Button
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white transition"
            onClick={() => router.push("/signup")}
          >
            Get Started Today
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <p className="text-sm text-blue-700 mt-4">
            Join thousands of patients and doctors already using Med Bridge
            Afrik
          </p>
        </div>
      </div>
    </section>
  );
}
