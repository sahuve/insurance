import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#050B1F] text-white">

      {/* HERO SECTION */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-28">

        <h1 className="text-5xl font-bold leading-tight">
          MedNavigator AI
        </h1>

        <p className="mt-6 text-white/70 max-w-2xl text-lg">
          Upload your medical information and receive structured financial and insurance analysis,
          prioritized action steps, and AI guidance.
        </p>

        <div className="mt-10 flex gap-4">
          <Link
            href="/information"
            className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-xl font-semibold transition"
          >
            Start Analysis
          </Link>

          <Link
            href="/test"
            className="border border-white/20 px-6 py-3 rounded-xl hover:border-white/40 transition"
          >
            Test AI
          </Link>
        </div>
      </section>

      {/* FEATURE SECTION */}
      <section className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 px-6 pb-24">

        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <h3 className="text-blue-300 font-semibold mb-2">
            Patient Intake
          </h3>
          <p className="text-white/60 text-sm">
            Enter hospital visits, insurance details, and medical costs.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <h3 className="text-blue-300 font-semibold mb-2">
            AI Analysis
          </h3>
          <p className="text-white/60 text-sm">
            Get structured breakdown of bills, coverage, and errors.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <h3 className="text-blue-300 font-semibold mb-2">
            Action Plan
          </h3>
          <p className="text-white/60 text-sm">
            Receive prioritized steps to reduce medical costs.
          </p>
        </div>

      </section>

    </main>
  );
}