export default function AustraliaPage() {
  return (
    <main className="min-h-screen bg-black text-white">

      <section className="max-w-7xl mx-auto px-6 py-32">

        <h1 className="text-6xl font-black mb-8">
          Australia Immigration
        </h1>

        <p className="text-xl text-gray-400 max-w-4xl">
          Explore Skilled Migration, Employer Sponsored Visas,
          Permanent Residency pathways and career opportunities
          in Australia through Movira-S.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-16">

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <h3 className="text-2xl font-bold">
              Skilled Migration
            </h3>

            <p className="mt-4 text-gray-400">
              Points-based pathway for skilled professionals.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <h3 className="text-2xl font-bold">
              Employer Sponsored Visa
            </h3>

            <p className="mt-4 text-gray-400">
              Sponsored employment opportunities across Australia.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <h3 className="text-2xl font-bold">
              Permanent Residency
            </h3>

            <p className="mt-4 text-gray-400">
              Long-term settlement and citizenship pathway.
            </p>
          </div>

        </div>

      </section>

    </main>
  );
}