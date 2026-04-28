"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import Image from "next/image";

export default function Pricing() {
  const [billing, setBilling] = useState("monthly");
  const [selectedPlan, setSelectedPlan] = useState(null);

  return (
    <section className="bg-white dark:bg-gray-900 py-20">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="flex flex-col items-center gap-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Choose Your Plan
          </h2>

          {/* Toggle */}
          <div className="flex gap-3 bg-gray-100 dark:bg-gray-800 p-1 rounded-full">
            <button
              onClick={() => setBilling("monthly")}
              className={`px-4 py-2 rounded-full ${
                billing === "monthly"
                  ? "bg-white dark:bg-gray-700 shadow"
                  : "text-gray-400"
              }`}
            >
              Monthly
            </button>

            <button
              onClick={() => setBilling("yearly")}
              className={`px-4 py-2 rounded-full ${
                billing === "yearly"
                  ? "bg-white dark:bg-gray-700 shadow"
                  : "text-gray-400"
              }`}
            >
              Yearly
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 items-stretch">

          {/* FREE PLAN */}
          <div className={`flex flex-col h-full p-8 rounded-2xl border-2 ${
            selectedPlan === "Free Plan"
              ? "border-red-500 shadow-xl"
              : "border-gray-200"
          }`}>
            <Image src="/plan.svg" width={100} height={100} alt="" />

            <h3 className="font-bold text-lg mt-4 mb-6">Free Plan</h3>

            <ul className="space-y-2 text-sm text-gray-500 mb-8 flex-grow">
              <li className="flex gap-2 items-center"><Check size={16}/> Unlimited Bandwitch</li>
              <li className="flex gap-2 items-center"><Check size={16}/> Encrypted Connection</li>
              <li className="flex gap-2 items-center"><Check size={16}/> No Traffic Logs</li>
              <li className="flex gap-2 items-center"><Check size={16}/> Works on All Devices</li>
            </ul>

            <div className="text-center mt-auto">
              <p className="text-2xl font-bold">Free</p>

              <button
                onClick={() => setSelectedPlan("Free Plan")}
                className={`w-full mt-4 py-2 rounded-full ${
                  selectedPlan === "Free Plan"
                    ? "bg-red-500 text-white"
                    : "border-2 border-red-500 text-red-500"
                }`}
              >
                {selectedPlan === "Free Plan" ? "Selected ✓" : "Select"}
              </button>
            </div>
          </div>

          {/* STANDARD PLAN */}
          <div className={`flex flex-col h-full p-8 rounded-2xl border-2 ${
            selectedPlan === "Standard Plan"
              ? "border-red-500 shadow-xl"
              : "border-gray-200"
          }`}>
            <Image src="/plan.svg" width={100} height={100} alt="" />

            <h3 className="font-bold text-lg mt-4 mb-6">Standard Plan</h3>

            <ul className="space-y-2 text-sm text-gray-500 mb-8 flex-grow">
              <li className="flex gap-2 items-center"><Check size={16}/> Unlimited Bandwitch</li>
              <li className="flex gap-2 items-center"><Check size={16}/> Encrypted Connection</li>
              <li className="flex gap-2 items-center"><Check size={16}/> Yes Traffic Logs</li>
              <li className="flex gap-2 items-center"><Check size={16}/> Works on All Devices</li>
              <li className="flex gap-2 items-center"><Check size={16}/> Connect Anyware</li>
            </ul>

            <div className="text-center mt-auto">
              <p className="text-2xl font-bold">
                {billing === "monthly" ? "$9" : "$90"}
              </p>

              <button
                onClick={() => setSelectedPlan("Standard Plan")}
                className={`w-full mt-4 py-2 rounded-full ${
                  selectedPlan === "Standard Plan"
                    ? "bg-red-500 text-white"
                    : "border-2 border-red-500 text-red-500"
                }`}
              >
                {selectedPlan === "Standard Plan" ? "Selected ✓" : "Select"}
              </button>
            </div>
          </div>

          {/* PREMIUM PLAN */}
          <div className={`flex flex-col h-full p-8 rounded-2xl border-2 ${
            selectedPlan === "Premium Plan"
              ? "border-red-500 shadow-xl"
              : "border-gray-200"
          }`}>
            <Image src="/plan.svg" width={100} height={100} alt="" />

            <h3 className="font-bold text-lg mt-4 mb-6">Premium Plan</h3>

            <ul className="space-y-2 text-sm text-gray-500 mb-8 flex-grow">
              <li className="flex gap-2 items-center"><Check size={16}/> Unlimited Bandwitch</li>
              <li className="flex gap-2 items-center"><Check size={16}/> Encrypted Connection</li>
              <li className="flex gap-2 items-center"><Check size={16}/> Yes Traffic Logs</li>
              <li className="flex gap-2 items-center"><Check size={16}/> Works on All Devices</li>
              <li className="flex gap-2 items-center"><Check size={16}/> Connect Anyware</li>
              <li className="flex gap-2 items-center"><Check size={16}/> Get New Features</li>
            </ul>

            <div className="text-center mt-auto">
              <p className="text-2xl font-bold">
                {billing === "monthly" ? "$12" : "$120"}
              </p>

              <button
                onClick={() => setSelectedPlan("Premium Plan")}
                className={`w-full mt-4 py-2 rounded-full ${
                  selectedPlan === "Premium Plan"
                    ? "bg-red-500 text-white"
                    : "border-2 border-red-500 text-red-500"
                }`}
              >
                {selectedPlan === "Premium Plan" ? "Selected ✓" : "Select"}
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}