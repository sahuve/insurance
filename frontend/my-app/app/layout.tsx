import "./globals.css";
import type { Metadata } from "next";
import Navbar from "../components/Navbar";

export const metadata: Metadata = {
  title: "MedNavigator AI",
  description: "Medical financial intelligence system",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#050B1F] text-white min-h-screen">

        {/* Global background */}
        <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,#0b1b3a,transparent_60%)]" />

        {/* Navbar (appears on every page) */}
        <Navbar />

        {/* Page content */}
        <main className="relative max-w-6xl mx-auto px-6 py-10">
          {children}
        </main>

      </body>
    </html>
  );
}