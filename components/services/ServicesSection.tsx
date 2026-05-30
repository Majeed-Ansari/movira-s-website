"use client";

import { motion } from "framer-motion";

const services = [
  {
    icon: "🧳",
    title: "Visitor Visa",
    description:
      "Fast and reliable visitor visa solutions for global travel, family visits and short-term international stays.",
  },
  {
    icon: "💼",
    title: "Business Visa",
    description:
      "Business immigration and investor visa pathways for entrepreneurs, startups and corporate expansion.",
  },
  {
    icon: "✈️",
    title: "Tourist Visa",
    description:
      "AI-assisted tourist visa processing helping individuals and families travel worldwide with confidence.",
  },
  {
    icon: "👨‍💼",
    title: "HR Solutions",
    description:
      "Global workforce mobility, recruitment and HR support services for enterprises and growing businesses.",
  },
  {
    icon: "🏢",
    title: "Work Visa",
    description:
      "Strategic work visa services for professionals, skilled workers and international employment opportunities.",
  },
  {
    icon: "🌍",
    title: "Permanent Residency",
    description:
      "PR and long-term settlement pathways for Canada, Australia, UK and other high-demand destinations.",
  },
  {
    icon: "🤖",
    title: "AI Eligibility Assessment",
    description:
      "AI-powered immigration intelligence analyzing visa eligibility, migration opportunities and approval chances.",
  },
];

const ServicesSection = () => {

  return (
    <section
      id="services"
      className="relative py-32 px-6 bg-[#050816] overflow-hidden"
    >

      {/* Glow Effects */}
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
            Global Immigration Solutions
          </p>

          <h2 className="text-5xl md:text-7xl font-bold text-white">
            Workforce & Visa Services
          </h2>

          <p className="text-gray-400 mt-8 max-w-3xl mx-auto text-lg leading-relaxed">
            AI-powered immigration, workforce mobility and relocation services
            helping professionals and enterprises move globally with confidence.
          </p>

        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

          {services.map((service, index) => (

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

              {/* Icon */}
              <div className="relative z-10 w-20 h-20 rounded-3xl bg-gradient-to-r from-blue-500 to-cyan-400 flex items-center justify-center text-4xl mb-8 shadow-2xl shadow-cyan-500/20">

                {service.icon}

              </div>

              {/* Title */}
              <h3 className="relative z-10 text-3xl font-bold text-white mb-6">

                {service.title}

              </h3>

              {/* Description */}
              <p className="relative z-10 text-gray-400 leading-relaxed text-lg">

                {service.description}

              </p>

              {/* Learn More */}
              <button className="relative z-10 mt-8 text-cyan-400 font-semibold flex items-center gap-3 group-hover:gap-5 transition-all duration-300">

                Learn More

                <span>→</span>

              </button>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default ServicesSection;