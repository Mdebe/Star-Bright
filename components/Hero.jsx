"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { FaPhoneAlt, FaWhatsapp, FaHome, FaBuilding, FaExclamationTriangle } from "react-icons/fa";

const slides = [
  {
    image: "/images/hero-1.jpg",
    title: "Star Bright",
    subtitle: "Cleaning Services",
  },
  {
    image: "/images/hero-2.jpg",
    title: "Residential & Commercial",
    subtitle: "Cleaning Experts",
  },
  {
    image: "/images/hero-3.jpg",
    title: "Emergency & Deep Cleaning",
    subtitle: "Available 24/7",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const red = "#DC2626";

  return (
    <>
      {/* HERO */}
      <section className="relative h-[85vh] w-full overflow-hidden">
        {/* Slides */}
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={index === 0}
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/70" />
          </div>
        ))}

        {/* Since 2014 Badge */}
        <div className="absolute top-24 left-6 z-30 bg-black border border-red-600 px-5 py-2 rounded-full">
          <span className="text-red-600 font-bold tracking-wide">
            Since 2014
          </span>
        </div>

        {/* Hero Content */}
        <div className="relative z-20 max-w-7xl mx-auto h-full flex items-center justify-center px-6 text-center">
          <div className="text-white max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              {slides[current].title}
              <br />
              <span className="text-red-600">
                {slides[current].subtitle}
              </span>
            </h1>

            <p className="mt-5 text-lg text-gray-200">
              Professional residential, commercial, deep & emergency cleaning
              services you can trust.
            </p>

            <a
              href="/contact"
              className="inline-block mt-8 px-8 py-3 rounded-md font-semibold bg-black text-red-600 border border-red-600 hover:bg-red-600 hover:text-black transition"
            >
              Get a Free Quote →
            </a>
          </div>
        </div>

        {/* Slider Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="h-3 w-3 rounded-full"
              style={{
                backgroundColor:
                  i === current ? red : "rgba(255,255,255,0.4)",
              }}
            />
          ))}
        </div>

        {/* Red Accent Bar */}
        <div className="absolute bottom-0 w-full h-10 bg-red-600 z-20" />
      </section>
{/* SERVICES ICONS */}
<section className="bg-white py-16">
  <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10 text-center">

    {/* Residential */}
    <div className="border border-red-600 p-8 rounded-lg hover:bg-black transition group">
      <FaHome className="text-red-600 text-5xl mx-auto group-hover:text-red-600" />
      <h3 className="mt-4 text-xl font-bold text-black group-hover:text-white">
        Residential Cleaning
      </h3>
      <p className="mt-2 text-gray-700 group-hover:text-gray-200">
        Homes, apartments & deep cleaning solutions.
      </p>
    </div>

    {/* Commercial */}
    <div className="border border-red-600 p-8 rounded-lg hover:bg-black transition group">
      <FaBuilding className="text-red-600 text-5xl mx-auto group-hover:text-red-600" />
      <h3 className="mt-4 text-xl font-bold text-black group-hover:text-white">
        Commercial Cleaning
      </h3>
      <p className="mt-2 text-gray-700 group-hover:text-gray-200">
        Offices, retail stores & contract cleaning.
      </p>
    </div>

    {/* Emergency */}
    <div className="border border-red-600 p-8 rounded-lg hover:bg-black transition group">
      <FaExclamationTriangle className="text-red-600 text-5xl mx-auto group-hover:text-red-600" />
      <h3 className="mt-4 text-xl font-bold text-black group-hover:text-white">
        Emergency Cleaning
      </h3>
      <p className="mt-2 text-gray-700 group-hover:text-gray-200">
        Flood damage, urgent & 24/7 clean-ups.
      </p>
    </div>

  </div>
</section>


       
    </>
  );
}
