import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

type Task = "translate" | "sentiment" | "summarize" | "draft" | "faq";

function buildPrompt(task: Task, input: string, language?: string): string {
  switch (task) {
    case "translate":
      return `Translate the following customer message into ${language}. Reply with ONLY the translation, no quotes or commentary.\n\nMessage: ${input}`;
    case "sentiment":
      return `You are a customer-support triage assistant. Analyze this customer message and respond with ONLY a JSON object (no markdown) in this exact shape:
{"sentiment":"positive|neutral|negative","intent":"a short 2-4 word label","urgency":"low|medium|high","summary":"one short sentence"}

Message: ${input}`;
    case "summarize":
      return `Summarize this customer-support conversation into 2-4 short bullet points capturing the issue and outcome. Reply with ONLY the bullets, each starting with "- ".\n\nConversation:\n${input}`;
    case "draft":
      return `You are a friendly, professional customer-support agent. Write a warm, concise reply to the customer message below. Be helpful and empathetic. Reply with ONLY the message text — no subject line, no placeholders like [Name].\n\nCustomer message: ${input}`;
    case "faq":
      return `From the content below, generate 5 concise FAQ entries a customer might ask. Format each as:\nQ: <question>\nA: <answer>\n\nReply with ONLY the Q/A pairs, one blank line between them.\n\nContent:\n${input}`;
  }
}

export async function POST(req: NextRequest) {
  const { task, input, language } = await req.json();

  if (!task || !input?.trim()) {
    return NextResponse.json({ error: "Missing task or input." }, { status: 400 });
  }
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ error: "no_key", message: "ANTHROPIC_API_KEY is not set." }, { status: 200 });
  }

  try {
    const msg = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 600,
      messages: [{ role: "user", content: buildPrompt(task as Task, input, language) }],
    });

    const text = msg.content.find((b) => b.type === "text")?.text?.trim() ?? "";

    if (task === "sentiment") {
      const s = text.indexOf("{");
      const e = text.lastIndexOf("}");
      const data = JSON.parse(text.slice(s, e + 1));
      return NextResponse.json({ data });
    }

    return NextResponse.json({ text });
  } catch (err) {
    const raw = err instanceof Error ? err.message : String(err);
    const message = /credit balance is too low/i.test(raw)
      ? "The Anthropic account is out of credits. Add credits to run this demo."
      : "Couldn't reach the AI service. Please try again.";
    return NextResponse.json({ error: "failed", message }, { status: 200 });
  }
}
