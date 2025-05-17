"use client";
import { useState } from "react";
import { Menu, X, User, ChevronRight } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false); // for mobile nav
  const { user } = useAuth(); 

  console.log("User in Navbar:", user);

  const getDashboardLink = (role) => {
    switch (role) {
      case "patient":
        return "/dashboard/patient";
      case "doctor":
        return "/dashboard/doctor";
      case "lab":
        return "/dashboard/lab";
      case "pharmacy":
        return "/dashboard/pharmacy";
      case "admin":
        return "/dashboard/admin";
      default:
        return "/login";
    }
  };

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

          {!user ? (
            // Login / Signup (if not logged in)
            <li className="flex items-center gap-3 bg-white text-blue-900 hover:text-blue-600 hover:shadow-md transition-all duration-200 rounded-xl border border-blue-200 px-4 py-3 shadow-sm">
              <div className="bg-blue-100 text-blue-700 p-2 rounded-full">
                <User className="w-5 h-5" />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-xs text-gray-500">Login / Sign up</span>
                <a href="/login" className="flex items-center gap-1 font-semibold text-base">
                  My health <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </li>
          ) : (
            // Dashboard Button (if logged in)
            <li>
              <a
                href={getDashboardLink(user.role)}
                className="flex items-center gap-3 bg-blue-600 text-white hover:bg-blue-700 transition-all duration-200 rounded-xl px-4 py-3 shadow-sm"
              >
                <div className="bg-blue-100 text-blue-700 p-2 rounded-full">
                  <User className="w-5 h-5 text-white" />
                </div>
                <span className="font-semibold text-base">Dashboard</span>
              </a>
            </li>
          )}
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

          {!user ? (
            // Login / Signup (Mobile)
            <li className="flex items-center gap-3 bg-white text-blue-900 hover:text-blue-600 hover:shadow-md transition-all duration-200 rounded-xl border border-blue-200 px-4 py-3 shadow-sm">
              <div className="bg-blue-100 text-blue-700 p-2 rounded-full">
                <User className="w-5 h-5" />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-xs text-gray-500">Login / Sign up</span>
                <a href="/login" className="flex items-center gap-1 font-semibold text-base">
                  My health <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </li>
          ) : (
            // Dashboard Button (Mobile)
            <li>
              <a
                href={getDashboardLink(user.role)}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 bg-blue-600 text-white hover:bg-blue-700 transition-all duration-200 rounded-xl px-4 py-3 shadow-sm"
              >
                <div className="bg-blue-100 text-blue-700 p-2 rounded-full">
                  <User className="w-5 h-5 text-white" />
                </div>
                <span className="font-semibold text-base">Dashboard</span>
              </a>
            </li>
          )}
        </ul>
      )}
    </nav>
  );
}
