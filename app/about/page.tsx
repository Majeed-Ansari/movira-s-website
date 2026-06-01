export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black text-white">

      <section className="max-w-7xl mx-auto px-6 py-32">

        <div className="max-w-4xl">

          <p className="text-cyan-400 uppercase tracking-[0.3em] mb-4">
            About Movira-S
          </p>

          <h1 className="text-6xl font-black mb-8">
            Workforce Mobility Without Borders
          </h1>

          <p className="text-xl text-gray-400 leading-relaxed">
            Movira-S is an AI-powered immigration and workforce mobility
            platform helping professionals, families and businesses
            navigate global relocation opportunities with confidence.
          </p>

        </div>

      </section>

      <section className="max-w-7xl mx-auto px-6 pb-32">

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

            <h3 className="text-2xl font-bold mb-4">
              Our Mission
            </h3>

            <p className="text-gray-400">
              Simplifying global mobility through technology,
              expertise and AI-powered guidance.
            </p>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

            <h3 className="text-2xl font-bold mb-4">
              Our Vision
            </h3>

            <p className="text-gray-400">
              To become the most trusted global workforce
              mobility ecosystem.
            </p>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

            <h3 className="text-2xl font-bold mb-4">
              Our Approach
            </h3>

            <p className="text-gray-400">
              Combining AI intelligence with professional
              immigration expertise.
            </p>

          </div>

        </div>

      </section>

    </main>
  );
}