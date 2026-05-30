"use client";

import { motion } from "framer-motion";

const features = [
  {
    title: "AI-Powered Eligibility",
    description:
      "Advanced AI systems analyzing immigration pathways, visa opportunities and workforce demand.",
    icon: "🤖",
  },
  {
    title: "Global Mobility Experts",
    description:
      "Strategic immigration and workforce support across major international destinations.",
    icon: "🌍",
  },
  {
    title: "Fast Processing Support",
    description:
      "Streamlined workflows helping applicants reduce delays and improve processing efficiency.",
    icon: "⚡",
  },
  {
    title: "Trusted Guidance",
    description:
      "Professional consultation and personalized relocation support for individuals and enterprises.",
    icon: "🛡️",
  },
];

const WhyChoose = () => {

  return (
    <section className="relative py-32 px-6 bg-[#050816] overflow-hidden">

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
            Why Choose Us
          </p>

          <h2 className="text-5xl md:text-7xl font-bold text-white">
            Why Choose Movira-S
          </h2>

          <p className="text-gray-400 mt-8 max-w-3xl mx-auto text-lg leading-relaxed">
            Combining AI intelligence, global workforce expertise and
            modern immigration workflows to simplify international mobility.
          </p>

        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">

          {features.map((feature, index) => (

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
                y: -8,
                scale: 1.02,
              }}
              className="group relative bg-white/5 border border-white/10 backdrop-blur-2xl rounded-[35px] p-8 overflow-hidden transition duration-500"
            >

              {/* Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-cyan-500/0 group-hover:from-blue-500/10 group-hover:to-cyan-500/10 transition duration-500" />

              {/* Icon */}
              <div className="relative z-10 w-20 h-20 rounded-3xl bg-gradient-to-r from-blue-500 to-cyan-400 flex items-center justify-center text-4xl mb-8 shadow-2xl shadow-cyan-500/20">

                {feature.icon}

              </div>

              {/* Title */}
              <h3 className="relative z-10 text-2xl font-bold text-white mb-5">

                {feature.title}

              </h3>

              {/* Description */}
              <p className="relative z-10 text-gray-400 leading-relaxed">

                {feature.description}

              </p>

            </motion.div>

          ))}

        </div>

        {/* Bottom Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">

          {[
            {
              number: "98%",
              label: "Success Rate",
            },
            {
              number: "25+",
              label: "Countries",
            },
            {
              number: "5000+",
              label: "Applications",
            },
            {
              number: "24/7",
              label: "Support",
            },
          ].map((item, index) => (

            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-3xl p-6 text-center backdrop-blur-xl"
            >

              <h3 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">

                {item.number}

              </h3>

              <p className="text-gray-400 mt-3">
                {item.label}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default WhyChoose;