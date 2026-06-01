"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const heroSlides = [
  {
    title: "Move Your Career Globally",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop",
  },
  {
    title: "Your Path To Global Opportunities",
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "Build Your Future Abroad",
    image:
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "Fly With Confidence Worldwide",
    image:
      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=2035&auto=format&fit=crop",
  },
  {
    title: "Work Where The World Is Growing",
    image:
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=2070&auto=format&fit=crop",
  },
];

const visaTicker = [
  "Canada PR • High Eligibility",
  "Australia Work Visa • Open",
  "UK Skilled Worker • Fast Track",
  "Germany Opportunity Card • Active",
  "UAE Workforce Mobility • Available",
];

export default function Hero() {
  const [slide, setSlide] = useState(0);
  const [ticker, setTicker] = useState(0);

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setSlide((prev) =>
        prev === heroSlides.length - 1 ? 0 : prev + 1
      );
    }, 3000);

    return () => clearInterval(slideInterval);
  }, []);

  useEffect(() => {
    const tickerInterval = setInterval(() => {
      setTicker((prev) =>
        prev === visaTicker.length - 1 ? 0 : prev + 1
      );
    }, 1500);

    return () => clearInterval(tickerInterval);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden pt-24">

      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-1000"
        style={{
          backgroundImage: `url(${heroSlides[slide].image})`,
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/75" />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-950/80 via-black/70 to-black/80" />

      <div className="relative z-10 min-h-[calc(100vh-96px)] flex items-center">

        <div className="max-w-7xl mx-auto px-6 w-full">

          {/* Tag */}
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl mb-8">

            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />

            <span className="text-sm uppercase tracking-[0.2em] text-gray-300">
              AI Workforce Mobility Ecosystem
            </span>

          </div>

          {/* Hero Title */}
          <motion.div
            key={slide}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white max-w-5xl leading-tight">

              {heroSlides[slide].title}

            </h1>

          </motion.div>

          {/* Description */}
          <p className="mt-8 text-lg sm:text-xl text-gray-300 max-w-3xl leading-relaxed">

            AI-powered immigration, workforce mobility and global visa
            solutions helping professionals, enterprises and families
            relocate worldwide with confidence, speed and trust.

          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row gap-5">

            <a
              href="#ai"
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-semibold hover:scale-105 transition"
            >
              Check AI Eligibility
            </a>

            <a
              href="#contact"
              className="px-8 py-4 rounded-2xl border border-white/10 bg-white/5 text-white font-semibold hover:bg-white/10 transition"
            >
              Book Consultation
            </a>

          </div>

          {/* AI Ticker */}
          <div className="mt-10 max-w-xl">

            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-xl">

              <p className="text-cyan-400 text-xs uppercase tracking-[0.3em] mb-2">
                AI Visa Intelligence
              </p>

              <motion.p
                key={ticker}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="text-white font-medium"
              >
                {visaTicker[ticker]}
              </motion.p>

            </div>

          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-5 max-w-4xl">

            {[
              { number: "5000+", label: "Applications" },
              { number: "98%", label: "Success Rate" },
              { number: "25+", label: "Countries" },
              { number: "24/7", label: "Support" },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-xl"
              >
                <h3 className="text-3xl font-bold text-white">
                  {item.number}
                </h3>

                <p className="text-gray-400 mt-2 text-sm">
                  {item.label}
                </p>
              </div>
            ))}

          </div>

        </div>

      </div>

    </section>
  );
}