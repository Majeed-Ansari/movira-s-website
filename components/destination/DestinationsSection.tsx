"use client";

import { motion } from "framer-motion";

const destinations = [
  {
    country: "Canada",
    flag: "🇨🇦",
    visa: "PR & Work Visa",
    time: "6–12 Months",
    demand: "Very High",
  },
  {
    country: "Australia",
    flag: "🇦🇺",
    visa: "Skilled Migration",
    time: "8–14 Months",
    demand: "High",
  },
  {
    country: "United Kingdom",
    flag: "🇬🇧",
    visa: "Skilled Worker Visa",
    time: "3–6 Months",
    demand: "High",
  },
  {
    country: "Germany",
    flag: "🇩🇪",
    visa: "EU Blue Card",
    time: "4–8 Months",
    demand: "Growing",
  },
  {
    country: "United States",
    flag: "🇺🇸",
    visa: "Work & Business Visa",
    time: "6–10 Months",
    demand: "Very High",
  },
  {
    country: "UAE",
    flag: "🇦🇪",
    visa: "Employment Visa",
    time: "2–6 Weeks",
    demand: "Fast Hiring",
  },
];

const DestinationsSection = () => {

  return (
    <section
      id="destinations"
      className="relative py-32 px-6 bg-black overflow-hidden"
    >

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-blue-500/10 blur-[120px]" />

      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-cyan-500/10 blur-[120px]" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >

          <p className="uppercase tracking-[0.3em] text-cyan-400 text-sm mb-4">
            Global Destinations
          </p>

          <h2 className="text-5xl md:text-7xl font-bold text-white">
            Explore Immigration Pathways
          </h2>

          <p className="text-gray-400 mt-8 max-w-3xl mx-auto text-lg leading-relaxed">
            Discover high-demand global destinations offering work opportunities,
            permanent residency and workforce mobility programs.
          </p>

        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

          {destinations.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
                scale: 1.02,
              }}
              className="group relative bg-white/5 border border-white/10 backdrop-blur-2xl rounded-[35px] p-8 overflow-hidden transition duration-500"
            >

              {/* Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-cyan-500/0 group-hover:from-blue-500/10 group-hover:to-cyan-500/10 transition duration-500" />

              {/* Top */}
              <div className="relative z-10 flex items-center justify-between mb-8">

                <div className="text-6xl">
                  {item.flag}
                </div>

                <div className="w-4 h-4 rounded-full bg-cyan-400 animate-pulse" />

              </div>

              {/* Country */}
              <h3 className="relative z-10 text-3xl font-bold text-white mb-6">

                {item.country}

              </h3>

              {/* Info */}
              <div className="relative z-10 space-y-5">

                <div className="bg-black/40 border border-white/10 rounded-2xl p-4">

                  <p className="text-gray-400 text-sm">
                    Visa Pathway
                  </p>

                  <h4 className="text-white font-semibold mt-2">
                    {item.visa}
                  </h4>

                </div>

                <div className="grid grid-cols-2 gap-4">

                  <div className="bg-black/40 border border-white/10 rounded-2xl p-4">

                    <p className="text-gray-400 text-sm">
                      Timeline
                    </p>

                    <h4 className="text-white font-semibold mt-2">
                      {item.time}
                    </h4>

                  </div>

                  <div className="bg-black/40 border border-white/10 rounded-2xl p-4">

                    <p className="text-gray-400 text-sm">
                      Demand
                    </p>

                    <h4 className="text-cyan-400 font-semibold mt-2">
                      {item.demand}
                    </h4>

                  </div>

                </div>

              </div>

              {/* Button */}
              <button className="relative z-10 mt-8 w-full py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-400 font-semibold text-white hover:scale-[1.02] transition duration-300">

                Explore Pathway

              </button>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default DestinationsSection;