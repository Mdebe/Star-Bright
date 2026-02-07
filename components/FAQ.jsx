"use client"; // MUST be first line

import { useState } from "react";

const faqItems = [
  {
    question: "What services does Star Bright Cleaning Services offer?",
    answer:
      "We provide professional residential, commercial, deep cleaning, emergency cleaning, pressure washing, and sanitizing services for homes and offices.",
  },
  {
    question: "How can I book a cleaning service?",
    answer:
      "Booking is easy! Fill out our online booking form or contact us directly via WhatsApp or phone for a quick response.",
  },
  {
    question: "Are your cleaners trained and insured?",
    answer:
      "Yes! All our staff are trained, background-checked, and insured to provide safe and reliable cleaning services.",
  },
  {
    question: "Do you offer 24/7 emergency cleaning?",
    answer:
      "Absolutely! Our emergency cleaning team is available around the clock to handle urgent situations like floods, spills, and post-construction cleaning.",
  },
  {
    question: "Which areas do you serve?",
    answer:
      "We cover residential and commercial clients across major cities and surrounding areas. Contact us to confirm availability for your location.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleIndex = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="bg-gray-50 py-20 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <h3 className="text-4xl font-bold text-black">Frequently Asked Questions</h3>
        <p className="text-gray-600 mt-2 text-lg">
          Everything you need to know about Star Bright services
        </p>

        <div className="mt-12 space-y-4">
          {faqItems.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => toggleIndex(index)}
                className="w-full text-left px-6 py-4 flex justify-between items-center font-semibold text-black focus:outline-none"
              >
                {item.question}
                <span
                  className={`transform transition-transform ${
                    openIndex === index ? "rotate-45" : "rotate-0"
                  }`}
                >
                  +
                </span>
              </button>

              <div
                className={`px-6 pb-4 text-gray-700 text-sm transition-all duration-300 ${
                  openIndex === index
                    ? "max-h-96 opacity-100"
                    : "max-h-0 opacity-0 overflow-hidden"
                }`}
              >
                {item.answer}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
