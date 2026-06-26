import "./globals.css";
import type { Metadata } from "next";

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
      <body className="relative bg-[#050B1F] text-white antialiased">

        {/* 🌌 GLOBAL BACKGROUND DEPTH */}
        <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,#0b1b3a,transparent_60%),radial-gradient(circle_at_bottom,#02040A,black)]" />

        {/* 🌫️ VERY SUBTLE NOISE LAYER (adds “scientific film” feel) */}
        <div className="fixed inset-0 -z-10 opacity-[0.06] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

        {/* optional soft grid foundation */}
        <div className="fixed inset-0 -z-10 opacity-[0.04] bg-[linear-gradient(to_right,#1e3a8a_1px,transparent_1px),linear-gradient(to_bottom,#1e3a8a_1px,transparent_1px)] bg-[size:60px_60px]" />

        {/* CONTENT */}
        <div className="relative">{children}</div>
      </body>
    </html>
  );
}