export default function UnitedKingdomPage() {
  return (
    <main className="min-h-screen bg-black text-white">

      <section className="max-w-7xl mx-auto px-6 py-32">

        <h1 className="text-6xl font-black mb-8">
          United Kingdom Immigration
        </h1>

        <p className="text-xl text-gray-400 max-w-4xl">
          Explore Skilled Worker Visas, Business Immigration,
          Family Visas and long-term settlement opportunities
          in the United Kingdom through Movira-S.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-16">

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

            <h3 className="text-2xl font-bold">
              Skilled Worker Visa
            </h3>

            <p className="mt-4 text-gray-400">
              Employment opportunities through UK employer sponsorship.
            </p>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

            <h3 className="text-2xl font-bold">
              Innovator Founder Visa
            </h3>

            <p className="mt-4 text-gray-400">
              Immigration pathway for entrepreneurs launching innovative businesses.
            </p>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

            <h3 className="text-2xl font-bold">
              Family Visa
            </h3>

            <p className="mt-4 text-gray-400">
              Join spouses, children and family members legally in the UK.
            </p>

          </div>

        </div>

      </section>

    </main>
  );
}