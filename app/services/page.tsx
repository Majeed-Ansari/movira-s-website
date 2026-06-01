export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-32">

        <p className="text-cyan-400 uppercase tracking-[0.3em] mb-4">
          Our Services
        </p>

        <h1 className="text-6xl font-black mb-8">
          Immigration & Workforce Mobility Solutions
        </h1>

        <p className="text-xl text-gray-400 max-w-4xl">
          Explore AI-powered immigration, workforce mobility and visa
          solutions designed for professionals, families and businesses.
        </p>

      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-32">

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {[
            {
              title: "Visitor Visa",
              description:
                "Global visitor visa support for tourism, family visits and short-term travel.",
            },
            {
              title: "Business Visa",
              description:
                "Business immigration pathways for entrepreneurs, investors and executives.",
            },
            {
              title: "Work Visa",
              description:
                "Professional work visa solutions helping skilled talent relocate globally.",
            },
            {
              title: "Permanent Residency",
              description:
                "Long-term residency pathways for individuals and families.",
            },
            {
              title: "HR Solutions",
              description:
                "Global recruitment, workforce mobility and talent relocation support.",
            },
            {
              title: "AI Eligibility Assessment",
              description:
                "AI-powered analysis of immigration pathways and opportunities.",
            },
          ].map((service, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-cyan-500/50 transition"
            >

              <h2 className="text-2xl font-bold mb-4">
                {service.title}
              </h2>

              <p className="text-gray-400 leading-relaxed">
                {service.description}
              </p>

              <a
                    href="/#contact"
                    className="inline-block mt-6 text-cyan-400 font-medium hover:text-cyan-300 transition"
    >
                    Learn More →
            </a>

            </div>
          ))}

        </div>

      </section>

    </main>
  );
}