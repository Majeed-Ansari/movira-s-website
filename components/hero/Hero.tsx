"use client";

import { motion } from "framer-motion";

const Hero = () => {

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-40 bg-black">

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-500/20 blur-[150px]" />

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/20 blur-[150px]" />

      {/* Floating Glow Circles */}
      <div className="absolute top-40 left-20 w-4 h-4 rounded-full bg-cyan-400 blur-sm animate-pulse" />

      <div className="absolute bottom-32 right-24 w-5 h-5 rounded-full bg-blue-500 blur-sm animate-pulse" />

      <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >

          {/* Tag */}
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl mb-8">

            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />

            <span className="text-sm tracking-[0.2em] uppercase text-gray-300">
              AI Workforce Mobility Ecosystem
            </span>

          </div>

          {/* Heading */}
          <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black leading-tight">

            <span className="text-white">
              Move Your
            </span>

            <br />

            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Career
            </span>

            <br />

            <span className="text-white">
              Globally
            </span>

          </h1>

          {/* Description */}
          <p className="mt-8 text-xl text-gray-400 leading-relaxed max-w-2xl">

            AI-powered immigration, workforce mobility and visa solutions
            helping professionals, enterprises and families relocate globally
            with intelligence, speed and trust.

          </p>

          {/* Buttons */}
          <div className="mt-12 flex flex-col sm:flex-row gap-6">

            <a
              href="#ai"
              className="px-8 py-5 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-semibold text-lg hover:scale-105 transition duration-300 text-center"
            >
              Check AI Eligibility
            </a>

            <a
              href="#contact"
              className="px-8 py-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl text-white font-semibold text-lg hover:bg-white/10 transition duration-300 text-center"
            >
              Book Consultation
            </a>

          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6">

            {[
              {
                number: "5000+",
                label: "Applications",
              },
              {
                number: "98%",
                label: "Success Rate",
              },
              {
                number: "25+",
                label: "Countries",
              },
              {
                number: "24/7",
                label: "Support",
              },
            ].map((item, index) => (

              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl"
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

        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative"
        >

          {/* Main Glass Card */}
          <div className="relative bg-white/5 border border-white/10 backdrop-blur-2xl rounded-[40px] p-10 overflow-hidden">

            {/* Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10" />

            {/* Top */}
            <div className="relative z-10">

              <div className="flex items-center justify-between mb-8">

                <div>
                  <p className="text-gray-400 text-sm">
                    AI Eligibility Engine
                  </p>

                  <h3 className="text-3xl font-bold text-white mt-2">
                    Visa Intelligence
                  </h3>
                </div>

                <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-400 flex items-center justify-center text-2xl">
                  🌍
                </div>

              </div>

              {/* Cards */}
              <div className="space-y-5">

                {[
                  {
                    title: "Canada PR",
                    status: "High Eligibility",
                  },
                  {
                    title: "Australia Work Visa",
                    status: "Processing Available",
                  },
                  {
                    title: "UK Skilled Worker",
                    status: "Fast Track",
                  },
                ].map((item, index) => (

                  <div
                    key={index}
                    className="bg-black/40 border border-white/10 rounded-2xl p-5 flex items-center justify-between"
                  >

                    <div>
                      <h4 className="text-white font-semibold">
                        {item.title}
                      </h4>

                      <p className="text-gray-400 text-sm mt-1">
                        {item.status}
                      </p>
                    </div>

                    <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse" />

                  </div>

                ))}

              </div>

              {/* Bottom */}
              <div className="mt-8 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-white/10 rounded-3xl p-6">

                <p className="text-gray-300 text-sm">
                  AI Recommendation
                </p>

                <h4 className="text-white text-xl font-bold mt-2">
                  Best Match: Canada Express Entry
                </h4>

                <p className="text-gray-400 mt-3 leading-relaxed">
                  Based on your profile, experience and global workforce demand,
                  Canada currently offers the highest migration opportunity.
                </p>

              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default Hero;