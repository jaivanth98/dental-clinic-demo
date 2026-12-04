"use client";

import { useEffect, useRef, useState } from "react";
import business from "@/config/business";

// ---------- shared bits ----------
const primary = business.primaryColor;

function RunButton({
  onClick,
  loading,
  children,
  disabled,
}: {
  onClick: () => void;
  loading: boolean;
  children: React.ReactNode;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={loading || disabled}
      className="px-4 py-2 rounded-lg text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
      style={{ background: primary }}
    >
      {loading ? "Working…" : children}
    </button>
  );
}

const textareaCls =
  "w-full text-sm rounded-lg px-3 py-2.5 outline-none border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 transition-all resize-none";

function ErrorNote({ msg }: { msg: string }) {
  return <p className="text-sm text-amber-600 dark:text-amber-400">{msg}</p>;
}

// ================= Live mini chat =================
export function ChatDemo() {
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; content: string }[]>([
    { role: "assistant", content: business.welcomeMessage },
  ]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), [messages]);

  const send = async (text: string) => {
    if (!text.trim() || streaming) return;
    const history = [...messages, { role: "user" as const, content: text }];
    setMessages(history);
    setInput("");
    setStreaming(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      const reader = res.body!.getReader();
      const dec = new TextDecoder();
      let acc = "";
      setMessages((m) => [...m, { role: "assistant", content: "" }]);
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        for (const line of dec.decode(value).split("\n")) {
          if (!line.startsWith("data: ")) continue;
          const d = line.slice(6);
          if (d === "[DONE]") break;
          try {
            const { text: t } = JSON.parse(d);
            acc += t;
            setMessages((m) => {
              const u = [...m];
              u[u.length - 1] = { role: "assistant", content: acc };
              return u;
            });
          } catch {}
        }
      }
    } finally {
      setStreaming(false);
    }
  };

  return (
    <div className="flex flex-col h-80">
      <div className="flex-1 overflow-y-auto space-y-2 pr-1">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-sm ${
                m.role === "user"
                  ? "text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
              }`}
              style={m.role === "user" ? { background: primary } : {}}
            >
              {m.content || "…"}
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="mt-3 flex gap-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about pricing, setup…"
          disabled={streaming}
          className="flex-1 text-sm rounded-lg px-3 py-2 outline-none border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
        />
        <RunButton onClick={() => send(input)} loading={streaming}>
          Send
        </RunButton>
      </form>
    </div>
  );
}

// ================= Voice assistant =================
export function VoiceDemo() {
  const [supported, setSupported] = useState(true);
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [reply, setReply] = useState("");
  const [thinking, setThinking] = useState(false);
  const recogRef = useRef<any>(null);

  useEffect(() => {
    const SR =
      typeof window !== "undefined" &&
      ((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);
    if (!SR) {
      setSupported(false);
      return;
    }
    const r = new SR();
    r.lang = "en-US";
    r.interimResults = false;
    r.maxAlternatives = 1;
    r.onresult = (e: any) => {
      const said = e.results[0][0].transcript;
      setTranscript(said);
      ask(said);
    };
    r.onend = () => setListening(false);
    recogRef.current = r;
    return () => r.abort?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const speak = (text: string) => {
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 1.02;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch {}
  };

  const ask = async (text: string) => {
    setThinking(true);
    setReply("");
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [{ role: "user", content: text }] }),
      });
      const reader = res.body!.getReader();
      const dec = new TextDecoder();
      let acc = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        for (const line of dec.decode(value).split("\n")) {
          if (!line.startsWith("data: ")) continue;
          const d = line.slice(6);
          if (d === "[DONE]") break;
          try {
            acc += JSON.parse(d).text;
            setReply(acc);
          } catch {}
        }
      }
      speak(acc);
    } finally {
      setThinking(false);
    }
  };

  const toggle = () => {
    if (!recogRef.current) return;
    if (listening) {
      recogRef.current.stop();
      setListening(false);
    } else {
      setTranscript("");
      setReply("");
      setListening(true);
      recogRef.current.start();
    }
  };

  if (!supported) {
    return (
      <ErrorNote msg="Voice needs the Web Speech API — please try this demo in Chrome or Edge on desktop." />
    );
  }

  return (
    <div className="flex flex-col items-center text-center gap-4 py-2">
      <button
        onClick={toggle}
        className={`w-20 h-20 rounded-full flex items-center justify-center text-white transition-transform ${
          listening ? "scale-110 animate-pulse" : "hover:scale-105"
        }`}
        style={{ background: primary }}
        aria-label="Toggle microphone"
      >
        <svg className="w-9 h-9" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 15a3 3 0 003-3V6a3 3 0 10-6 0v6a3 3 0 003 3z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 10v2a7 7 0 01-14 0v-2M12 19v3" />
        </svg>
      </button>
      <p className="text-sm text-slate-500 dark:text-slate-400">
        {listening ? "Listening… speak now" : "Tap the mic and ask a question out loud"}
      </p>
      {transcript && (
        <div className="w-full text-left bg-slate-50 dark:bg-slate-800 rounded-lg px-3 py-2">
          <p className="text-xs text-slate-400 mb-0.5">You said</p>
          <p className="text-sm text-slate-800 dark:text-slate-100">{transcript}</p>
        </div>
      )}
      {(reply || thinking) && (
        <div className="w-full text-left rounded-lg px-3 py-2 text-white" style={{ background: primary }}>
          <p className="text-xs text-white/70 mb-0.5">{business.agentName} {thinking ? "(thinking…)" : "(spoken aloud 🔊)"}</p>
          <p className="text-sm">{reply || "…"}</p>
        </div>
      )}
    </div>
  );
}

// ================= Translation =================
const LANGS = ["Spanish", "French", "German", "Hindi", "Japanese", "Arabic"];
export function TranslateDemo() {
  const [input, setInput] = useState("Hi, do you offer a free trial and how do I get started?");
  const [language, setLanguage] = useState("Spanish");
  const [out, setOut] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const run = async () => {
    setLoading(true);
    setErr("");
    setOut("");
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task: "translate", input, language }),
      });
      const data = await res.json();
      if (data.text) setOut(data.text);
      else setErr(data.message ?? "Something went wrong.");
    } catch {
      setErr("Couldn't reach the AI service.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      <textarea rows={3} value={input} onChange={(e) => setInput(e.target.value)} className={textareaCls} />
      <div className="flex items-center gap-2">
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="text-sm rounded-lg px-3 py-2 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
        >
          {LANGS.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
        <RunButton onClick={run} loading={loading}>
          Translate
        </RunButton>
      </div>
      {err && <ErrorNote msg={err} />}
      {out && (
        <div className="rounded-lg px-3 py-2.5 text-white text-sm" style={{ background: primary }}>
          {out}
        </div>
      )}
    </div>
  );
}

// ================= Sentiment & intent =================
const SAMPLES = [
  "This is the third time I've been charged twice. Fix it now or I'm cancelling!",
  "Just wanted to say your support team is amazing, thank you so much!",
  "How do I reset my password?",
];
export function SentimentDemo() {
  const [input, setInput] = useState(SAMPLES[0]);
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const run = async () => {
    setLoading(true);
    setErr("");
    setData(null);
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task: "sentiment", input }),
      });
      const d = await res.json();
      if (d.data) setData(d.data);
      else setErr(d.message ?? "Something went wrong.");
    } catch {
      setErr("Couldn't reach the AI service.");
    } finally {
      setLoading(false);
    }
  };

  const tone: Record<string, string> = {
    positive: "bg-emerald-500/15 text-emerald-500",
    neutral: "bg-slate-500/15 text-slate-400",
    negative: "bg-red-500/15 text-red-500",
    high: "bg-red-500/15 text-red-500",
    medium: "bg-amber-500/15 text-amber-500",
    low: "bg-emerald-500/15 text-emerald-500",
  };

  return (
    <div className="space-y-3">
      <textarea rows={3} value={input} onChange={(e) => setInput(e.target.value)} className={textareaCls} />
      <div className="flex flex-wrap gap-1.5">
        {SAMPLES.map((s, i) => (
          <button
            key={i}
            onClick={() => setInput(s)}
            className="text-[11px] px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-slate-300"
          >
            Sample {i + 1}
          </button>
        ))}
        <RunButton onClick={run} loading={loading}>
          Analyze
        </RunButton>
      </div>
      {err && <ErrorNote msg={err} />}
      {data && (
        <div className="rounded-lg border border-slate-200 dark:border-slate-700 p-3 space-y-2">
          <div className="flex flex-wrap gap-2">
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${tone[data.sentiment] ?? ""}`}>
              {data.sentiment}
            </span>
            <span className="text-xs font-semibold px-2 py-1 rounded-full bg-indigo-500/15 text-indigo-400">
              {data.intent}
            </span>
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${tone[data.urgency] ?? ""}`}>
              urgency: {data.urgency}
            </span>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300">{data.summary}</p>
        </div>
      )}
    </div>
  );
}

// ================= Auto-reply drafting =================
const DRAFT_SAMPLES = [
  "Where's my order? It was supposed to arrive yesterday and I haven't heard anything.",
  "I want a refund, this product stopped working after two days.",
  "Can you tell me if there's a student discount?",
];
export function DraftDemo() {
  const [input, setInput] = useState(DRAFT_SAMPLES[0]);
  const [out, setOut] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const run = async () => {
    setLoading(true);
    setErr("");
    setOut("");
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task: "draft", input }),
      });
      const d = await res.json();
      if (d.text) setOut(d.text);
      else setErr(d.message ?? "Something went wrong.");
    } catch {
      setErr("Couldn't reach the AI service.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      <p className="text-xs text-slate-400">Paste a customer message — get a ready-to-send reply.</p>
      <textarea rows={3} value={input} onChange={(e) => setInput(e.target.value)} className={textareaCls} />
      <div className="flex flex-wrap gap-1.5">
        {DRAFT_SAMPLES.map((s, i) => (
          <button
            key={i}
            onClick={() => setInput(s)}
            className="text-[11px] px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-slate-300"
          >
            Sample {i + 1}
          </button>
        ))}
        <RunButton onClick={run} loading={loading}>
          Draft reply
        </RunButton>
      </div>
      {err && <ErrorNote msg={err} />}
      {out && (
        <div className="rounded-lg bg-slate-50 dark:bg-slate-800 p-3 text-sm text-slate-700 dark:text-slate-200 whitespace-pre-wrap">
          {out}
        </div>
      )}
    </div>
  );
}

// ================= Screenshot / image understanding =================
export function VisionDemo() {
  const [preview, setPreview] = useState("");
  const [payload, setPayload] = useState<{ data: string; mediaType: string } | null>(null);
  const [question, setQuestion] = useState("");
  const [out, setOut] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const onFile = (file: File) => {
    setErr("");
    setOut("");
    if (file.size > 4 * 1024 * 1024) {
      setErr("Please use an image under 4 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const url = String(reader.result);
      setPreview(url);
      const [meta, b64] = url.split(",");
      const mediaType = meta.slice(meta.indexOf(":") + 1, meta.indexOf(";"));
      setPayload({ data: b64, mediaType });
    };
    reader.readAsDataURL(file);
  };

  const run = async () => {
    if (!payload) return;
    setLoading(true);
    setErr("");
    setOut("");
    try {
      const res = await fetch("/api/vision", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: payload.data, mediaType: payload.mediaType, question }),
      });
      const d = await res.json();
      if (d.text) setOut(d.text);
      else setErr(d.message ?? d.error ?? "Something went wrong.");
    } catch {
      setErr("Couldn't reach the AI service.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      <p className="text-xs text-slate-400">
        Upload a screenshot (e.g. an error message) and the AI explains what’s going on.
      </p>
      <label className="block cursor-pointer">
        <input
          type="file"
          accept="image/png,image/jpeg,image/gif,image/webp"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])}
        />
        <div className="rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 p-4 text-center hover:border-slate-400 transition-colors">
          {preview ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={preview} alt="preview" className="max-h-40 mx-auto rounded-lg" />
          ) : (
            <span className="text-sm text-slate-500 dark:text-slate-400">Click to choose an image</span>
          )}
        </div>
      </label>
      <input
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Optional: what should I look for?"
        className="w-full text-sm rounded-lg px-3 py-2 outline-none border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
      />
      <RunButton onClick={run} loading={loading} disabled={!payload}>
        Analyze image
      </RunButton>
      {err && <ErrorNote msg={err} />}
      {out && (
        <div className="rounded-lg bg-slate-50 dark:bg-slate-800 p-3 text-sm text-slate-700 dark:text-slate-200 whitespace-pre-wrap">
          {out}
        </div>
      )}
    </div>
  );
}

// ================= FAQ from a URL =================
export function FaqDemo() {
  const [url, setUrl] = useState("");
  const [out, setOut] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const run = async () => {
    setLoading(true);
    setErr("");
    setOut("");
    try {
      const res = await fetch("/api/faq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const d = await res.json();
      if (d.text) setOut(d.text);
      else setErr(d.message ?? "Something went wrong.");
    } catch {
      setErr("Couldn't reach the AI service.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      <p className="text-xs text-slate-400">
        Paste any public page URL — the AI reads it and drafts a starter FAQ for your bot.
      </p>
      <div className="flex gap-2">
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com/pricing"
          className="flex-1 text-sm rounded-lg px-3 py-2 outline-none border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
        />
        <RunButton onClick={run} loading={loading} disabled={!url.trim()}>
          Generate
        </RunButton>
      </div>
      {err && <ErrorNote msg={err} />}
      {out && (
        <div className="rounded-lg bg-slate-50 dark:bg-slate-800 p-3 text-sm text-slate-700 dark:text-slate-200 whitespace-pre-wrap max-h-56 overflow-y-auto">
          {out}
        </div>
      )}
    </div>
  );
}

// ================= Conversation summary =================
export function SummaryDemo() {
  const [input, setInput] = useState(
    `Customer: My invoice shows $149 but I'm on the Starter plan.\nAgent: Let me check — it looks like you upgraded to Growth on the 3rd.\nCustomer: Oh, I didn't mean to. Can you switch me back?\nAgent: Done, you're back on Starter and I've credited the difference.\nCustomer: Great, thank you!`
  );
  const [out, setOut] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const run = async () => {
    setLoading(true);
    setErr("");
    setOut("");
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task: "summarize", input }),
      });
      const d = await res.json();
      if (d.text) setOut(d.text);
      else setErr(d.message ?? "Something went wrong.");
    } catch {
      setErr("Couldn't reach the AI service.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      <textarea rows={5} value={input} onChange={(e) => setInput(e.target.value)} className={textareaCls} />
      <RunButton onClick={run} loading={loading}>
        Summarize
      </RunButton>
      {err && <ErrorNote msg={err} />}
      {out && (
        <div className="rounded-lg bg-slate-50 dark:bg-slate-800 p-3 text-sm text-slate-700 dark:text-slate-200 whitespace-pre-wrap">
          {out}
        </div>
      )}
    </div>
  );
}
