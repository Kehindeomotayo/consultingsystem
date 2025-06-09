"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      footerRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 95%",
        },
      }
    );
  }, []);

  return (
    <footer
      ref={footerRef}
      id="footer"
      className="py-10 px-6 bg-white dark:bg-black border-t dark:border-gray-800 text-center md:text-left"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-4">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          © {new Date().getFullYear()} <span className="font-semibold text-blue-700 dark:text-blue-400">Medbridge Afrik</span>. All rights reserved.
        </p>

        <div className="flex justify-center md:justify-end gap-4 text-sm text-gray-500 dark:text-gray-400">
          <a href="/privacy" target="_blank" className="hover:text-blue-700 dark:hover:text-blue-300 transition">Privacy</a>
          <a href="/terms" target="_blank" className="hover:text-blue-700 dark:hover:text-blue-300 transition">Terms</a>
          <a href="/agreementdoctor" target="_blank" className="hover:text-blue-700 dark:hover:text-blue-300 transition">SLA Doctors</a>
          <a href="/agreementlabpharmacy" target="_blank" className="hover:text-blue-700 dark:hover:text-blue-300 transition">SLA Lab/Pharmacy</a>
          <a href="/contact" className="hover:text-blue-700 dark:hover:text-blue-300 transition">Contact</a>
        </div>
      </div>
    </footer>
  );
}
