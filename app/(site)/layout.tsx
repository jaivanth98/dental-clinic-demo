import business from "@/config/business";
import Nav from "../components/Nav";
import ChatWidget from "../components/ChatWidget";
import WhatsAppButton from "../components/site/WhatsAppButton";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="grain" aria-hidden="true" />
      <Nav />
      <main className="flex-1">{children}</main>

      <footer
        className="text-porcelain"
        style={{
          background:
            "radial-gradient(90% 140% at 50% 0%, #15524620 0%, transparent 55%), var(--color-spruce)",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 py-14">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <a href="#home" className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-porcelain/10 flex items-center justify-center">
                <svg width="20" height="12" viewBox="0 0 26 14" fill="none" aria-hidden="true">
                  <path d="M2 2 C 3 13, 23 13, 24 2" stroke="var(--color-mint)" strokeWidth={2.4} strokeLinecap="round" />
                </svg>
              </span>
              <span className="font-display text-xl">{business.businessName}</span>
            </a>
            <nav className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-porcelain/70">
              <a href="#services" className="hover:text-mint transition-colors">Services</a>
              <a href="#doctors" className="hover:text-mint transition-colors">Doctors</a>
              <a href="#reviews" className="hover:text-mint transition-colors">Reviews</a>
              <a href="#book" className="hover:text-mint transition-colors">Book</a>
              <a href="#contact" className="hover:text-mint transition-colors">Visit</a>
            </nav>
          </div>
          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-porcelain/50">
            <span>© {new Date().getFullYear()} {business.businessName}. All rights reserved.</span>
            <span>{business.poweredByLabel}</span>
          </div>
        </div>
      </footer>

      {/* Floating actions */}
      <WhatsAppButton />
      <ChatWidget />
    </div>
  );
}
