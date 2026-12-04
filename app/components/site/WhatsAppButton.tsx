"use client";

import business from "@/config/business";

export default function WhatsAppButton() {
  const href = `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(
    business.whatsappMessage
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 left-6 z-50 flex items-center gap-2 pl-3 pr-4 py-3 rounded-full shadow-xl text-white font-semibold text-sm transition-all hover:-translate-y-0.5 hover:shadow-2xl"
      style={{ background: "#25D366" }}
    >
      <svg className="w-6 h-6" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
        <path d="M16.004 3C9.383 3 4 8.383 4 15.004c0 2.118.553 4.186 1.605 6.012L4 29l8.17-1.57a11.93 11.93 0 005.834 1.487h.005C22.62 28.917 28 23.534 28 16.914 28 9.383 22.62 3 16.004 3zm0 21.82h-.004a9.9 9.9 0 01-5.043-1.38l-.362-.215-4.85.932.966-4.73-.236-.375a9.86 9.86 0 01-1.51-5.27c0-5.49 4.47-9.96 9.97-9.96 2.66 0 5.16 1.037 7.04 2.92a9.88 9.88 0 012.915 7.045c0 5.49-4.47 9.96-9.96 9.96zm5.46-7.46c-.3-.15-1.77-.874-2.044-.973-.274-.1-.474-.15-.673.15-.2.3-.773.973-.948 1.173-.174.2-.349.225-.648.075-.3-.15-1.264-.466-2.408-1.486-.89-.794-1.49-1.774-1.665-2.074-.174-.3-.019-.462.131-.611.135-.134.3-.349.449-.524.15-.174.2-.299.3-.498.1-.2.05-.374-.025-.524-.075-.15-.673-1.623-.922-2.223-.243-.583-.49-.504-.673-.513l-.573-.01c-.2 0-.524.075-.798.374-.274.3-1.047 1.024-1.047 2.497s1.072 2.896 1.222 3.096c.15.2 2.11 3.222 5.11 4.518.714.308 1.272.492 1.706.63.717.228 1.37.196 1.886.119.575-.086 1.77-.724 2.02-1.423.25-.7.25-1.298.175-1.423-.074-.125-.274-.2-.573-.35z" />
      </svg>
      WhatsApp
    </a>
  );
}
