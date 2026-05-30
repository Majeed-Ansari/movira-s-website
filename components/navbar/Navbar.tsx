"use client";

import Link from "next/link";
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
      className="fixed top-0 w-full z-50 border-b border-white/10 bg-black/40 backdrop-blur-2xl"
    >

      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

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
        <div className="hidden lg:flex items-center gap-10 text-sm text-gray-300">

          <a href="/">Home</a>

          <a href="#services">
            Services
          </a>

          <a href="#destinations">
            Destinations
          </a>

          <a href="#ai">
            AI Eligibility
          </a>

          <a href="#contact">
            Contact
          </a>

        </div>

        {/* Desktop Button */}
        <a
          href="#contact"
          className="hidden lg:flex bg-gradient-to-r from-blue-500 to-cyan-400 px-6 py-3 rounded-full text-sm font-medium hover:scale-105 transition duration-300"
        >
          Apply Now
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>

      </div>

      {/* Mobile Menu */}
      {open && (

        <div className="lg:hidden bg-black/95 border-t border-white/10 px-6 py-8 space-y-6 text-gray-300">

          <a href="/">Home</a><br />

          <a href="#services">
            Services
          </a><br />

          <a href="#destinations">
            Destinations
          </a><br />

          <a href="#ai">
            AI Eligibility
          </a><br />

          <a href="#contact">
            Contact
          </a><br />

          <a
            href="#contact"
            className="mt-4 w-full flex items-center justify-center bg-gradient-to-r from-blue-500 to-cyan-400 py-4 rounded-full"
          >
            Apply Now
          </a>

        </div>

      )}

    </motion.nav>
  );
};

export default Navbar;