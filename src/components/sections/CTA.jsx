"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";

export default function CTA() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const validate = (value) => {
    if (!value) return "Email is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
      return "Enter a valid email.";
    return "";
  };

  const handleSubmit = () => {
    const err = validate(email);
    if (err) return setError(err);

    alert("Subscribed!");
    setEmail("");
  };

  return (
    <section className="relative z-20 -mb-20 mt-8">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        
        <div className="bg-white flex flex-col md:flex-row items-center justify-between gap-6 border border-gray-200 rounded-2xl px-6 md:px-12 py-8 md:py-10 shadow-[0_20px_60px_rgba(0,0,0,0.12)]">

          {/* LEFT */}
          <div className="text-center md:text-left">
            <h2 className="text-xl md:text-3xl font-bold text-gray-900 leading-snug">
              Subscribe Now for <br /> Get Special Features!
            </h2>

            <p className="text-gray-400 text-sm mt-2">
              Let's subscribe with us and find the fun.
            </p>
          </div>

          {/* RIGHT */}
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">

            {/* INPUT */}
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              className={`w-full sm:w-72 px-5 py-3 rounded-full border text-sm outline-none bg-white text-gray-900 placeholder-gray-400 ${
                error ? "border-red-500" : "border-gray-200"
              }`}
            />

            {/* BUTTON */}
            <Button
              onClick={handleSubmit}
              className="w-full sm:w-auto px-8 py-3 rounded-full bg-red-500 hover:bg-red-600 text-white font-semibold shadow-[0_15px_30px_rgba(239,68,68,0.35)] whitespace-nowrap"
            >
              Subscribe Now
            </Button>

          </div>

          {/* ERROR */}
          {error && (
            <p className="text-red-500 text-xs text-center md:text-right w-full">
              {error}
            </p>
          )}

        </div>
      </div>
    </section>
  );
}