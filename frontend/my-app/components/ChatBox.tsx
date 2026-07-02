"use client";

import { useState } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function ChatBox() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!input.trim()) return;

    const userMsg: Message = {
      role: "user",
      content: input,
    };

    const updated = [...messages, userMsg];
    setMessages(updated);
    setInput("");
    setLoading(true);

    try {
      const caseData = localStorage.getItem("analysis");

      const res = await fetch("/api/talk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `
You are a LIVE MEDICAL FINANCIAL CASE MANAGER.

You MUST update the existing case based on new user input.

CURRENT CASE:
${caseData}

USER MESSAGE:
${input}

RULES:
- Always return FULL updated JSON case
- Update priority_actions if anything changes
- Keep everything structured
- Never reset the case
`,
        }),
      });

      const data = await res.json();

      // Save UPDATED CASE into localStorage
      localStorage.setItem("analysis", data.reply);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Case updated ✔ Refreshing dashboard...",
        },
      ]);

      // trigger UI refresh event
      window.dispatchEvent(new Event("case-updated"));

    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Error connecting to AI" },
      ]);
    }

    setLoading(false);
  }

  return (
    <div className="mt-10 p-5 bg-white/5 border border-white/10 rounded-xl">

      <h2 className="text-blue-300 font-semibold mb-4">
        Live Case Chat
      </h2>

      <div className="space-y-3 max-h-[300px] overflow-y-auto mb-4">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`p-3 rounded-lg text-sm whitespace-pre-wrap ${
              m.role === "user"
                ? "bg-blue-500/20 ml-auto"
                : "bg-white/5 text-white/80"
            }`}
          >
            {m.content}
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask for help or change your plan..."
          className="flex-1 p-3 rounded-lg bg-[#0B1225] border border-white/10"
        />

        <button
          onClick={sendMessage}
          disabled={loading}
          className="bg-blue-500 px-4 rounded-lg"
        >
          {loading ? "..." : "Send"}
        </button>
      </div>

    </div>
  );
}