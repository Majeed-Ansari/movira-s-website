"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const AIEligibility = () => {

  const [loading, setLoading] = useState(false);

  const [result, setResult] = useState("");

  const handleCheck = async () => {

    setLoading(true);

    setTimeout(() => {

      setResult(`
Eligibility Score: High

Recommended Pathway:
• Canada Express Entry
• Australia Skilled Migration

AI Insights:
• Strong work experience profile
• High global workforce demand
• Excellent relocation potential

Estimated Processing Timeline:
6–12 Months

Suggested Next Step:
Book consultation with Movira-S experts.
      `);

      setLoading(false);

    }, 2500);
  };

  return (
    <section
      id="ai"
      className="relative py-32 px-6 bg-black overflow-hidden"
    >

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-blue-500/10 blur-[120px]" />

      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-cyan-500/10 blur-[120px]" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >

          <p className="uppercase tracking-[0.3em] text-cyan-400 text-sm mb-4">
            AI Immigration Intelligence
          </p>

          <h2 className="text-5xl md:text-7xl font-bold text-white">
            AI Eligibility Checker
          </h2>

          <p className="text-gray-400 mt-8 max-w-3xl mx-auto text-lg leading-relaxed">
            Analyze immigration opportunities, visa pathways and workforce
            mobility eligibility using AI-powered intelligence.
          </p>

        </motion.div>

        {/* Main Card */}
        <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-[40px] p-10">

          {/* Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <select className="bg-black/40 border border-white/10 rounded-2xl px-6 py-5 outline-none text-white">

              <option>Select Destination</option>

              <option>Canada</option>

              <option>Australia</option>

              <option>United Kingdom</option>

              <option>Germany</option>

              <option>United States</option>

              <option>UAE</option>

            </select>

            <select className="bg-black/40 border border-white/10 rounded-2xl px-6 py-5 outline-none text-white">

              <option>Visa Type</option>

              <option>Work Visa</option>

              <option>PR</option>

              <option>Business Visa</option>

              <option>Tourist Visa</option>

            </select>

            <select className="bg-black/40 border border-white/10 rounded-2xl px-6 py-5 outline-none text-white">

              <option>Experience Level</option>

              <option>0–2 Years</option>

              <option>3–5 Years</option>

              <option>5+ Years</option>

            </select>

            <select className="bg-black/40 border border-white/10 rounded-2xl px-6 py-5 outline-none text-white">

              <option>Education</option>

              <option>Diploma</option>

              <option>Bachelor Degree</option>

              <option>Masters Degree</option>

            </select>

          </div>

          {/* Button */}
          <button
            onClick={handleCheck}
            className="mt-8 w-full py-5 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-400 font-semibold text-lg text-white hover:scale-[1.01] transition duration-300"
          >

            {loading
              ? "Analyzing Eligibility..."
              : "Generate AI Assessment"}

          </button>

          {/* Results */}
          {result && (

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-10 bg-black/40 border border-white/10 rounded-[30px] p-8"
            >

              <h3 className="text-3xl font-bold text-white mb-6">
                AI Immigration Report
              </h3>

              <pre className="whitespace-pre-wrap text-gray-300 leading-relaxed text-lg">

                {result}

              </pre>

            </motion.div>

          )}

        </div>

      </div>

    </section>
  );
};

export default AIEligibility;