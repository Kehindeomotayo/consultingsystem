"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full px-6 py-4 bg-white border-b border-blue-100 shadow-sm fixed top-0 left-0 z-50">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <h1 className="text-2xl font-extrabold text-blue-700 tracking-tight">
          HealthConnect
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 text-blue-800 font-medium">
          {["Home", "About", "Services", "Contact"].map((item) => (
            <li key={item}>
              <a
                href={`/${item.toLowerCase().replace(/\s/g, "")}`}
                className="relative hover:text-blue-600 transition duration-200"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-blue-600 transition-all duration-300 hover:w-full"></span>
              </a>
            </li>
          ))}

          {/* Login/Sign Up Buttons */}
          <li className="flex gap-4">
            <a
              href="/login"
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-200"
            >
              Login
            </a>
            <a
              href="/signup"
              className="px-4 py-2 border border-blue-600 text-blue-600 rounded-md hover:bg-blue-600 hover:text-white transition duration-200"
            >
              Sign Up
            </a>
          </li>
        </ul>

        {/* Hamburger Menu */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-blue-700 focus:outline-none"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <ul className="md:hidden mt-4 flex flex-col gap-4 text-blue-800 font-medium bg-blue-50 p-4 rounded-md shadow-md">
          {["Home", "About", "Services", "Contact"].map((item) => (
            <li key={item}>
              <a
                href={`/${item.toLowerCase().replace(/\s/g, "")}`}
                onClick={() => setIsOpen(false)}
                className="block hover:text-blue-600 transition-colors"
              >
                {item}
              </a>
            </li>
          ))}

          {/* Mobile Login/Sign Up Buttons */}
          <li className="flex gap-4">
            <a
              href="/login"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-200"
            >
              Login
            </a>
            <a
              href="/signup"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2 border border-blue-600 text-blue-600 rounded-md hover:bg-blue-600 hover:text-white transition duration-200"
            >
              Sign Up
            </a>
          </li>
        </ul>
      )}
    </nav>
  );
}
