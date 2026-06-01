"use client";

import { motion } from "framer-motion";

const reviews = [
  {
    name: "Ahmed Khan",
    review:
      "Movira helped me secure my Canada PR application smoothly and professionally.",
  },
  {
    name: "Sarah",
    review:
      "The AI eligibility assessment saved me weeks of research and confusion.",
  },
  {
    name: "Ravi Patel",
    review:
      "Professional team with excellent support throughout the entire visa process.",
  },
];

export default function TrustSection() {
  return (
    <section className="relative py-24 bg-black overflow-hidden">

      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-blue-500/10 blur-[140px]" />

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">

          <p className="text-cyan-400 tracking-[0.3em] uppercase text-sm">
            Trusted Worldwide
          </p>

          <h2 className="text-5xl font-black text-white mt-4">
            Trusted By Global Applicants
          </h2>

          <p className="text-gray-400 mt-6 max-w-3xl mx-auto">
            Helping professionals, families and businesses relocate globally
            through workforce mobility, visa processing and AI-powered
            immigration intelligence.
          </p>

        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-20">

          {[
            {
              value: "5000+",
              label: "Applications",
            },
            {
              value: "98%",
              label: "Success Rate",
            },
            {
              value: "25+",
              label: "Countries",
            },
            {
              value: "24/7",
              label: "Support",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center"
            >
              <h3 className="text-4xl font-bold text-white">
                {item.value}
              </h3>

              <p className="text-gray-400 mt-3">
                {item.label}
              </p>
            </motion.div>
          ))}

        </div>

        {/* Trustpilot */}
        <div className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-white/10 rounded-[32px] p-10 mb-20 text-center">

          <div className="text-5xl mb-4">
            ⭐⭐⭐⭐⭐
          </div>

          <h3 className="text-3xl font-bold text-white">
            4.8 / 5 Trust Score
          </h3>

          <p className="text-gray-400 mt-3">
            Based on 500+ Reviews • Trustpilot Verified
          </p>

        </div>

        {/* Reviews */}
        <div className="grid lg:grid-cols-3 gap-8">

          {reviews.map((review, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8"
            >

              <div className="text-yellow-400 text-xl mb-4">
                ⭐⭐⭐⭐⭐
              </div>

              <p className="text-gray-300 leading-relaxed">
                {review.review}
              </p>

              <div className="mt-6">

                <h4 className="text-white font-semibold">
                  {review.name}
                </h4>

                <p className="text-gray-500 text-sm">
                  Verified Applicant
                </p>

              </div>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}