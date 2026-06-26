"use client";

import { useState } from "react";

export default function TestPage() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    setLoading(true);
    setReply("");

    try {
      const res = await fetch("/api/talk", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();
      setReply(data.reply || data.error);
    } catch (err) {
      setReply("Error connecting to API");
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-[#050B1F] text-white flex items-center justify-center px-6">
      <div className="w-full max-w-3xl rounded-2xl border border-white/10 bg-white/5 p-8">

        <h1 className="text-3xl font-bold text-blue-300 mb-2">
          OpenAI API Test
        </h1>

        <textarea
          className="w-full h-40 rounded-xl bg-[#0B1225] border border-white/10 p-4"
          placeholder="Ask anything..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button
          onClick={sendMessage}
          disabled={loading}
          className="mt-6 bg-blue-500 px-6 py-3 rounded-xl"
        >
          {loading ? "Thinking..." : "Send"}
        </button>

        <div className="mt-6 p-4 bg-[#0B1225] rounded-xl min-h-[120px] whitespace-pre-wrap">
          {reply}
        </div>

      </div>
    </main>
  );
}