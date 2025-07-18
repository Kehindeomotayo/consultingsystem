"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, Phone, MapPin, MessageCircleMore } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function ContactPage() {
  const sectionRef = useRef(null);
  const formRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        },
      }
    );
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        alert("Failed to send message. Please try again.");
      }
    } catch (error) {
      console.error("Error sending message:", error);
      alert("Something went wrong.");
    }
  };


  const whatsappButton = (number) => (
    <a
      href={`https://wa.me/${number}`}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 mt-1 text-white bg-green-600 hover:bg-green-700 text-xs px-3 py-1 rounded-md transition"
    >
      <MessageCircleMore className="w-4 h-4" />
      WhatsApp
    </a>
  );

  return (
    <section
      ref={sectionRef}
      className="bg-white py-20 px-6 text-center overflow-hidden"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-blue-900">
        Contact Support
      </h2>
      <p className="mt-3 text-gray-700 text-lg max-w-2xl mx-auto">
        Need help or have a question? Reach out and we’ll respond as soon as possible.
      </p>

      <div className="mt-12 grid md:grid-cols-2 gap-12 max-w-5xl mx-auto text-left">
        <div className="space-y-6">
          {/* Email */}
          <div className="flex items-start gap-4">
            <Mail className="text-blue-800 w-6 h-6 mt-1" />
            <div>
              <h4 className="font-semibold text-blue-800">Email</h4>
              <p className="text-gray-600">contact@medbridgeafrik.com</p>
              <a
                href="mailto:contact@medbridgeafrik.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-white bg-green-600 hover:bg-green-700 text-xs px-3 py-1 rounded-md mt-1 transition"
              >
                Mail Us Today
              </a>
            </div>
          </div>

          {/* Phone Numbers */}
          <div className="flex flex-col gap-6">
            {/* Number 1 */}
            <div className="flex items-start gap-4">
              <Phone className="text-blue-800 w-6 h-6 mt-1" />
              <div>
                <h4 className="font-semibold text-blue-800">Phone</h4>
                <p className="text-gray-600">+234 915 772 9328</p>
                {whatsappButton("2349157729328")}
              </div>
            </div>

            {/* Number 2 */}
            <div className="flex items-start gap-4">
              <Phone className="text-blue-800 w-6 h-6 mt-1" />
              <div>
                <h4 className="font-semibold text-blue-800">Phone</h4>
                <p className="text-gray-600">+44 7415 834130</p>
                {whatsappButton("447415834130")}
              </div>
            </div>

            {/* Number 3 */}
            <div className="flex items-start gap-4">
              <Phone className="text-blue-800 w-6 h-6 mt-1" />
              <div>
                <h4 className="font-semibold text-blue-800">Phone</h4>
                <p className="text-gray-600">+254 711 314358</p>
                {whatsappButton("254711314358")}
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-start gap-4">
            <MapPin className="text-blue-800 w-6 h-6 mt-1" />
            <div>
              <h4 className="font-semibold text-blue-800">Location</h4>
              <p className="text-gray-600">Lagos, Nigeria</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="text-black bg-blue-50 p-8 rounded-2xl shadow-lg border border-blue-100 space-y-6"
        >
          <div>
            <label className="block text-sm font-medium text-blue-900 mb-1">
              Name
            </label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-md border border-blue-200 focus:ring-2 focus:ring-blue-400"
              type="text"
              placeholder="Your Name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-blue-900 mb-1">
              Email
            </label>
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-md border border-blue-200 focus:ring-2 focus:ring-blue-400"
              type="email"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-blue-900 mb-1">
              Message
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-md border border-blue-200 focus:ring-2 focus:ring-blue-400"
              rows="5"
              placeholder="Type your message here..."
            ></textarea>
          </div>
          <button
            type="submit"
            className="bg-blue-800 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-900 transition duration-300"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
