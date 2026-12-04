import { NextRequest, NextResponse } from "next/server";
import { saveBooking, getBookings } from "@/lib/leads";

export async function POST(req: NextRequest) {
  const { name, phone, service, date, note } = await req.json();

  if (!name || !phone) {
    return NextResponse.json({ error: "Name and phone are required" }, { status: 400 });
  }

  const booking = saveBooking({
    name,
    phone,
    service: service || "Not specified",
    date: date || "",
    note: note || "",
  });

  return NextResponse.json({ success: true, booking });
}

export async function GET() {
  return NextResponse.json({ bookings: getBookings() });
}
