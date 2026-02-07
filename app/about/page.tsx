"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useTransform } from "framer-motion";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

// -----------------------------
// Types
// -----------------------------
interface Service {
  title: string;
  desc: string;
  img: string;
}

interface WhyUsItem {
  title: string;
  desc: string;
}

// -----------------------------
// Data
// -----------------------------
const servicesData: Service[] = [
  { title: "Residential Cleaning", desc: "Expert home cleaning, tailored to your needs.", img: "/images/residential.jpg" },
  { title: "Commercial Cleaning", desc: "Professional cleaning for offices and businesses.", img: "/images/commercial.jpg" },
  { title: "Outdoor & Lawn", desc: "Lawn cleaning, gardening, and outdoor maintenance.", img: "/images/outdoor.jpg" },
];

const whyUsData: WhyUsItem[] = [
  { title: "Trusted Professionals", desc: "Our team is trained, background-checked, and reliable." },
  { title: "Affordable Pricing", desc: "Competitive rates without compromising quality." },
  { title: "Flexible Scheduling", desc: "We work around your schedule for convenience." },
];

const aboutImages: string[] = [
  "/images/about-us-1.jpg",
  "/images/about-us-2.jpg",
  "/images/about-us-3.jpg",
];

// -----------------------------
// Service Card Component
// -----------------------------
function ServiceCard({ service, index }: { service: Service; index: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement, MouseEvent>) {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const red = "#DC2626";

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY }}
      whileHover={{ scale: 1.05 }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 120, damping: 15, duration: 0.6, delay: index * 0.2 }}
      className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-red-600 cursor-pointer"
    >
      <div className="relative h-56 w-full">
        <Image src={service.img} alt={service.title} fill className="object-cover" />
      </div>
      <div className="p-6 text-center">
        <h3 className="text-xl font-bold mb-2">
          <span className="text-black">{service.title.split(" ")[0]}</span>{" "}
          <span style={{ color: red }}>{service.title.split(" ")[1]}</span>
        </h3>
        <p className="text-gray-700">{service.desc}</p>
      </div>
    </motion.div>
  );
}

// -----------------------------
// About Us Page
// -----------------------------
export default function AboutUsPage() {
  const [currentSlide, setCurrentSlide] = useState<number>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % aboutImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const red = "#DC2626";

  return (
    <>
      <Navbar />

      <main className="bg-white text-black">

        {/* Hero Section */}
        <section className="relative h-[60vh] md:h-[40vh] w-full bg-red-600 flex items-center justify-center text-center px-6">
          <div className="text-white max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              About <span className="text-white/90">Star Bright</span>
            </h1>
            <p className="text-lg md:text-xl leading-relaxed">
              Delivering trusted, professional cleaning solutions for residential, commercial, and outdoor spaces.
            </p>
          </div>
        </section>

        {/* About Slider Section */}
        <section className="py-16 px-6 md:px-12 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">

            {/* Left Image Slider */}
            <motion.div
              className="relative h-80 w-full rounded-3xl overflow-hidden shadow-lg"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {aboutImages.map((img, idx) => (
                <motion.div
                  key={idx}
                  className={`absolute inset-0 transition-opacity duration-1000 ${
                    idx === currentSlide ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Image src={img} alt={`About Image ${idx + 1}`} fill className="object-cover" />
                </motion.div>
              ))}
              <div className="absolute inset-0 bg-black/20 rounded-3xl" />
            </motion.div>

            {/* Right Content */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: red }}>
                Our Mission
              </h2>
              <p className="text-gray-700 mb-4 text-lg leading-relaxed">
                Our mission is to provide professional, reliable, and affordable cleaning services that make every space safe, hygienic, and welcoming.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                We focus on attention to detail, excellent customer service, and creating a cleaning experience you can trust.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Services Section */}
        <section className="bg-gray-50 py-16 px-6 max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12" style={{ color: red }}>Our Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {servicesData.map((service, i) => (
              <ServiceCard key={service.title} service={service} index={i} />
            ))}
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-16 px-6 max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12" style={{ color: red }}>Why Choose Us</h2>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {whyUsData.map((item, i) => (
              <motion.div
                key={i}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
              >
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-700">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-black text-white py-16 px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready for a Spotless Space?</h2>
          <p className="mb-8 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            Contact Star Bright Cleaning Services today to schedule your cleaning appointment!
          </p>
          <a
            href="#contact"
            className="inline-block bg-red-600 text-white font-semibold px-8 py-3 rounded-full shadow-lg hover:opacity-90 transition"
          >
            Book a Cleaning
          </a>
        </section>

      </main>

      <Footer />
    </>
  );
}
