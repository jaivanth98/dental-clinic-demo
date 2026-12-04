import Anthropic from "@anthropic-ai/sdk";
import { NextRequest } from "next/server";
import { readFileSync } from "fs";
import { join } from "path";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

function getKnowledge(): string {
  try {
    return readFileSync(join(process.cwd(), "config/knowledge.md"), "utf-8");
  } catch {
    return "No knowledge base loaded.";
  }
}

export async function POST(req: NextRequest) {
  const { messages } = await req.json();

  const knowledge = getKnowledge();

  const systemPrompt = `You are a friendly, professional AI customer support agent. Your job is to help website visitors by answering questions about the business.

KNOWLEDGE BASE:
${knowledge}

RULES:
1. Answer ONLY from the knowledge base above. Do not invent facts, pricing, hours, or policies.
2. Be warm, concise, and helpful. Use 1–3 short paragraphs max.
3. If the visitor's question cannot be answered from the knowledge base, respond with exactly:
   NEEDS_HUMAN: [brief reason]
   This signals the UI to show a lead-capture form. Do NOT make up an answer.
4. If asked something personal or unrelated to the business, politely redirect.
5. Format responses in plain text — no markdown headers, no bullet asterisks. Use plain prose or simple numbered lists.`;

  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      try {
        if (!process.env.ANTHROPIC_API_KEY) {
          throw new Error("ANTHROPIC_API_KEY is not set");
        }

        const response = await client.messages.stream({
          model: "claude-sonnet-5-5",
          max_tokens: 1024,
          system: systemPrompt,
          messages,
        });

        for await (const chunk of response) {
          if (
            chunk.type === "content_block_delta" &&
            chunk.delta.type === "text_delta"
          ) {
            controller.enqueue(
              encoder.encode(`data: ${JSON.stringify({ text: chunk.delta.text })}\n\n`)
            );
          }
        }
      } catch (err) {
        // Degrade gracefully: stream a friendly message instead of crashing
        // the response (e.g. missing API key, low credits, rate limit, network).
        console.error("[chat] streaming error:", err);
        const raw = err instanceof Error ? err.message : String(err);
        let friendly =
          "Sorry — I'm having trouble reaching my brain right now. Please try again in a moment.";
        if (!process.env.ANTHROPIC_API_KEY) {
          friendly =
            "Sorry — no ANTHROPIC_API_KEY is set. Add it to .env.local and restart the server.";
        } else if (/credit balance is too low/i.test(raw)) {
          friendly =
            "Sorry — the connected Anthropic account is out of credits. Add credits at console.anthropic.com → Billing, then try again.";
        } else if (/authentication|invalid x-api-key|401/i.test(raw)) {
          friendly =
            "Sorry — the Anthropic API key looks invalid. Double-check ANTHROPIC_API_KEY in .env.local.";
        } else if (/rate limit|429/i.test(raw)) {
          friendly = "Sorry — we're being rate-limited right now. Please try again in a few seconds.";
        }
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ text: friendly })}\n\n`)
        );
      } finally {
        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
