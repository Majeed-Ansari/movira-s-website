"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7 }}
      className="fixed top-0 left-0 w-full z-50 border-b border-white/10 bg-black/70 backdrop-blur-2xl"
    >
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3">

          <Image
            src="/logos/movira.png"
            alt="Movira-S"
            width={50}
            height={50}
            className="object-contain"
          />

          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Movira-S
            </h1>

            <p className="text-[10px] tracking-[0.25em] text-gray-400 uppercase">
              Workforce Mobility
            </p>
          </div>

        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-10 text-base text-gray-300">

          <a href="/">Home</a>

          <a href="/services">Services</a>

          <a href="/about">About</a>

          <a href="#ai">AI Assessment</a>

          <a href="#contact">Contact</a>

        </div>

        {/* CTA Button */}
        <a
          href="#contact"
          className="hidden lg:flex items-center justify-center bg-gradient-to-r from-blue-500 to-cyan-400 px-8 py-3 rounded-full font-medium hover:scale-105 transition"
        >
          Apply Now
        </a>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-white"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-black border-t border-white/10">

          <div className="flex flex-col py-6">

            <a
              href="/"
              className="px-6 py-4 text-white border-b border-white/5"
            >
              Home
            </a>

            <a
              href="/services"
              className="px-6 py-4 text-white border-b border-white/5"
            >
              Services
            </a>

            <a
              href="/about"
              className="px-6 py-4 text-white border-b border-white/5"
            >
              About
            </a>

            <a
              href="#ai"
              className="px-6 py-4 text-white border-b border-white/5"
            >
              AI Assessment
            </a>

            <a
              href="#contact"
              className="px-6 py-4 text-white"
            >
              Contact
            </a>

            <div className="px-6 pt-5">

              <a
                href="#contact"
                className="flex justify-center bg-gradient-to-r from-blue-500 to-cyan-400 py-4 rounded-full font-medium"
              >
                Apply Now
              </a>

            </div>

          </div>

        </div>
      )}
    </motion.nav>
  );
};

export default Navbar;