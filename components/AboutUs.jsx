"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const aboutImages = [
  "/images/about-us-1.jpg",
  "/images/about-us-2.jpg",
  "/images/about-us-3.jpg",
];

export default function AboutUsSlider() {
  const [current, setCurrent] = useState(0);
  const accentColor = "#DC2626"; // red brand color

  // Slide timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % aboutImages.length);
    }, 5000); // 5 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="about" className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-14">

        {/* Left Image Slider */}
        <motion.div
          className="md:w-1/2 relative h-[380px] w-full rounded-3xl overflow-hidden shadow-xl"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {aboutImages.map((img, index) => (
            <motion.div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === current ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={img}
                alt={`About Image ${index + 1}`}
                fill
                className="object-cover"
                priority={index === 0}
              />
            </motion.div>
          ))}

          {/* Optional Overlay */}
          <div className="absolute inset-0 bg-black/20 rounded-3xl" />
        </motion.div>

        {/* Right Content */}
        <motion.div
          className="md:w-1/2 text-center md:text-left"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <h3 className="text-4xl md:text-5xl font-bold text-black">
            About <span style={{ color: accentColor }}>Star Bright</span>
          </h3>

          <p className="mt-6 text-lg leading-relaxed text-gray-700">
            Star Bright Cleaning Services is a trusted, professional cleaning
            company committed to delivering high-quality residential and
            commercial cleaning solutions.
          </p>

          <p className="mt-4 text-lg leading-relaxed text-gray-700">
            We pride ourselves on reliability, attention to detail, and a
            friendly team that ensures every space we clean is left fresh,
            hygienic, and welcoming.
          </p>

          <p className="mt-4 text-lg leading-relaxed text-gray-700">
            Our mission is simple — to provide affordable, dependable cleaning
            services that give our clients peace of mind and more time to focus
            on what matters most.
          </p>
        </motion.div>
      </div>

      {/* Slider Dots */}
      <div className="flex justify-center mt-6 gap-3">
        {aboutImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full transition ${
              i === current ? "bg-red-600" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
