"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const services = [
  {
    title: "Visitor Visa",
    image: "/services/visitors.jpg",
    description:
      "Global visitor visa support for tourism, family visits and short-term travel.",
  },
  {
    title: "Business Visa",
    image: "/services/business.jpg",
    description:
      "Business immigration pathways for entrepreneurs, investors and corporate professionals.",
  },
  {
    title: "Work Visa",
    image: "/services/work.jpg",
    description:
      "Professional work visa solutions helping skilled talent relocate globally.",
  },
  {
    title: "Permanent Residency",
    image: "/services/pr.jpg",
    description:
      "Strategic permanent residency pathways for long-term settlement and growth.",
  },
  {
    title: "HR Solutions",
    image: "/services/hr.jpg",
    description:
      "Global workforce mobility, recruitment support and talent relocation services.",
  },
  {
    title: "AI Eligibility Assessment",
    image: "/services/ai.jpg",
    description:
      "AI-powered immigration intelligence analyzing eligibility and migration opportunities.",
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
              }}
              className="group overflow-hidden rounded-[35px] bg-white/5 border border-white/10 backdrop-blur-2xl"
            >

              {/* Image */}
              <div className="relative h-64 overflow-hidden">

                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              </div>

              {/* Content */}
              <div className="p-8">

                <h3 className="text-3xl font-bold text-white mb-4">

                  {service.title}

                </h3>

                <p className="text-gray-400 leading-relaxed">

                  {service.description}

                </p>

                <a
                  href="/#contact"
                  className="mt-6 inline-flex items-center gap-2 text-cyan-400 font-semibold group-hover:gap-4 transition-all duration-300"
                >

                  Learn More

                  <span>→</span>

                </a>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default ServicesSection;