import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const ALLOWED = ["image/png", "image/jpeg", "image/gif", "image/webp"];

export async function POST(req: NextRequest) {
  const { image, mediaType, question } = await req.json();

  if (!image || !ALLOWED.includes(mediaType)) {
    return NextResponse.json({ error: "Provide a PNG, JPEG, GIF, or WebP image." }, { status: 400 });
  }
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ error: "no_key", message: "ANTHROPIC_API_KEY is not set." }, { status: 200 });
  }

  try {
    const msg = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 500,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: { type: "base64", media_type: mediaType, data: image },
            },
            {
              type: "text",
              text:
                (question?.trim() ||
                  "A customer sent this screenshot to support. Describe what it shows and what the issue likely is, then suggest the next step.") +
                " Keep it concise.",
            },
          ],
        },
      ],
    });

    const text = msg.content.find((b) => b.type === "text")?.text?.trim() ?? "";
    return NextResponse.json({ text });
  } catch (err) {
    const raw = err instanceof Error ? err.message : String(err);
    console.error("[vision] error:", raw);
    const message = /credit balance is too low/i.test(raw)
      ? "The Anthropic account is out of credits. Add credits to run this demo."
      : "Couldn't analyze the image. Try a smaller PNG or JPEG.";
    return NextResponse.json({ error: "failed", message }, { status: 200 });
  }
}
