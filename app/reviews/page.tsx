export default function ReviewsPage() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-32">

        <p className="text-cyan-400 uppercase tracking-[0.3em] mb-4">
          Success Stories
        </p>

        <h1 className="text-6xl font-black mb-8">
          Trusted By Applicants Worldwide
        </h1>

        <p className="text-xl text-gray-400 max-w-4xl">
          Thousands of professionals, families and businesses trust
          Movira-S for global mobility, visa processing and immigration
          support.
        </p>

      </section>

      {/* Trustpilot */}
      <section className="max-w-7xl mx-auto px-6">

        <div className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-white/10 rounded-[40px] p-12 text-center">

          <div className="text-6xl mb-6">
            ⭐⭐⭐⭐⭐
          </div>

          <h2 className="text-4xl font-bold">
            4.8 / 5 Trust Score
          </h2>

          <p className="text-gray-400 mt-4">
            Based on 500+ verified reviews
          </p>

        </div>

      </section>

      {/* Reviews */}
      <section className="max-w-7xl mx-auto px-6 py-24">

        <div className="grid lg:grid-cols-3 gap-8">

          {[
            {
              name: "Ahmed Khan",
              country: "UAE",
              review:
                "Movira helped me understand my Canada PR options and provided excellent support throughout the process.",
            },
            {
              name: "Sarah Johnson",
              country: "United Kingdom",
              review:
                "Professional team and clear communication. The AI assessment was surprisingly useful.",
            },
            {
              name: "Ravi Patel",
              country: "India",
              review:
                "Fast responses and a smooth consultation experience from start to finish.",
            },
            {
              name: "Michael Lee",
              country: "Singapore",
              review:
                "Highly professional guidance for global workforce mobility opportunities.",
            },
            {
              name: "Fatima Noor",
              country: "UAE",
              review:
                "Movira made the entire immigration process much easier to understand.",
            },
            {
              name: "David Wilson",
              country: "Australia",
              review:
                "Excellent support and very knowledgeable consultants.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-3xl p-8"
            >
              <div className="text-yellow-400 mb-4">
                ⭐⭐⭐⭐⭐
              </div>

              <p className="text-gray-300 leading-relaxed">
                {item.review}
              </p>

              <div className="mt-6">

                <h3 className="font-bold text-lg">
                  {item.name}
                </h3>

                <p className="text-gray-500">
                  {item.country}
                </p>

              </div>
            </div>
          ))}

        </div>

      </section>

      {/* Case Study */}
      <section className="max-w-7xl mx-auto px-6 pb-32">

        <div className="bg-white/5 border border-white/10 rounded-[40px] p-12">

          <h2 className="text-4xl font-bold mb-6">
            Featured Success Story
          </h2>

          <p className="text-gray-400 text-lg leading-relaxed">
            A software engineer relocated from Dubai to Canada through
            a skilled migration pathway with guidance from the Movira-S
            team. From eligibility assessment to documentation and final
            application support, the process was completed smoothly and
            efficiently.
          </p>

        </div>

      </section>

    </main>
  );
}