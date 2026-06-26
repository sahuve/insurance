import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#050B1F] text-white relative overflow-hidden">

      {/* ambient background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#0b1b3a,transparent_60%)] opacity-70" />

      {/* NAV */}
      <nav className="relative flex justify-between items-center px-10 py-6 border-b border-white/10 backdrop-blur-sm">
        <h1 className="text-xl font-semibold tracking-wide text-blue-300">
          MedNavigator AI
        </h1>

        <div className="flex gap-6 text-sm text-white/70">
          <Link href="/" className="hover:text-white transition">Home</Link>
          <Link href="/information" className="hover:text-white transition">Patient Info</Link>
          <Link href="/lists" className="hover:text-white transition">Resources</Link>
          <Link href="/settings" className="hover:text-white transition">Settings</Link>
          <Link href="/test" className="hover:text-white transition text-blue-300">
            AI Test
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="max-w-5xl mx-auto text-center px-6 py-28 relative">

        <div className="inline-block px-4 py-2 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-200 text-xs tracking-[0.25em] uppercase mb-6 shadow-[0_0_10px_rgba(59,130,246,0.15)]">
          AI-Powered Medical Financial Intelligence
        </div>

        <h1 className="text-5xl font-bold leading-tight tracking-tight">
          Understand Medical Debt with{" "}
          <span className="text-blue-300">
            Scientific Clarity
          </span>
        </h1>

        <p className="mt-6 text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
          Upload medical bills, insurance documents, and patient details.
          Our system transforms them into structured financial guidance.
        </p>

        {/* MAIN ACTIONS */}
        <div className="mt-10 flex justify-center gap-4 flex-wrap">

          <Link
            href="/information"
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg shadow-blue-500/20 transition"
          >
            Start Patient Intake
          </Link>

          <Link
            href="/lists"
            className="border border-white/20 px-6 py-3 rounded-xl text-white/80 hover:text-white hover:border-white/40 transition"
          >
            View Resources
          </Link>

          <Link
            href="/test"
            className="border border-blue-400/30 px-6 py-3 rounded-xl text-blue-300 hover:bg-blue-500/10 transition"
          >
            Test AI
          </Link>

        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-white/10 bg-white/5 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 text-center py-10 text-sm text-white/70 gap-6">

          <div>
            <p className="text-xl text-white font-semibold">AI Analysis</p>
            <p>Break down hospital bills</p>
          </div>

          <div>
            <p className="text-xl text-white font-semibold">Insurance Mapping</p>
            <p>Understand coverage & gaps</p>
          </div>

          <div>
            <p className="text-xl text-white font-semibold">Financial Plan</p>
            <p>Create payment strategies</p>
          </div>

        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-2xl font-semibold text-center mb-12 text-white/90">
          System Capabilities
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          {[
            {
              title: "Document Intelligence",
              desc: "Extract structured data from bills and insurance documents.",
              link: "/information",
            },
            {
              title: "Medical Resources",
              desc: "Find assistance programs and financial support options.",
              link: "/lists",
            },
            {
              title: "AI Diagnostics",
              desc: "Test and interact with the AI engine directly.",
              link: "/test",
            },
          ].map((f) => (
            <Link
              key={f.title}
              href={f.link}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-400/30 hover:bg-white/10 transition block"
            >
              <h3 className="font-semibold text-blue-300 mb-2">
                {f.title}
              </h3>
              <p className="text-white/60 text-sm">
                {f.desc}
              </p>
            </Link>
          ))}

        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-24 border-t border-white/10">
        <h2 className="text-3xl font-bold mb-4">
          Turn Medical Debt Into Clarity
        </h2>

        <p className="text-white/60 mb-8">
          Start with patient information to generate AI insights.
        </p>

        <Link
          href="/information"
          className="bg-blue-500 hover:bg-blue-600 px-8 py-3 rounded-xl font-semibold shadow-lg shadow-blue-500/20 transition"
        >
          Begin Intake
        </Link>
      </section>

    </main>
  );
}