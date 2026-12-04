import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// Very small HTML-to-text extractor (good enough for a demo).
function extractText(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 6000);
}

export async function POST(req: NextRequest) {
  const { url, text } = await req.json();

  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ error: "no_key", message: "ANTHROPIC_API_KEY is not set." }, { status: 200 });
  }

  let content = (text ?? "").trim();

  if (!content && url) {
    try {
      const u = new URL(url); // validate
      const res = await fetch(u.toString(), {
        headers: { "User-Agent": "KuraloBot/1.0 (+demo)" },
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`status ${res.status}`);
      content = extractText(await res.text());
    } catch {
      return NextResponse.json(
        { error: "fetch", message: "Couldn't load that URL. Paste the page text instead, or try another link." },
        { status: 200 }
      );
    }
  }

  if (!content) {
    return NextResponse.json({ error: "empty", message: "Enter a URL or paste some text first." }, { status: 200 });
  }

  const prompt = `From the content below, generate 5 concise FAQ entries a customer might ask. Format each as:
Q: <question>
A: <answer>

Reply with ONLY the Q/A pairs, one blank line between them.

Content:
${content}`;

  try {
    const msg = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 700,
      messages: [{ role: "user", content: prompt }],
    });
    const out = msg.content.find((b) => b.type === "text")?.text?.trim() ?? "";
    return NextResponse.json({ text: out });
  } catch (err) {
    const raw = err instanceof Error ? err.message : String(err);
    const message = /credit balance is too low/i.test(raw)
      ? "The Anthropic account is out of credits. Add credits to run this demo."
      : "Couldn't generate the FAQ. Please try again.";
    return NextResponse.json({ error: "failed", message }, { status: 200 });
  }
}
