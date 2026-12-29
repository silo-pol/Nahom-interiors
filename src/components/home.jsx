import { Suspense, lazy, useState } from "react";
import { articles, business, process, projects, services, waLink } from "../data.js";
import { images } from "../assets/images.js";
import { Arrow, Counter, Reveal } from "./ui.jsx";

const ThreeHero = lazy(() => import("./ThreeHero.jsx"));

export function SectionHead({ eyebrow, title, accent, copy, dark = true }) {
  return (
    <Reveal>
      <p className="eyebrow text-bronze">{eyebrow}</p>
      <h2 className="display text-5xl sm:text-6xl lg:text-7xl mt-4">{title} {accent && <span className="serif-i text-bronze">{accent}</span>}</h2>
      {copy && <p className={`mt-5 max-w-xl text-lg leading-relaxed ${dark ? "text-cream/70" : "text-ink/65"}`}>{copy}</p>}
    </Reveal>
  );
}

function Hero({ go, onBook }) {
  return (
    <section className="relative min-h-[100dvh] flex flex-col justify-end overflow-hidden bg-forest-deep">
      <img src={images["villa-exterior"]} alt="Modern villa exterior designed by Nahom Interiors" className="hero-img absolute inset-0 w-full h-full object-cover object-[center_30%]" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/45 to-forest-deep/25" />
      <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/70 via-transparent to-transparent" />
      <Suspense fallback={null}><ThreeHero /></Suspense>

      <div className="relative max-w-[1440px] w-full mx-auto px-5 sm:px-10 pt-36 pb-10">
        <p className="rise eyebrow text-bronze" style={{ animationDelay: "100ms" }}>{business.tagline} — {business.city}</p>
        <h1 className="display mt-5 text-[17vw] sm:text-[13vw] lg:text-[10.5rem]">
          <span className="rise block" style={{ animationDelay: "220ms" }}>We shape</span>
          <span className="rise block" style={{ animationDelay: "360ms" }}><span className="serif-i text-bronze">spaces</span> you</span>
          <span className="rise block" style={{ animationDelay: "500ms" }}>live in</span>
        </h1>
        <div className="rise mt-8 flex flex-wrap items-center gap-5" style={{ animationDelay: "640ms" }}>
          <button onClick={onBook} className="group inline-flex items-center gap-2 bg-bronze text-forest-deep font-semibold px-8 py-4 rounded-full hover:bg-cream transition">
            Start a project <Arrow className="w-4 h-4 group-hover:translate-x-1 transition" />
          </button>
          <button onClick={() => go("#/work")} className="underline underline-offset-8 decoration-bronze hover:text-bronze transition font-medium">View our work</button>
          <p className="text-cream/70 max-w-sm">Homes, offices and hospitality interiors — designed, built and finished by one team.</p>
        </div>

        <div className="rise mt-14 grid grid-cols-2 lg:grid-cols-4 border-t border-cream/25" style={{ animationDelay: "780ms" }}>
          {business.stats.map((s) => (
            <div key={s.label} className="py-6 pr-6 border-r border-cream/15 last:border-r-0 pl-5 first:pl-0">
              <p className="display text-4xl sm:text-5xl text-bronze"><Counter value={s.value} suffix={s.suffix} /></p>
              <p className="text-sm text-cream/65 mt-1.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="hidden xl:flex gap-4 absolute right-10 top-32 flex-col items-end">
        {[projects[1], projects[2]].map((p, i) => (
          <button key={p.slug} onClick={() => go(`#/work/${p.slug}`)} className={`group relative overflow-hidden rounded-2xl border border-cream/20 ${i ? "mr-16" : ""}`} aria-label={p.title}>
            <img src={p.img} alt={p.title} className="zoom-img w-56 h-36 object-cover" loading="lazy" />
            <span className="absolute bottom-2 left-3 text-[11px] uppercase tracking-widest bg-black/45 backdrop-blur px-2.5 py-1 rounded-full">{p.category}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

function Marquee() {
  const items = services.map((s) => s.title).concat(["Turnkey Fit-out"]);
  const row = [...items, ...items];
  return (
    <div className="bg-ink text-cream py-5 overflow-hidden border-y border-linen/10" aria-hidden="true">
      <div className="marquee-track flex whitespace-nowrap w-max">
        {[0, 1].map((half) => (
          <span key={half} className="flex">
            {row.map((t, i) => (
              <span key={i} className="display text-2xl sm:text-3xl mx-6 flex items-center gap-12">{t}<span className="text-bronze text-lg">✦</span></span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ServicesGrid() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-14">
      {services.map((s, i) => (
        <Reveal key={s.n} delay={i * 80}>
          <article className="group h-full rounded-3xl border border-linen/20 bg-forest p-8 transition-colors duration-700 hover:bg-ink cursor-default">
            <p className="display text-5xl text-bronze/70 group-hover:text-bronze transition">{s.n}</p>
            <h3 className="display text-3xl mt-8">{s.title}</h3>
            <p className="text-cream/65 leading-relaxed mt-3">{s.body}</p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export function ProjectCard({ p, go, large = false }) {
  return (
    <button onClick={() => go(`#/work/${p.slug}`)} className="group relative block w-full text-left overflow-hidden rounded-3xl border border-linen/15 focus:outline-none focus:ring-2 focus:ring-bronze">
      <img src={p.img} alt={p.title} loading="lazy" className={`zoom-img w-full object-cover ${large ? "h-[520px]" : "h-[380px]"}`} />
      <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
      <span className="absolute top-5 left-5 text-[11px] uppercase tracking-[0.25em] bg-black/45 backdrop-blur px-3 py-1.5 rounded-full">{p.category}</span>
      <span className="absolute bottom-0 inset-x-0 p-6 flex items-end justify-between gap-4">
        <span>
          <span className="display block text-3xl sm:text-4xl">{p.title}</span>
          <span className="block text-cream/70 text-sm mt-1.5">{p.scope}</span>
        </span>
        <span className="shrink-0 w-12 h-12 rounded-full border border-cream/40 flex items-center justify-center group-hover:bg-bronze group-hover:text-forest-deep group-hover:border-bronze transition"><Arrow /></span>
      </span>
    </button>
  );
}

export function EnquiryForm({ compact = false }) {
  const [form, setForm] = useState({ name: "", phone: "", type: "Residential", details: "" });
  const submit = (e) => {
    e.preventDefault();
    const text = `Hello Nahom Interiors, my name is ${form.name}. Project type: ${form.type}. Phone: ${form.phone}. Details: ${form.details}`;
    window.open(waLink(text), "_blank", "noopener");
  };
  const field = "w-full bg-forest-deep/60 border border-linen/25 rounded-xl px-4 py-3.5 placeholder:text-cream/35 transition text-cream";
  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <label className="block"><span className="eyebrow text-cream/60">Full name *</span>
          <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" className={`${field} mt-2`} /></label>
        <label className="block"><span className="eyebrow text-cream/60">Phone / WhatsApp *</span>
          <input required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+251 …" className={`${field} mt-2`} /></label>
      </div>
      <label className="block"><span className="eyebrow text-cream/60">Project type</span>
        <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className={`${field} mt-2`}>
          {["Residential", "Commercial / Office", "Hospitality", "Renovation", "Custom Furniture", "Exterior"].map((t) => <option key={t} className="bg-forest">{t}</option>)}
        </select></label>
      <label className="block"><span className="eyebrow text-cream/60">Project details *</span>
        <textarea required rows={compact ? 3 : 5} value={form.details} onChange={(e) => setForm({ ...form, details: e.target.value })} placeholder="Tell us about your space, location and what you want to change…" className={`${field} mt-2 resize-none`} /></label>
      <button type="submit" className="group inline-flex items-center gap-2 bg-bronze text-forest-deep font-semibold px-8 py-4 rounded-full hover:bg-cream transition">
        Send enquiry <Arrow className="w-4 h-4 group-hover:translate-x-1 transition" />
      </button>
      <p className="text-sm text-cream/50">Sends straight to Nahom on WhatsApp — we reply within two working days.</p>
    </form>
  );
}

export default function Home({ go, onBook }) {
  return (
    <>
      <Hero go={go} onBook={onBook} />
      <Marquee />

      <section className="relative bg-cream text-ink overflow-hidden">
        <span aria-hidden="true" className="display absolute -top-6 right-0 text-[22vw] leading-none text-forest/[0.05] select-none pointer-events-none">Nahom</span>
        <div className="relative max-w-[1440px] mx-auto px-5 sm:px-10 py-24 sm:py-32 grid lg:grid-cols-2 gap-14 items-center">
          <div className="relative">
            <Reveal><img src={images["living-room"]} alt="Living room designed by Nahom Interiors" loading="lazy" className="rounded-3xl w-full h-[520px] object-cover" /></Reveal>
            <Reveal delay={150} className="absolute -bottom-8 -right-2 sm:right-8">
              <img src={images["wardrobe-detail"]} alt="Illuminated display shelving detail" loading="lazy" className="rounded-3xl w-52 sm:w-64 h-64 object-cover border-8 border-cream shadow-2xl" />
            </Reveal>
            <Reveal delay={250} className="absolute top-6 -left-1 sm:left-6">
              <div className="bg-forest text-cream rounded-2xl px-5 py-4 shadow-xl">
                <p className="display text-3xl text-bronze">100%</p>
                <p className="text-xs uppercase tracking-widest text-cream/70 mt-1">Design to handover</p>
              </div>
            </Reveal>
          </div>
          <div className="pt-10 lg:pt-0">
            <SectionHead dark={false} eyebrow="Who we are" title="Calm rooms," accent="crafted properly"
              copy="Nahom Interiors designs and finishes spaces across Addis Ababa — warm neutrals, honest wood, concealed light and furniture made for the exact wall it stands against. One team carries your project from first sketch to final styling." />
            <Reveal delay={120}>
              <div className="grid grid-cols-2 gap-x-8 gap-y-8 mt-12">
                {business.stats.map((s) => (
                  <div key={s.label} className="border-t-2 border-forest/15 pt-4">
                    <p className="display text-5xl text-forest"><Counter value={s.value} suffix={s.suffix} /></p>
                    <p className="text-ink/60 mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
              <button onClick={() => go("#/about")} className="group mt-12 inline-flex items-center gap-2 bg-forest text-cream font-semibold px-8 py-4 rounded-full hover:bg-bronze hover:text-forest-deep transition">
                Meet the studio <Arrow className="w-4 h-4 group-hover:translate-x-1 transition" />
              </button>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="services" className="bg-forest-deep">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-24 sm:py-32">
          <SectionHead eyebrow="What we do" title="Six services," accent="one team"
            copy="The same end-to-end offer from first idea to final finish — hire one service, or hand us the whole space." />
          <ServicesGrid />
        </div>
      </section>

      <section className="bg-cream text-ink">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-24 sm:py-32">
          <SectionHead dark={false} eyebrow="How we work" title="Four stages," accent="no surprises" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-14">
            {process.map((p, i) => (
              <Reveal key={p.n} delay={i * 90}>
                <article className="h-full rounded-3xl bg-paper border border-linen p-8">
                  <p className="display text-6xl text-bronze-deep/60">{p.n}</p>
                  <h3 className="display text-3xl mt-7 text-forest">{p.title}</h3>
                  <p className="text-ink/65 leading-relaxed mt-3">{p.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-forest">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-24 sm:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead eyebrow="Selected work" title="Recent" accent="designs" />
            <Reveal delay={100}>
              <button onClick={() => go("#/work")} className="group inline-flex items-center gap-2 border border-linen/35 font-semibold px-7 py-3.5 rounded-full hover:border-bronze hover:text-bronze transition">
                View all projects <Arrow className="w-4 h-4 group-hover:translate-x-1 transition" />
              </button>
            </Reveal>
          </div>
          <div className="grid md:grid-cols-12 gap-4 mt-14">
            <Reveal className="md:col-span-7"><ProjectCard p={projects[0]} go={go} large /></Reveal>
            <Reveal delay={120} className="md:col-span-5 md:mt-20"><ProjectCard p={projects[1]} go={go} /></Reveal>
            <Reveal className="md:col-span-5"><ProjectCard p={projects[2]} go={go} /></Reveal>
            <Reveal delay={120} className="md:col-span-7 md:-mt-10"><ProjectCard p={projects[4]} go={go} large /></Reveal>
          </div>
        </div>
      </section>

      <section className="bg-cream text-ink">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-24 sm:py-32">
          <SectionHead dark={false} eyebrow="Why Nahom" title="Designed here," accent="finished here"
            copy="No hand-offs between designer and builder, no imported guesswork — the person who draws your room is responsible for how it is finished." />
          <div className="grid md:grid-cols-3 gap-4 mt-14">
            {[
              ["See it before we build it", "Realistic 3D views of your actual rooms, so colours, furniture and lighting are approved before work begins."],
              ["Furniture made for your walls", "Wardrobes, shelving and joinery measured and built for your space — not squeezed in from a showroom."],
              ["One number to call", "Design, build and finishing under one roof. One schedule, one budget conversation, one point of responsibility."],
            ].map(([t, b], i) => (
              <Reveal key={t} delay={i * 90}>
                <article className="h-full rounded-3xl bg-paper border border-linen p-8">
                  <p className="text-bronze-deep text-2xl">✦</p>
                  <h3 className="display text-2xl mt-5 text-forest">{t}</h3>
                  <p className="text-ink/65 leading-relaxed mt-3">{b}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="flex flex-wrap items-end justify-between gap-6 mt-24">
            <SectionHead dark={false} eyebrow="Journal" title="Notes on" accent="good rooms" />
            <Reveal delay={100}>
              <button onClick={() => go("#/journal")} className="group inline-flex items-center gap-2 border border-forest/30 font-semibold px-7 py-3.5 rounded-full hover:border-bronze-deep hover:text-bronze-deep transition">
                All articles <Arrow className="w-4 h-4 group-hover:translate-x-1 transition" />
              </button>
            </Reveal>
          </div>
          <div className="grid md:grid-cols-3 gap-4 mt-12">
            {articles.map((a, i) => (
              <Reveal key={a.slug} delay={i * 90}>
                <button onClick={() => go(`#/journal/${a.slug}`)} className="group block w-full text-left h-full rounded-3xl overflow-hidden bg-paper border border-linen">
                  <span className="block overflow-hidden"><img src={a.img} alt="" loading="lazy" className="zoom-img w-full h-52 object-cover" /></span>
                  <span className="block p-7">
                    <span className="eyebrow text-bronze-deep">{a.category} · {a.read}</span>
                    <span className="display block text-2xl mt-3 text-forest group-hover:text-bronze-deep transition">{a.title}</span>
                    <span className="block text-ink/60 mt-2.5 leading-relaxed">{a.excerpt}</span>
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-forest-deep overflow-hidden">
        <span aria-hidden="true" className="ghost display absolute top-8 left-0 text-[20vw] leading-none select-none pointer-events-none">design</span>
        <div className="relative max-w-[1440px] mx-auto px-5 sm:px-10 py-24 sm:py-32 grid lg:grid-cols-2 gap-14">
          <div>
            <SectionHead eyebrow="Let's talk" title="Tell us about" accent="your space"
              copy="Call, message on WhatsApp, or send the enquiry — it lands directly with Nahom. We reply within two working days." />
            <Reveal delay={120}>
              <ul className="mt-10 space-y-4 text-lg">
                <li><a href={business.phoneHref} className="hover:text-bronze transition">{business.phoneDisplay}</a></li>
                <li><a href={business.instagram} target="_blank" rel="noreferrer" className="hover:text-bronze transition">Instagram {business.instagramHandle}</a></li>
                <li><a href={business.tiktok} target="_blank" rel="noreferrer" className="hover:text-bronze transition">TikTok {business.tiktokHandle}</a></li>
                <li className="text-cream/60">{business.city} · {business.hours}</li>
              </ul>
              <button onClick={onBook} className="group mt-10 inline-flex items-center gap-2 border border-bronze text-bronze font-semibold px-8 py-4 rounded-full hover:bg-bronze hover:text-forest-deep transition">
                Book a free consultation <Arrow className="w-4 h-4 group-hover:translate-x-1 transition" />
              </button>
            </Reveal>
          </div>
          <Reveal delay={150}><EnquiryForm /></Reveal>
        </div>
      </section>
    </>
  );
}
