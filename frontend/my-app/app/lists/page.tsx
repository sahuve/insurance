import Link from "next/link";

const resources = [
  {
    title: "Medical Bill Review",
    description:
      "Understand hospital charges, physician fees, and billing errors.",
  },
  {
    title: "Insurance Coverage",
    description:
      "Learn how deductibles, copays, coinsurance, and out-of-pocket limits work.",
  },
  {
    title: "Prescription Assistance",
    description:
      "Find programs that help reduce medication costs.",
  },
  {
    title: "Hospital Financial Aid",
    description:
      "Discover charity care and income-based assistance programs.",
  },
  {
    title: "Payment Planning",
    description:
      "Create manageable payment strategies and organize medical expenses.",
  },
  {
    title: "Expense Tracking",
    description:
      "Monitor healthcare spending across providers and treatments.",
  },
];

export default function ResourcesPage() {
  return (
    <main className="min-h-screen text-white px-6 py-16">
      <div className="max-w-6xl mx-auto">

        <Link
          href="/"
          className="text-blue-300 hover:text-blue-200 transition"
        >
          ← Back Home
        </Link>

        <h1 className="text-4xl font-bold mt-6">
          Resources
        </h1>

        <p className="mt-3 text-white/70 max-w-2xl">
          Explore educational resources that help you understand medical
          expenses, insurance coverage, and financial assistance options.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {resources.map((resource) => (
            <div
              key={resource.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:border-blue-400/30 hover:bg-white/10 transition-all duration-300"
            >
              <h2 className="text-xl font-semibold text-blue-300">
                {resource.title}
              </h2>

              <p className="mt-3 text-white/60 leading-relaxed">
                {resource.description}
              </p>

              <button
                className="mt-6 rounded-lg border border-blue-400/30 px-4 py-2 text-blue-300 hover:bg-blue-500/20 transition"
              >
                Learn More
              </button>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}