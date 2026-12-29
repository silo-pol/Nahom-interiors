import { useEffect, useState } from "react";
import { business, waLink } from "../data.js";
import { Arrow, InstagramIcon, PhoneIcon, TikTokIcon, WhatsAppIcon } from "./ui.jsx";

export const navItems = [
  { label: "Home", hash: "#/" },
  { label: "About", hash: "#/about" },
  { label: "Services", hash: "#/services" },
  { label: "Work", hash: "#/work" },
  { label: "Listings", hash: "#/listings" },
  { label: "Journal", hash: "#/journal" },
  { label: "Booking", action: "booking" },
  { label: "Contact", hash: "#/contact" },
];

export function Header({ route, go, onBook }) {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { document.body.style.overflow = menu ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [menu]);

  const navigate = (item) => {
    setMenu(false);
    if (item.action === "booking") { setTimeout(onBook, 60); return; }
    go(item.hash);
  };

  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-[60] transition-all duration-500 ${scrolled ? "bg-forest-deep/85 backdrop-blur-md border-b border-linen/15 py-3" : "bg-transparent py-5"}`}>
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 flex items-center justify-between gap-4">
          <button onClick={() => go("#/")} className="flex items-center gap-3 text-left" aria-label="Nahom Interiors home">
            <span className="w-10 h-10 rounded-xl bg-bronze text-forest-deep font-serif text-2xl flex items-center justify-center" style={{ fontFamily: "var(--font-serif)" }}>N</span>
            <span className="leading-none">
              <span className="display text-xl tracking-wide block">Nahom</span>
              <span className="eyebrow text-bronze !text-[9px]">Interiors</span>
            </span>
          </button>
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
            {navItems.slice(0, 6).map((item) => (
              <button key={item.label} onClick={() => navigate(item)}
                className={`text-[12px] uppercase tracking-[0.22em] font-medium transition hover:text-bronze ${route === item.hash ? "text-bronze" : "text-cream/85"}`}>
                {item.label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <a href={business.phoneHref} aria-label={`Call ${business.phoneDisplay}`} className="w-11 h-11 rounded-full border border-linen/30 flex items-center justify-center hover:border-bronze hover:text-bronze transition"><PhoneIcon className="w-5 h-5" /></a>
            <button onClick={onBook} className="hidden md:inline-flex items-center gap-2 bg-bronze text-forest-deep font-semibold text-sm px-6 py-3 rounded-full hover:bg-cream transition">Book a Consultation</button>
            <button onClick={() => setMenu(true)} aria-label="Open menu" className="w-11 h-11 rounded-full border border-linen/30 flex flex-col items-center justify-center gap-[5px] hover:border-bronze transition">
              <span className="w-5 h-[2px] bg-cream" /><span className="w-5 h-[2px] bg-bronze" /><span className="w-5 h-[2px] bg-cream" />
            </button>
          </div>
        </div>
      </header>

      {menu && (
        <div className="fixed inset-0 z-[70] bg-forest text-cream fade-in overflow-y-auto" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-5 flex items-center justify-between">
            <span className="display text-xl">Nahom <span className="text-bronze">Interiors</span></span>
            <button onClick={() => setMenu(false)} aria-label="Close menu" className="w-11 h-11 rounded-full border border-linen/30 hover:border-bronze hover:text-bronze transition text-2xl leading-none">×</button>
          </div>
          <nav className="max-w-[1440px] mx-auto px-5 sm:px-10 pb-16" aria-label="Full menu">
            {navItems.map((item, i) => (
              <button key={item.label} onClick={() => navigate(item)}
                className="fade-slide group w-full flex items-baseline gap-5 text-left py-3 sm:py-4 border-b border-linen/15"
                style={{ animationDelay: `${i * 55}ms` }}>
                <span className="text-bronze text-sm font-semibold">0{i + 1}</span>
                <span className="display text-5xl sm:text-7xl group-hover:text-bronze group-hover:translate-x-3 transition-all duration-500">{item.label}</span>
                <Arrow className="w-6 h-6 ml-auto opacity-0 group-hover:opacity-100 text-bronze transition" />
              </button>
            ))}
            <div className="fade-slide mt-10 flex flex-wrap items-center gap-4" style={{ animationDelay: "480ms" }}>
              <a href={business.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="w-12 h-12 rounded-full border border-linen/30 flex items-center justify-center hover:border-bronze hover:text-bronze transition"><InstagramIcon /></a>
              <a href={business.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok" className="w-12 h-12 rounded-full border border-linen/30 flex items-center justify-center hover:border-bronze hover:text-bronze transition"><TikTokIcon /></a>
              <a href={waLink("Hello Nahom Interiors, I would like to discuss a project.")} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="w-12 h-12 rounded-full border border-linen/30 flex items-center justify-center hover:border-bronze hover:text-bronze transition"><WhatsAppIcon /></a>
              <a href={business.phoneHref} className="text-lg hover:text-bronze transition">{business.phoneDisplay}</a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}

export function Footer({ go, onBook }) {
  return (
    <footer className="bg-[#081a14] border-t border-linen/15">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 pt-20 pb-10">
        <button onClick={onBook} className="group block text-left">
          <span className="eyebrow text-bronze">Have a space in mind?</span>
          <span className="display block text-[13vw] sm:text-8xl lg:text-9xl mt-4 group-hover:text-bronze transition-colors duration-500">Start a <span className="serif-i text-bronze group-hover:text-cream transition-colors duration-500">project</span></span>
        </button>
        <div className="grid sm:grid-cols-3 gap-10 mt-16 pt-10 border-t border-linen/15">
          <div>
            <p className="display text-2xl">Nahom <span className="text-bronze">Interiors</span></p>
            <p className="text-cream/60 mt-3 max-w-xs">Interior design & finishing for homes, offices and hospitality spaces — designed, built and finished end to end.</p>
            <div className="flex gap-3 mt-6">
              <a href={business.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="w-11 h-11 rounded-full border border-linen/25 flex items-center justify-center hover:border-bronze hover:text-bronze transition"><InstagramIcon className="w-5 h-5" /></a>
              <a href={business.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok" className="w-11 h-11 rounded-full border border-linen/25 flex items-center justify-center hover:border-bronze hover:text-bronze transition"><TikTokIcon className="w-5 h-5" /></a>
              <a href={waLink("Hello Nahom Interiors, I would like to discuss a project.")} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="w-11 h-11 rounded-full border border-linen/25 flex items-center justify-center hover:border-bronze hover:text-bronze transition"><WhatsAppIcon className="w-5 h-5" /></a>
            </div>
          </div>
          <nav aria-label="Footer">
            <p className="eyebrow text-bronze mb-5">Explore</p>
            <ul className="space-y-3 text-cream/80">
              {navItems.map((item) => (
                <li key={item.label}>
                  <button className="hover:text-bronze transition" onClick={() => (item.action === "booking" ? onBook() : go(item.hash))}>{item.label}</button>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="eyebrow text-bronze mb-5">Get in touch</p>
            <ul className="space-y-3 text-cream/80">
              <li><a href={business.phoneHref} className="hover:text-bronze transition text-lg">{business.phoneDisplay}</a></li>
              <li><a href={business.instagram} target="_blank" rel="noreferrer" className="hover:text-bronze transition">Instagram {business.instagramHandle}</a></li>
              <li><a href={business.tiktok} target="_blank" rel="noreferrer" className="hover:text-bronze transition">TikTok {business.tiktokHandle}</a></li>
              <li>{business.city}</li>
              <li className="text-cream/55">{business.hours}</li>
            </ul>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-3 mt-14 pt-6 border-t border-linen/10 text-sm text-cream/45">
          <p>© {new Date().getFullYear()} Nahom Interiors. All rights reserved.</p>
          <p>We shape spaces.</p>
        </div>
      </div>
    </footer>
  );
}

export function FloatingActions({ onBook }) {
  const [chat, setChat] = useState(false);
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const chips = [
    { label: "Book a free consultation", action: () => { setChat(false); onBook(); } },
    { label: "See services & pricing", href: waLink("Hello Nahom Interiors, please share your services and pricing.") },
    { label: "Discuss my project", href: waLink("Hello Nahom Interiors, I would like to discuss my project.") },
    { label: "Call Nahom", href: business.phoneHref },
  ];
  return (
    <>
      {chat && (
        <div className="fade-slide fixed bottom-24 right-5 z-[65] w-[min(340px,calc(100vw-40px))] bg-paper text-ink rounded-3xl shadow-2xl overflow-hidden border border-linen">
          <div className="bg-forest text-cream px-5 py-4 flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-bronze text-forest-deep flex items-center justify-center text-xl" style={{ fontFamily: "var(--font-serif)" }}>N</span>
            <div>
              <p className="font-semibold leading-tight">Nahom Assistant</p>
              <p className="text-xs text-cream/65">Typically replies within working hours</p>
            </div>
            <button onClick={() => setChat(false)} aria-label="Close chat" className="ml-auto text-2xl leading-none hover:text-bronze">×</button>
          </div>
          <div className="p-5">
            <p className="bg-cream rounded-2xl rounded-tl-md px-4 py-3 text-[15px]">Selam! 👋 Thinking about a home, office or renovation? Choose a quick option and we will take it from there.</p>
            <div className="flex flex-wrap gap-2 mt-4">
              {chips.map((c) => c.href ? (
                <a key={c.label} href={c.href} {...(c.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} className="text-sm border border-bronze-deep/50 text-bronze-deep font-medium px-3.5 py-2 rounded-full hover:bg-bronze hover:text-forest-deep transition">{c.label}</a>
              ) : (
                <button key={c.label} onClick={c.action} className="text-sm border border-bronze-deep/50 text-bronze-deep font-medium px-3.5 py-2 rounded-full hover:bg-bronze hover:text-forest-deep transition">{c.label}</button>
              ))}
            </div>
            <a href={waLink("Hello Nahom Interiors, ")} target="_blank" rel="noreferrer" className="mt-5 flex items-center justify-center gap-2 bg-[#25d366] text-[#0b241c] font-semibold py-3.5 rounded-full hover:brightness-110 transition">
              <WhatsAppIcon className="w-5 h-5" /> Message on WhatsApp
            </a>
          </div>
        </div>
      )}
      <div className="fixed bottom-5 right-5 z-[65] flex flex-col items-end gap-3">
        {showTop && (
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top" className="fade-in w-11 h-11 rounded-full bg-forest border border-linen/30 text-cream flex items-center justify-center hover:border-bronze hover:text-bronze transition shadow-lg">↑</button>
        )}
        <button onClick={() => setChat(!chat)} aria-label="Chat with Nahom Interiors" className="pulse-ring relative w-14 h-14 rounded-full bg-bronze text-forest-deep flex items-center justify-center shadow-xl hover:bg-cream transition">
          <WhatsAppIcon className="w-7 h-7" />
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-600 text-white text-[11px] font-bold flex items-center justify-center">1</span>
        </button>
      </div>
    </>
  );
}
