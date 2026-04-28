"use client";

import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  const total = 5;

  useEffect(() => {
    if (!autoPlay) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, 4000);

    return () => clearInterval(timer);
  }, [autoPlay, total]); // ✅ FIXED

  const prev = () => {
    setAutoPlay(false);
    setCurrent((c) => (c - 1 + total) % total);
  };

  const next = () => {
    setAutoPlay(false);
    setCurrent((c) => (c + 1) % total);
  };

  const getTestimonial = (index) => {
    if (index === 0) {
      return {
        name: "Viezh Robert",
        location: "Warsaw, Poland",
        rating: 4.5,
        quote:
          "Wow... I am very happy to use this VPN, it turned out to be more than my expectations and so far there have been no problems. LaslesVPN always the best.",
        avatar: "/avatar1.jpg",
      };
    }

    if (index === 1) {
      return {
        name: "Yessica Christy",
        location: "Shanxi, China",
        rating: 4.5,
        quote:
          "I like it because I like to travel far and still can connect with high speed.",
        avatar: "/avatar2.webp",
      };
    }

    if (index === 2) {
      return {
        name: "Kim Young Jou",
        location: "Seoul, South Korea",
        rating: 4.5,
        quote:
          "This is very unusual for my business that currently requires a virtual private network that has high security.",
        avatar: "/avatar3.jpg",
      };
    }

    if (index === 3) {
      return {
        name: "James Wright",
        location: "New York, USA",
        rating: 5,
        quote:
          "LaslesVPN has been a game changer for my remote work setup. Fast, reliable and secure.",
        avatar: "/avatar4.webp",
      };
    }

    return {
      name: "Sofia Morales",
      location: "Madrid, Spain",
      rating: 4.5,
      quote:
        "I can finally access all my favorite content from anywhere in the world. Highly recommended!",
      avatar: "/avatar5.jpeg",
    };
  };

  const firstCard = getTestimonial(current);
  const secondCard = getTestimonial((current + 1) % total);
  const thirdCard = getTestimonial((current + 2) % total);

  return (
    <section className="bg-white dark:bg-gray-900 py-20">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="flex flex-col items-center gap-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white text-center">
            Trusted by Thousands of Happy Customers
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-center max-w-md">
            These are the stories of our customers who have joined us with great pleasure.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {[firstCard, secondCard, thirdCard].map((card, i) => (
            <div
              key={i}
              className={`flex flex-col gap-4 p-6 rounded-2xl border-2 transition-all duration-300 ${
                i === 0
                  ? "border-red-500 shadow-lg shadow-red-100 dark:shadow-red-900/20"
                  : "border-gray-200 dark:border-gray-700"
              } bg-white dark:bg-gray-800`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden">
                    <Image
                      src={card.avatar}
                      alt={card.name}
                      width={48}
                      height={48}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-bold text-sm text-gray-900 dark:text-white">
                      {card.name}
                    </p>
                    <p className="text-xs text-gray-400">{card.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                    {card.rating}
                  </span>
                  <Star size={14} className="text-yellow-400 fill-yellow-400" />
                </div>
              </div>

              <p className="text-sm text-gray-500 dark:text-gray-400">
                "{card.quote}"
              </p>
            </div>
          ))}

        </div>

        {/* Bottom */}
        <div className="flex items-center justify-between mt-10">

          {/* Dots */}
          <div className="flex gap-2">
            {[0, 1, 2, 3, 4].map((i) => (
              <button
                key={i}
                onClick={() => {
                  setAutoPlay(false);
                  setCurrent(i);
                }}
                className={`rounded-full transition-all ${
                  current === i
                    ? "w-8 h-3 bg-red-500"
                    : "w-3 h-3 bg-gray-300 hover:bg-red-300"
                }`}
              />
            ))}
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full border-2 border-red-500 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              onClick={next}
              className="w-11 h-11 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600"
            >
              <ChevronRight size={20} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}