import { MessageCircle, SendHorizontal, Sparkles } from "lucide-react";
import { useState } from "react";
import { askAssistant } from "../services/aiService";

export default function AIChatAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hello! I can help with product queries and order tracking." }
  ]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = { role: "user", content: input.trim() };
    const history = [...messages, userMessage];
    setMessages(history);
    setInput("");
    setLoading(true);

    try {
      const response = await askAssistant({ message: userMessage.content });
      setMessages((prev) => [...prev, { role: "assistant", content: response.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "I could not connect right now. Please try again in a moment."
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {open ? (
        <div className="w-80 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl md:w-96">
          <div className="mb-3 flex items-center justify-between">
            <p className="inline-flex items-center gap-2 font-display text-sm font-semibold text-slate-800">
              <Sparkles size={16} className="text-sky-500" /> Smart Assistant
            </p>
            <button type="button" onClick={() => setOpen(false)} className="text-sm text-slate-500">
              Close
            </button>
          </div>

          <div className="scrollbar-thin mb-3 h-64 space-y-2 overflow-auto rounded-xl bg-slate-50 p-2">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`max-w-[85%] rounded-xl px-3 py-2 text-sm ${
                  message.role === "assistant"
                    ? "bg-white text-slate-700"
                    : "ml-auto bg-sky-500 text-white"
                }`}
              >
                {message.content}
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about products or orders"
              className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm"
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage();
              }}
            />
            <button
              type="button"
              onClick={sendMessage}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-sky-500 text-white"
              disabled={loading}
            >
              <SendHorizontal size={16} />
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-sky-500 px-4 py-3 text-sm font-semibold text-white shadow-lg"
        >
          <MessageCircle size={18} /> AI Assistant
        </button>
      )}
    </div>
  );
}
