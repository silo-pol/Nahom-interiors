import { useCallback, useEffect, useState } from "react";
import BookingModal from "./components/Booking.jsx";
import { FloatingActions, Footer, Header } from "./components/chrome.jsx";
import Home from "./components/home.jsx";
import { About, Article, Contact, Journal, Listings, NotFound, ProjectDetail, Services, Work } from "./components/pages.jsx";

const titles = {
  "#/": "Nahom Interiors — Interior Design & Finishing, Addis Ababa",
  "#/about": "About — Nahom Interiors",
  "#/services": "Services — Nahom Interiors",
  "#/work": "Work — Nahom Interiors",
  "#/listings": "Design Packages — Nahom Interiors",
  "#/journal": "Journal — Nahom Interiors",
  "#/contact": "Contact — Nahom Interiors",
};

export default function App() {
  const [route, setRoute] = useState(() => window.location.hash || "#/");
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    const onHash = () => setRoute(window.location.hash || "#/");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    document.title = titles[route] || "Nahom Interiors — We Shape Spaces";
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [route]);

  const go = useCallback((hash) => {
    if (window.location.hash === hash) window.scrollTo({ top: 0, behavior: "smooth" });
    else window.location.hash = hash;
  }, []);
  const onBook = useCallback(() => setBooking(true), []);

  let page;
  if (route === "#/" || route === "#" || route === "") page = <Home go={go} onBook={onBook} />;
  else if (route === "#/about") page = <About go={go} onBook={onBook} />;
  else if (route === "#/services") page = <Services onBook={onBook} />;
  else if (route === "#/work") page = <Work go={go} />;
  else if (route.startsWith("#/work/")) page = <ProjectDetail slug={route.slice(7)} go={go} onBook={onBook} />;
  else if (route === "#/listings") page = <Listings onBook={onBook} />;
  else if (route === "#/journal") page = <Journal go={go} />;
  else if (route.startsWith("#/journal/")) page = <Article slug={route.slice(10)} go={go} onBook={onBook} />;
  else if (route === "#/contact") page = <Contact onBook={onBook} />;
  else page = <NotFound go={go} />;

  return (
    <div className="min-h-dvh bg-forest-deep text-cream">
      <Header route={route} go={go} onBook={onBook} />
      <main key={route}>{page}</main>
      <Footer go={go} onBook={onBook} />
      <FloatingActions onBook={onBook} />
      <BookingModal open={booking} onClose={() => setBooking(false)} />
    </div>
  );
}
