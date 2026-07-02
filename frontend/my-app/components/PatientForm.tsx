"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function PatientForm() {
  const router = useRouter();

  const [form, setForm] = useState({
    age: "",
    hospital: "",
    insurance: "",
    diagnosis: "",
    bill: "",
    stayLength: "",
    notes: "",
  });

  const [loading, setLoading] = useState(false);

  function updateField(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit() {
    setLoading(true);

    try {
      const res = await fetch("/api/talk", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: `
You are a medical financial AI.

Analyze this patient case:

Age: ${form.age}
Hospital: ${form.hospital}
Insurance: ${form.insurance}
Diagnosis: ${form.diagnosis}
Bill: ${form.bill}
Length of Stay: ${form.stayLength}
Notes: ${form.notes}

Return a structured report with:
- Summary
- Insurance breakdown
- Bill issues
- Overcharges
- Assistance options
- PRIORITIZED action plan (10 steps)
- Risk level
          `,
        }),
      });

      const data = await res.json();

      localStorage.setItem("analysis", data.reply);

      router.push("/analysis");
    } catch (err) {
      alert("AI request failed");
    }

    setLoading(false);
  }

  return (
    <div className="max-w-3xl mx-auto space-y-4">

      <input
        name="age"
        placeholder="Age"
        onChange={updateField}
        className="w-full p-3 bg-white/5 border border-white/10 rounded-xl"
      />

      <input
        name="hospital"
        placeholder="Hospital Name"
        onChange={updateField}
        className="w-full p-3 bg-white/5 border border-white/10 rounded-xl"
      />

      <input
        name="insurance"
        placeholder="Insurance Provider"
        onChange={updateField}
        className="w-full p-3 bg-white/5 border border-white/10 rounded-xl"
      />

      <input
        name="diagnosis"
        placeholder="Diagnosis"
        onChange={updateField}
        className="w-full p-3 bg-white/5 border border-white/10 rounded-xl"
      />

      <input
        name="bill"
        placeholder="Total Bill"
        onChange={updateField}
        className="w-full p-3 bg-white/5 border border-white/10 rounded-xl"
      />

      <input
        name="stayLength"
        placeholder="Length of Stay (days)"
        onChange={updateField}
        className="w-full p-3 bg-white/5 border border-white/10 rounded-xl"
      />

      <textarea
        name="notes"
        placeholder="Additional Notes"
        onChange={updateField}
        className="w-full p-3 h-32 bg-white/5 border border-white/10 rounded-xl"
      />

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full bg-blue-500 hover:bg-blue-600 py-3 rounded-xl font-semibold transition"
      >
        {loading ? "Analyzing..." : "Run AI Analysis"}
      </button>

    </div>
  );
}