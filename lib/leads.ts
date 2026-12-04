export interface Lead {
  id: string;
  name: string;
  email: string;
  question: string;
  capturedAt: string;
}

// In-memory store — resets on server restart (fine for demo)
const leads: Lead[] = [];

export function saveLead(data: Omit<Lead, "id" | "capturedAt">): Lead {
  const lead: Lead = {
    ...data,
    id: Math.random().toString(36).slice(2, 10),
    capturedAt: new Date().toISOString(),
  };
  leads.push(lead);
  console.log("\n[LEAD CAPTURED]", JSON.stringify(lead, null, 2));
  return lead;
}

export function getLeads(): Lead[] {
  return [...leads];
}

// ---- Appointment bookings (from the website booking form) ----
export interface Booking {
  id: string;
  name: string;
  phone: string;
  service: string;
  date: string;
  note: string;
  bookedAt: string;
}

const bookings: Booking[] = [];

export function saveBooking(data: Omit<Booking, "id" | "bookedAt">): Booking {
  const booking: Booking = {
    ...data,
    id: Math.random().toString(36).slice(2, 10),
    bookedAt: new Date().toISOString(),
  };
  bookings.push(booking);
  console.log("\n[APPOINTMENT REQUESTED]", JSON.stringify(booking, null, 2));
  return booking;
}

export function getBookings(): Booking[] {
  return [...bookings];
}
