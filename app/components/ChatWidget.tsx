"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import type { ReactNode } from "react";
import business from "@/config/business";
import LeadForm from "./LeadForm";

interface Message {
  role: "user" | "assistant";
  content: string;
  time?: string;
  needsHuman?: boolean;
  leadCaptured?: boolean;
  feedback?: "up" | "down";
}

const now = () =>
  new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [unread, setUnread] = useState(0);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const hasOpened = useRef(false);

  // Inject CSS variables from config
  useEffect(() => {
    document.documentElement.style.setProperty("--brand-primary", business.primaryColor);
    document.documentElement.style.setProperty("--brand-accent", business.accentColor);
  }, []);

  // Gently auto-open the widget after a configurable delay so anyone
  // watching sees a working chatbot. Set autoOpenChatMs to 0 to disable.
  useEffect(() => {
    const delay = business.autoOpenChatMs;
    if (!delay) return;
    const t = setTimeout(() => setOpen(true), delay);
    return () => clearTimeout(t);
  }, []);

  const greet = useCallback(
    () => [{ role: "assistant" as const, content: business.welcomeMessage, time: now() }],
    []
  );

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 300);
      setUnread(0);
      if (!hasOpened.current) {
        hasOpened.current = true;
        setMessages(greet());
      }
    }
  }, [open, greet]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, streaming]);

  // Start a fresh conversation
  const restart = useCallback(() => {
    if (streaming) return;
    setMessages(greet());
    setShowSuggestions(true);
    setInput("");
    setTimeout(() => inputRef.current?.focus(), 100);
  }, [streaming, greet]);

  const setFeedback = (index: number, value: "up" | "down") => {
    setMessages((prev) =>
      prev.map((m, i) =>
        i === index ? { ...m, feedback: m.feedback === value ? undefined : value } : m
      )
    );
  };

  // Show the lead-capture form on demand ("Talk to a human")
  const requestHuman = useCallback(() => {
    if (streaming) return;
    setShowSuggestions(false);
    setMessages((prev) => {
      if (prev.some((m) => m.content === "__LEAD_FORM__" && !m.leadCaptured)) return prev;
      return [
        ...prev,
        {
          role: "assistant",
          content: "No problem — I'll connect you with our team. Just leave your details below. 👇",
          time: now(),
        },
        { role: "assistant", content: "__LEAD_FORM__", needsHuman: true },
      ];
    });
  }, [streaming]);

  const sendMessage = useCallback(
    async (text: string) => {
      if (!text.trim() || streaming) return;

      const userMsg: Message = { role: "user", content: text, time: now() };
      setMessages((prev) => [...prev, userMsg]);
      setInput("");
      setShowSuggestions(false);
      setStreaming(true);

      const history = [...messages, userMsg].map((m) => ({
        role: m.role,
        content: m.content,
      }));

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: history }),
        });

        const reader = res.body!.getReader();
        const decoder = new TextDecoder();
        let accumulated = "";

        setMessages((prev) => [...prev, { role: "assistant", content: "", time: now() }]);

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value);
          const lines = chunk.split("\n");

          for (const line of lines) {
            if (!line.startsWith("data: ")) continue;
            const data = line.slice(6);
            if (data === "[DONE]") break;
            try {
              const { text } = JSON.parse(data);
              accumulated += text;
              // Don't reveal the internal NEEDS_HUMAN signal to the user —
              // keep the bubble empty (typing dots stay up) until we swap in
              // the friendly hand-off message once streaming completes.
              const isHumanSignal = /^\s*NEEDS_HUMAN/i.test(accumulated);
              setMessages((prev) => {
                const updated = [...prev];
                updated[updated.length - 1] = {
                  ...updated[updated.length - 1],
                  role: "assistant",
                  content: isHumanSignal ? "" : accumulated,
                };
                return updated;
              });
            } catch {
              // ignore parse errors
            }
          }
        }

        // Check if bot signalled it needs a human
        const needsHuman = accumulated.trim().startsWith("NEEDS_HUMAN:");
        if (needsHuman) {
          setMessages((prev) => {
            const updated = [...prev];
            updated[updated.length - 1] = {
              role: "assistant",
              content: `I want to make sure you get the right answer on that. Let me connect you with our team — they'll follow up quickly.`,
              time: now(),
              needsHuman: true,
            };
            return [
              ...updated,
              { role: "assistant", content: "__LEAD_FORM__", needsHuman: true },
            ];
          });
        }

        if (!open) setUnread((n) => n + 1);
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: "Sorry, something went wrong. Please try again.",
            time: now(),
          },
        ]);
      } finally {
        setStreaming(false);
      }
    },
    [messages, streaming, open]
  );

  const handleLeadSubmit = async (name: string, email: string, question: string) => {
    await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, question }),
    });
    setMessages((prev) => {
      const updated = prev.map((m) =>
        m.content === "__LEAD_FORM__" ? { ...m, leadCaptured: true } : m
      );
      return [
        ...updated,
        {
          role: "assistant" as const,
          content: `Perfect, got it! ${name.split(" ")[0]}, our team will reach out to ${email} within 1 business day. Is there anything else I can help with?`,
          time: now(),
        },
      ];
    });
  };

  return (
    <>
      {/* Chat window */}
      <div
        className={`fixed bottom-24 right-6 z-50 flex flex-col rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 ease-in-out max-w-[calc(100vw-3rem)] ${
          open
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-6 pointer-events-none"
        }`}
        style={{ width: 380, height: 580, background: "#fff" }}
      >
        {/* Header */}
        <div
          className="flex items-center gap-3 px-5 py-4 flex-shrink-0"
          style={{ background: `var(--brand-primary)` }}
        >
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-sm">
              {business.agentName[0]}
            </div>
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white font-semibold text-sm leading-none">{business.agentName}</p>
            <p className="text-white/70 text-xs mt-1 flex items-center gap-1">
              {streaming ? (
                <>
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-300 animate-pulse" />
                  typing…
                </>
              ) : (
                <>
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-400" />
                  Online · replies instantly
                </>
              )}
            </p>
          </div>
          <button
            onClick={restart}
            disabled={streaming}
            className="text-white/70 hover:text-white transition-colors p-1 rounded disabled:opacity-40"
            aria-label="Restart conversation"
            title="Restart conversation"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
          <button
            onClick={() => setOpen(false)}
            className="text-white/70 hover:text-white transition-colors p-1 rounded"
            aria-label="Close chat"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3" style={{ background: "#f8fafc" }}>
          {messages.map((msg, i) => {
            if (msg.content === "__LEAD_FORM__") {
              return (
                <LeadForm
                  key={i}
                  captured={msg.leadCaptured}
                  onSubmit={handleLeadSubmit}
                  primaryColor={business.primaryColor}
                  title={business.leadFormTitle}
                  subtitle={business.leadFormSubtitle}
                />
              );
            }

            const isBot = msg.role === "assistant";
            // Skip empty assistant bubbles (e.g. while the hidden NEEDS_HUMAN
            // signal streams in) — the typing indicator covers this moment.
            if (isBot && msg.content === "") return null;

            const isLast = i === messages.length - 1;
            const showFeedback = isBot && i !== 0 && !(isLast && streaming);

            return (
              <div key={i} className={`flex flex-col ${isBot ? "items-start" : "items-end"}`}>
                <div className={`flex ${isBot ? "justify-start" : "justify-end"} w-full`}>
                  {isBot && (
                    <div
                      className="w-6 h-6 rounded-full flex-shrink-0 mt-1 mr-2 flex items-center justify-center text-white text-xs font-bold"
                      style={{ background: business.primaryColor }}
                    >
                      {business.agentName[0]}
                    </div>
                  )}
                  <div
                    className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      isBot
                        ? "bg-white text-gray-800 shadow-sm rounded-tl-sm"
                        : "text-white rounded-tr-sm"
                    }`}
                    style={!isBot ? { background: business.primaryColor } : {}}
                  >
                    {isBot ? <FormattedText text={msg.content} /> : msg.content}
                  </div>
                </div>

                {/* Meta row: timestamp + feedback */}
                <div
                  className={`flex items-center gap-2 mt-1 ${
                    isBot ? "pl-8" : "pr-1"
                  }`}
                >
                  {msg.time && <span className="text-[10px] text-gray-400">{msg.time}</span>}
                  {showFeedback && (
                    <span className="flex items-center gap-1">
                      <button
                        onClick={() => setFeedback(i, "up")}
                        className={`p-0.5 rounded transition-colors ${
                          msg.feedback === "up" ? "text-green-500" : "text-gray-300 hover:text-gray-500"
                        }`}
                        aria-label="Helpful"
                        title="Helpful"
                      >
                        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M2 10a2 2 0 012-2h1v8H4a2 2 0 01-2-2v-4zM7 8l3.5-5.2c.4-.6 1.3-.5 1.6.2.5 1 .6 2.2.2 3.3L12 8h3.6a1.6 1.6 0 011.6 2l-1.2 5A1.6 1.6 0 0114.4 16H7V8z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => setFeedback(i, "down")}
                        className={`p-0.5 rounded transition-colors ${
                          msg.feedback === "down" ? "text-red-500" : "text-gray-300 hover:text-gray-500"
                        }`}
                        aria-label="Not helpful"
                        title="Not helpful"
                      >
                        <svg className="w-3.5 h-3.5 rotate-180" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M2 10a2 2 0 012-2h1v8H4a2 2 0 01-2-2v-4zM7 8l3.5-5.2c.4-.6 1.3-.5 1.6.2.5 1 .6 2.2.2 3.3L12 8h3.6a1.6 1.6 0 011.6 2l-1.2 5A1.6 1.6 0 0114.4 16H7V8z" />
                        </svg>
                      </button>
                      {msg.feedback && (
                        <span className="text-[10px] text-gray-400">Thanks for the feedback!</span>
                      )}
                    </span>
                  )}
                </div>
              </div>
            );
          })}

          {/* Typing indicator */}
          {streaming && (
            <div className="flex justify-start">
              <div
                className="w-6 h-6 rounded-full flex-shrink-0 mt-1 mr-2 flex items-center justify-center text-white text-xs font-bold"
                style={{ background: business.primaryColor }}
              >
                {business.agentName[0]}
              </div>
              <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
                <TypingDots />
              </div>
            </div>
          )}

          {/* Suggested questions */}
          {showSuggestions && messages.length === 1 && !streaming && (
            <div className="space-y-2 pt-1">
              <p className="text-xs text-gray-400 px-1">Suggested questions</p>
              {business.suggestedQuestions.map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  className="block w-full text-left text-sm px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-700 transition-all duration-200 shadow-sm"
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = business.primaryColor;
                    (e.currentTarget as HTMLButtonElement).style.color = "#fff";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = "#fff";
                    (e.currentTarget as HTMLButtonElement).style.color = "#374151";
                  }}
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Composer */}
        <div className="px-4 py-3 border-t border-gray-100 bg-white flex-shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message…"
              disabled={streaming}
              className="flex-1 text-sm border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 transition-all bg-gray-50 focus:bg-white disabled:opacity-50"
              style={{ ["--tw-ring-color" as string]: business.primaryColor + "40" }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = business.primaryColor;
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "#e5e7eb";
              }}
            />
            <button
              type="submit"
              disabled={!input.trim() || streaming}
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white flex-shrink-0 transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90"
              style={{ background: business.primaryColor }}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </form>
          <div className="flex items-center justify-between mt-2">
            <button
              onClick={requestHuman}
              disabled={streaming}
              className="text-xs text-gray-400 hover:text-gray-600 transition-colors flex items-center gap-1 disabled:opacity-40"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m6-2a4 4 0 10-4-4 4 4 0 004 4z" />
              </svg>
              {business.humanHandoffLabel}
            </button>
            <span className="text-xs text-gray-400">{business.poweredByLabel}</span>
          </div>
        </div>
      </div>

      {/* Floating bubble */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-xl flex items-center justify-center text-white transition-all duration-300 hover:scale-110 active:scale-95"
        style={{ background: business.primaryColor }}
        aria-label="Open chat"
      >
        {open ? (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        )}
        {unread > 0 && !open && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center font-bold">
            {unread}
          </span>
        )}
      </button>
    </>
  );
}

function TypingDots() {
  return (
    <div className="flex gap-1 items-center">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-2 h-2 rounded-full bg-gray-400 inline-block animate-bounce"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </div>
  );
}

// Lightweight, dependency-free renderer for **bold**, *italic*, [links](url),
// bare URLs, line breaks, and simple bullet / numbered lists.
function FormattedText({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <div className="space-y-1">
      {lines.map((line, i) => {
        const trimmed = line.trim();
        if (trimmed === "") return <div key={i} className="h-1" />;
        const numberMatch = trimmed.match(/^(\d+)\.\s+(.*)/);
        const bulletMatch = trimmed.match(/^[-*]\s+(.*)/);
        if (numberMatch) {
          return (
            <div key={i} className="flex gap-1.5">
              <span className="text-gray-400 flex-shrink-0">{numberMatch[1]}.</span>
              <span>{renderInline(numberMatch[2])}</span>
            </div>
          );
        }
        if (bulletMatch) {
          return (
            <div key={i} className="flex gap-1.5">
              <span className="text-gray-400 flex-shrink-0">•</span>
              <span>{renderInline(bulletMatch[1])}</span>
            </div>
          );
        }
        return <div key={i}>{renderInline(line)}</div>;
      })}
    </div>
  );
}

function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const regex =
    /(\*\*([^*]+)\*\*)|(\*([^*]+)\*)|(\[([^\]]+)\]\(([^)]+)\))|(https?:\/\/[^\s)]+)/g;
  let lastIndex = 0;
  let key = 0;
  let m: RegExpExecArray | null;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > lastIndex) nodes.push(text.slice(lastIndex, m.index));
    if (m[1]) {
      nodes.push(<strong key={key++}>{m[2]}</strong>);
    } else if (m[3]) {
      nodes.push(<em key={key++}>{m[4]}</em>);
    } else if (m[5]) {
      nodes.push(
        <a key={key++} href={m[7]} target="_blank" rel="noreferrer" className="underline font-medium">
          {m[6]}
        </a>
      );
    } else if (m[8]) {
      nodes.push(
        <a key={key++} href={m[8]} target="_blank" rel="noreferrer" className="underline font-medium">
          {m[8]}
        </a>
      );
    }
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes;
}
