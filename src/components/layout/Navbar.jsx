"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-gray-900 shadow-sm">
      
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-3 md:py-4 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center">
          <Link href="/">
            <Image
              src="/Logo.svg"
              alt="LaslesVPN"
              width={120}
              height={64}
              className="w-[90px] md:w-[120px] h-auto"
            />
          </Link>
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-6">
          <li><Link href="#about" className="text-sm text-gray-500 dark:text-gray-400 hover:text-red-500">About</Link></li>
          <li><Link href="#features" className="text-sm text-gray-500 dark:text-gray-400 hover:text-red-500">Features</Link></li>
          <li><Link href="#pricing" className="text-sm text-gray-500 dark:text-gray-400 hover:text-red-500">Pricing</Link></li>
          <li><Link href="#testimonials" className="text-sm text-gray-500 dark:text-gray-400 hover:text-red-500">Testimonials</Link></li>
          <li><Link href="#faq" className="text-sm text-gray-500 dark:text-gray-400 hover:text-red-500">Help</Link></li>
        </ul>

        {/* Right Side */}
        <div className="hidden md:flex items-center gap-4">
          <button className="w-8 h-8 md:w-9 md:h-9 rounded-full flex items-center justify-center bg-gray-100 dark:bg-gray-800">
            ☀️
          </button>

          {/* Sign In */}
          <button className="text-sm text-gray-500 dark:text-gray-400  hover:text-red-500">
            Sign In
          </button>

          {/* Sign Up (no highlight) */}
          <button className="text-sm text-gray-500 dark:text-gray-400  hover:text-red-500">
            Sign Up
          </button>
        </div>

        {/* Mobile Right Side */}
        <div className="md:hidden flex items-center gap-2">
          <button className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
            ☀️
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex flex-col gap-1.5 p-2"
          >
            <span className={`block w-5 h-0.5 bg-gray-700 dark:bg-gray-200 transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-5 h-0.5 bg-gray-700 dark:bg-gray-200 transition-all ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-0.5 bg-gray-700 dark:bg-gray-200 transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        } bg-white dark:bg-gray-900 border-t`}
      >
        <ul className="flex flex-col px-4 py-4 gap-4">
          <li><button className="text-sm text-gray-500 dark:text-gray-400 hover:text-red-500">About</button></li>
          <li><button className="text-sm text-gray-500 dark:text-gray-400 hover:text-red-500">Features</button></li>
          <li><button className="text-sm text-gray-500 dark:text-gray-400 hover:text-red-500">Pricing</button></li>
          <li><button className="text-sm text-gray-500 dark:text-gray-400 hover:text-red-500">Testimonials</button></li>
          <li><button className="text-sm text-gray-500 dark:text-gray-400 hover:text-red-500">Help</button></li>

          <li className="flex flex-col gap-2 pt-2">
            <button className="text-sm text-gray-500 dark:text-gray-400 hover:text-red-500">
              Sign In
            </button>
            <button className="text-sm text-gray-500 dark:text-gray-400 hover:text-red-500">
              Sign Up
            </button>
          </li>
        </ul>
      </div>

    </nav>
  );
}