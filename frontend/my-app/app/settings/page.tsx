import Link from "next/link";

export default function SettingsPage() {
  return (
    <main className="min-h-screen text-white px-6 py-16">
      <div className="max-w-4xl mx-auto">

        <Link
          href="/"
          className="text-blue-300 hover:text-blue-200 transition"
        >
          ← Back Home
        </Link>

        <h1 className="text-4xl font-bold mt-6">
          Settings
        </h1>

        <p className="mt-3 text-white/70">
          Customize your MedNavigator AI experience.
        </p>

        <div className="mt-10 grid gap-6">

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-xl font-semibold text-blue-300">
              Appearance
            </h2>

            <p className="mt-2 text-white/60">
              Dark mode is currently enabled by default for optimal readability.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-xl font-semibold text-blue-300">
              AI Preferences
            </h2>

            <p className="mt-2 text-white/60">
              Future updates will allow selecting different AI models and analysis depth.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-xl font-semibold text-blue-300">
              Privacy
            </h2>

            <p className="mt-2 text-white/60">
              Uploaded medical documents are processed securely. Sensitive information should always be reviewed before sharing.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-xl font-semibold text-blue-300">
              Version
            </h2>

            <p className="mt-2 text-white/60">
              MedNavigator AI v1.0
            </p>
          </div>

        </div>
      </div>
    </main>
  );
}