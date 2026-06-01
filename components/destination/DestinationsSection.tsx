"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const destinations = [
  {
    country: "Canada",
    slug: "canada",
    image: "/countries/canada.jpg",
    flag: "🇨🇦",
    pathway: "Express Entry • PR • Work Permit",
  },
  {
    country: "Australia",
    slug: "australia",
    image: "/countries/australia.jpg",
    flag: "🇦🇺",
    pathway: "Skilled Migration • Work Visa",
  },
  {
    country: "United Kingdom",
    slug: "uk",
    image: "/countries/uk.jpg",
    flag: "🇬🇧",
    pathway: "Skilled Worker • Business Visa",
  },
  {
    country: "UAE",
    slug: "uae",
    image: "/countries/uae.jpg",
    flag: "🇦🇪",
    pathway: "Employment • Investor Pathways",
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

        {/* Destination Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">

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
              whileHover={{ y: -10 }}
              className="group overflow-hidden rounded-[35px] bg-white/5 border border-white/10 backdrop-blur-2xl"
            >

              {/* Image */}
              <div className="relative h-64 overflow-hidden">

                <Image
                  src={item.image}
                  alt={item.country}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                <div className="absolute top-4 left-4 text-4xl">
                  {item.flag}
                </div>

              </div>

              {/* Content */}
              <div className="p-6">

                <h3 className="text-3xl font-bold text-white mb-4">
                  {item.country}
                </h3>

                <p className="text-gray-400 leading-relaxed mb-6">
                  {item.pathway}
                </p>

                <Link
                  href={`/countries/${item.slug}`}
                  className="inline-flex items-center justify-center w-full py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-400 font-semibold text-white hover:scale-[1.02] transition"
                >
                  Explore Pathway
                </Link>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default DestinationsSection;