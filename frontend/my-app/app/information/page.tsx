"use client";

import PatientForm from "@/components/PatientForm";

export default function InformationPage() {
  return (
    <main className="min-h-screen bg-[#050B1F] text-white px-6 py-12">

      <h1 className="text-3xl font-bold text-center text-blue-300 mb-8">
        Patient Information
      </h1>

      <p className="text-center text-white/60 mb-10">
        Enter medical and insurance details to generate an AI financial analysis.
      </p>

      <PatientForm />

    </main>
  );
}