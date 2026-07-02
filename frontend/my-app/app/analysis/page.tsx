"use client";

import { useEffect, useState } from "react";
import ChatBox from "@/components/ChatBox";

type Case = {
  id: string;
  name: string;
  data: any;
};

export default function AnalysisPage() {
  const [cases, setCases] = useState<Case[]>([]);
  const [activeId, setActiveId] = useState<string>("");

  const activeCase = cases.find((c) => c.id === activeId);

  // LOAD CASES FROM BACKEND
  useEffect(() => {
    async function load() {
      const res = await fetch("/api/cases");
      const data = await res.json();

      setCases(data);

      if (data.length > 0) {
        setActiveId(data[0].id);
      }
    }

    load();
  }, []);

  // SAVE CASES TO BACKEND
  async function saveCases(updated: Case[]) {
    setCases(updated);

    await fetch("/api/cases", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ cases: updated }),
    });
  }

  // LISTEN FOR CHAT UPDATES
  useEffect(() => {
    function refresh() {
      fetch("/api/cases")
        .then((res) => res.json())
        .then((data) => setCases(data));
    }

    window.addEventListener("case-updated", refresh);
    return () => window.removeEventListener("case-updated", refresh);
  }, []);

  return (
    <main className="min-h-screen bg-[#050B1F] text-white p-6">

      <h1 className="text-2xl font-bold text-blue-300 mb-6">
        AI Case Navigator
      </h1>

      <div className="grid md:grid-cols-4 gap-4">

        {/* LEFT SIDEBAR */}
        <div className="space-y-3">

          <button
            onClick={() => {
              const newCase: Case = {
                id: crypto.randomUUID(),
                name: "New Patient Case",
                data: null,
              };

              const updated = [...cases, newCase];
              saveCases(updated);
              setActiveId(newCase.id);
            }}
            className="w-full bg-blue-500 py-2 rounded-lg"
          >
            + New Case
          </button>

          {cases.map((c) => (
            <div
              key={c.id}
              onClick={() => setActiveId(c.id)}
              className={`p-3 rounded-lg cursor-pointer border ${
                activeId === c.id
                  ? "border-blue-400 bg-white/10"
                  : "border-white/10"
              }`}
            >
              {c.name}
            </div>
          ))}
        </div>

        {/* MAIN PANEL */}
        <div className="md:col-span-3 space-y-6">

          {!activeCase ? (
            <div className="text-white/60">
              Create or select a case to begin
            </div>
          ) : (
            <>
              <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                <h2 className="text-blue-300 font-semibold">
                  Active Case
                </h2>

                <p className="text-white/60 text-sm">
                  ID: {activeCase.id}
                </p>
              </div>

              {/* CHAT */}
              <ChatBox />
            </>
          )}

        </div>

      </div>
    </main>
  );
}