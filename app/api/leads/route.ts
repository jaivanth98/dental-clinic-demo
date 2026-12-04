import { NextRequest, NextResponse } from "next/server";
import { saveLead, getLeads } from "@/lib/leads";

export async function POST(req: NextRequest) {
  const { name, email, question } = await req.json();

  if (!name || !email || !question) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const lead = saveLead({ name, email, question });
  return NextResponse.json({ success: true, lead });
}

export async function GET() {
  return NextResponse.json({ leads: getLeads() });
}
