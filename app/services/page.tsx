"use client";

import Image from "next/image";
import { motion, useMotionValue, useTransform } from "framer-motion";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

// -----------------------------
// Type
// -----------------------------
interface Service {
  title: string;
  desc: string;
  img: string;
  icon?: string; // optional icon for extra design
}

// -----------------------------
// Data from old site + extra details
// -----------------------------
const services: Service[] = [
  {
    title: "Residential Cleaning",
    desc: "Cleaning homes, apartments, and deep cleaning solutions. Safe, reliable, and thorough.",
    img: "/images/residential.jpg",
    icon: "/icons/home.svg",
  },
  {
    title: "Commercial Cleaning",
    desc: "Professional cleaning for offices, retail stores, and commercial spaces with high hygiene standards.",
    img: "/images/commercial.jpg",
    icon: "/icons/building.svg",
  },
  {
    title: "Mattress & Bed Cleaning",
    desc: "Deep clean mattresses and bed bases with non-toxic sanitizer for a fresh and healthy environment.",
    img: "/images/mattress.jpg",
    icon: "/icons/bed.svg",
  },
  {
    title: "Outdoor & Lawn Cleaning",
    desc: "Lawn cleaning, gardening maintenance, tree trimming, and outdoor spaces kept spotless.",
    img: "/images/outdoor.jpg",
    icon: "/icons/leaf.svg",
  },
  {
    title: "Sanitizing Services",
    desc: "Safe, non-alcohol textile sanitizers for carpets, mattresses, upholstery, and all home surfaces.",
    img: "/images/sanitizer.jpg",
    icon: "/icons/spray.svg",
  },
  {
    title: "Deep Cleaning",
    desc: "Intensive top-to-bottom cleaning for homes, offices, and commercial spaces, including hard-to-reach areas.",
    img: "/images/deep-cleaning.jpg",
    icon: "/icons/broom.svg",
  },
  {
    title: "Emergency Cleaning",
    desc: "24/7 emergency cleaning including flood clean-ups, urgent sanitation, and rapid response services.",
    img: "/images/emergency.jpg",
    icon: "/icons/alarm.svg",
  },
  {
    title: "Pressure Washing",
    desc: "High-pressure cleaning for driveways, pavements, walls, roofs, and outdoor surfaces.",
    img: "/images/pressure.jpg",
    icon: "/icons/water.svg",
  },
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

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY }}
      whileHover={{ scale: 1.05 }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 120, damping: 15, delay: index * 0.1 }}
      className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-red-600 cursor-pointer"
    >
      {/* Image */}
      <div className="relative h-56 w-full">
        <Image src={service.img} alt={service.title} fill className="object-cover" />
      </div>

      {/* Icon + Content */}
      <div className="p-6 text-center">
        {service.icon && (
          <div className="w-12 h-12 mx-auto mb-3">
            <Image src={service.icon} alt={`${service.title} icon`} width={48} height={48} />
          </div>
        )}
        <h3 className="text-xl font-bold mb-2 text-black">{service.title}</h3>
        <p className="text-gray-700">{service.desc}</p>
      </div>
    </motion.div>
  );
}

// -----------------------------
// Services Page
// -----------------------------
export default function ServicesPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white text-black">

        {/* Hero Section */}
        <section className="relative h-[50vh] md:h-[30vh] w-full bg-red-600 flex items-center justify-center text-center px-6">
          <div className="text-white max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Our <span className="text-white/90">Services</span>
            </h1>
            <p className="text-lg md:text-xl leading-relaxed">
              Explore all professional cleaning solutions offered by Star Bright Cleaning Services.
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16 px-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <ServiceCard key={service.title} service={service} index={i} />
            ))}
          </div>
        </section>

        {/* Extra Info Section */}
        <section className="py-16 px-6 max-w-7xl mx-auto bg-gray-50 text-center rounded-3xl shadow-lg">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-red-600">Why Choose Star Bright?</h2>
          <p className="text-gray-700 text-lg md:text-xl max-w-3xl mx-auto mb-4">
            Since 2014, we have been providing trusted, professional cleaning solutions for homes and businesses. Our team is trained, reliable, and equipped to handle any cleaning task efficiently.
          </p>
          <p className="text-gray-700 text-lg md:text-xl max-w-3xl mx-auto">
            We use eco-friendly products, follow strict hygiene standards, and guarantee satisfaction with every service.
          </p>
        </section>

        {/* Call to Action */}
        <section className="bg-black text-white py-16 px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Your Space Spotless?</h2>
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
