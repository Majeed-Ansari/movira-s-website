export default function UAEPage() {
  return (
    <main className="min-h-screen bg-black text-white">

      <section className="max-w-7xl mx-auto px-6 py-32">

        <h1 className="text-6xl font-black mb-8">
          UAE Immigration
        </h1>

        <p className="text-xl text-gray-400 max-w-4xl">
          Explore Employment Visas, Golden Visa programs,
          Investor pathways and workforce mobility opportunities
          in the UAE through Movira-S.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-16">

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <h3 className="text-2xl font-bold">
              Employment Visa
            </h3>

            <p className="mt-4 text-gray-400">
              Work legally with employer-sponsored opportunities.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <h3 className="text-2xl font-bold">
              Golden Visa
            </h3>

            <p className="mt-4 text-gray-400">
              Long-term residency for professionals and investors.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <h3 className="text-2xl font-bold">
              Investor Pathway
            </h3>

            <p className="mt-4 text-gray-400">
              Business and investment-based residency solutions.
            </p>
          </div>

        </div>

      </section>

    </main>
  );
}