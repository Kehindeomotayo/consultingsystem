"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useSocket } from "@/context/SocketContext";
import gsap from "gsap";

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { connectSocket } = useSocket();
  const router = useRouter();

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:3001/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
        credentials: 'include',
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Login failed');
      }

      const { token, data } = await response.json();

      localStorage.setItem('token', token);
      console.log(token);
      console.log(data)

      localStorage.setItem('user', JSON.stringify(data.user))

      // Connect socket with the received token
      connectSocket(token);

      // Redirect based on role
      if (data.user.role === 'doctor') {
        router.push('/dashboard/doctor');
      } else {
        router.push('/dashboard/patient');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
      console.error('Login error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 px-6">
      <div
        ref={formRef}
        className="w-full max-w-md p-8 rounded-2xl bg-white/60 backdrop-blur-md shadow-2xl border border-blue-100"
      >
        <h2 className="text-3xl font-bold text-blue-900 mb-6 text-center">
          Welcome Back
        </h2>
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 my-3 rounded">
            {error}
          </div>
        )}
        <form className="space-y-5 text-black" onSubmit={handleSubmit}>
          <div>
            <label className="block text-blue-800 mb-1 font-medium">
              Email Address
            </label>
            <input
              type="email"
              className="w-full px-4 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-400 focus:outline-none"
              placeholder="you@example.com"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full bg-blue-800 hover:bg-blue-900 text-white font-semibold py-2 rounded-lg transition-all duration-300
              ${isLoading ? 'opacity-50 cursor-not-allowed' : ''
              }`}
          >
            {isLoading ? 'Signing in...' : 'Sign in'}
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
