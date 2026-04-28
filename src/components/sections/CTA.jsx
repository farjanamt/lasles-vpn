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
    <section className="relative z-20 -mb-24 mt-32">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white flex flex-col md:flex-row items-center justify-between gap-8 border border-gray-200 rounded-2xl px-8 md:px-12 py-10 shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
          <div className="text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 leading-snug">
              Subscribe Now for <br /> Get Special Features!
            </h2>

            <p className="text-gray-400 text-sm mt-2">
              Let's subscribe with us and find the fun.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
            <div className="w-full sm:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                className={`px-6 py-4 rounded-full border text-sm outline-none w-full sm:w-80 bg-white text-gray-900 placeholder-gray-400 ${
                  error ? "border-red-500" : "border-gray-200"
                }`}
              />

              {error && (
                <p className="text-red-500 text-xs mt-2 pl-4">{error}</p>
              )}
            </div>

            <Button
              onClick={handleSubmit}
              className="px-10 py-4 rounded-full bg-red-500 hover:bg-red-600 text-white font-semibold shadow-[0_15px_30px_rgba(239,68,68,0.35)] whitespace-nowrap"
            >
              Subscribe Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}