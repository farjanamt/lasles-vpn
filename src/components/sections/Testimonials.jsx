"use client";

import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

import "swiper/css";

export default function Testimonials() {
  const swiperRef = useRef(null);
  const [current, setCurrent] = useState(0);

  const reviews = [
    {
      name: "Viezh Robert",
      location: "Warsaw, Poland",
      rating: 4.5,
      quote: "Wow... I am very happy to use this VPN.",
      avatar: "/avatar1.jpg",
    },
    {
      name: "Yessica Christy",
      location: "Shanxi, China",
      rating: 4.5,
      quote: "I like it because I like to travel far.",
      avatar: "/avatar2.webp",
    },
    {
      name: "Kim Young Jou",
      location: "Seoul, South Korea",
      rating: 4.5,
      quote: "This is very unusual for my business.",
      avatar: "/avatar3.jpg",
    },
    {
      name: "James Wright",
      location: "New York, USA",
      rating: 5,
      quote: "Game changer for my remote work setup.",
      avatar: "/avatar4.webp",
    },
    {
      name: "Sofia Morales",
      location: "Madrid, Spain",
      rating: 4.5,
      quote: "Highly recommended!",
      avatar: "/avatar5.jpeg",
    },
  ];

  return (
    <section className="bg-white pt-10 pb-2">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">
            Trusted by Thousands of Happy Customers
          </h2>
          <p className="text-gray-500 mt-3">
            These are the stories of our customers.
          </p>
        </div>

        <Swiper
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          onSlideChange={(swiper) => setCurrent(swiper.realIndex)}
          slidesPerView={1}
          spaceBetween={24}
          speed={700}
          loop={true}
          grabCursor={true}
          breakpoints={{
            768: {
              slidesPerView: 3,
              spaceBetween: 24,
            },
          }}
        >
          {reviews.map((card, i) => (
            <SwiperSlide key={i} className="h-auto">
              <div
                className={`min-h-[210px] h-full p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${
                  i === current
                    ? "border-red-500 shadow-lg"
                    : "border-gray-200"
                }`}
              >
                <div className="flex justify-between mb-4">
                  <div className="flex gap-3">
                    <Image
                      src={card.avatar}
                      width={48}
                      height={48}
                      alt={card.name}
                      className="rounded-full object-cover w-12 h-12"
                    />

                    <div>
                      <p className="font-bold text-sm">{card.name}</p>
                      <p className="text-xs text-gray-400">{card.location}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 text-sm">
                    {card.rating}
                    <Star
                      size={14}
                      className="text-yellow-400 fill-yellow-400"
                    />
                  </div>
                </div>

                <p className="text-sm text-gray-500 leading-relaxed">
                  "{card.quote}"
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="flex justify-between items-center mt-8">
          <div className="flex gap-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  swiperRef.current?.slideToLoop(i);
                  setCurrent(i);
                }}
                className={`rounded-full transition-all ${
                  current === i
                    ? "w-8 h-3 bg-red-500"
                    : "w-3 h-3 bg-gray-300"
                }`}
              />
            ))}
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              className="w-10 h-10 border border-red-500 text-red-500 rounded-full flex items-center justify-center"
            >
              <ChevronLeft />
            </button>

            <button
              onClick={() => swiperRef.current?.slideNext()}
              className="w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center"
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}