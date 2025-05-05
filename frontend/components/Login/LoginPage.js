"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function LoginPage() {
  const formRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      formRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
      }
    );
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 px-6">
      <div
        ref={formRef}
        className="w-full max-w-md p-8 rounded-2xl bg-white/60 backdrop-blur-md shadow-2xl border border-blue-100"
      >
        <h2 className="text-3xl font-bold text-blue-900 mb-6 text-center">
          Welcome Back
        </h2>
        <form className="space-y-5 text-black">
          <div>
            <label className="block text-blue-800 mb-1 font-medium">
              Email Address
            </label>
            <input
              type="email"
              className="w-full px-4 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-400 focus:outline-none"
              placeholder="you@example.com"
              required
            />
          </div>
          <div>
            <label className="block text-blue-800 mb-1 font-medium">
              Password
            </label>
            <input
              type="password"
              className="w-full px-4 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-400 focus:outline-none"
              placeholder="••••••••"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-800 hover:bg-blue-900 text-white font-semibold py-2 rounded-lg transition-all duration-300"
          >
            Log In
          </button>
        </form>
        <p className="text-sm text-blue-800 mt-4 text-center">
          Don’t have an account?{" "}
          <a href="/signup" className="underline hover:text-blue-600">
            Sign up
          </a>
        </p>
        <p className="text-sm text-blue-800 mt-4 text-center">
          Forgot Password?{" "}
          <a href="/signup" className="underline hover:text-blue-600">
            Click Here
          </a>
        </p>
      </div>
    </section>
  );
}
