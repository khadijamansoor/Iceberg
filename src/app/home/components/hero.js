"use client";
import { useState } from "react";

export default function Hero() {
  const [email, setEmail] = useState("");

  return (
    <section
      className="relative h-screen flex items-center justify-center text-center text-white"
      style={{
        backgroundImage: "url('/assets/home/hero.webp')", // replace with your image in /public
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Black Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 max-w-2xl px-4">
        <h1 className="text-5xl font-bold drop-shadow-lg">
          Welcome to Our Platform
        </h1>
        <p className="mt-4 text-lg text-gray-200 drop-shadow-md">
          Join us and explore amazing opportunities tailored for you.
        </p>

        {/* Email Form */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-4 py-3 rounded-xl w-full sm:w-80 bg-black/60 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#FF00FF]"
          />
          <button className="bg-[#FF00FF] text-white px-6 py-3 rounded-xl font-semibold hover:bg-white hover:text-[#FF00FF] border-2 border-[#FF00FF] transition duration-300">
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
}
