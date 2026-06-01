export default function CanadaPage() {
  return (
    <main className="min-h-screen bg-black text-white">

      <section className="max-w-7xl mx-auto px-6 py-32">

        <h1 className="text-6xl font-black mb-8">
          Canada Immigration
        </h1>

        <p className="text-xl text-gray-400 max-w-4xl">
          Explore Permanent Residency, Express Entry,
          Provincial Nominee Programs and work opportunities
          in Canada through Movira-S.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-16">

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <h3 className="text-2xl font-bold">
              Express Entry
            </h3>
            <p className="mt-4 text-gray-400">
              Fast-track skilled immigration pathway.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <h3 className="text-2xl font-bold">
              Work Permit
            </h3>
            <p className="mt-4 text-gray-400">
              Employment-based migration opportunities.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <h3 className="text-2xl font-bold">
              Family Sponsorship
            </h3>
            <p className="mt-4 text-gray-400">
              Bring your family to Canada legally.
            </p>
          </div>

        </div>

      </section>

    </main>
  );
}