import { useMemo, useState } from "react";
import { articles, business, listings, process, projects, waLink } from "../data.js";
import { images } from "../assets/images.js";
import { Arrow, Counter, InstagramIcon, PhoneIcon, Reveal, TikTokIcon, WhatsAppIcon } from "./ui.jsx";
import { EnquiryForm, ProjectCard, SectionHead, ServicesGrid } from "./home.jsx";

function PageHero({ eyebrow, title, accent, copy, img }) {
  return (
    <section className="relative bg-forest-deep overflow-hidden">
      {img && <>
        <img src={img} alt="" className="hero-img absolute inset-0 w-full h-full object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/55 to-forest-deep/40" />
      </>}
      <div className="relative max-w-[1440px] mx-auto px-5 sm:px-10 pt-44 pb-20">
        <p className="rise eyebrow text-bronze">{eyebrow}</p>
        <h1 className="rise display text-6xl sm:text-8xl mt-5" style={{ animationDelay: "120ms" }}>{title} {accent && <span className="serif-i text-bronze">{accent}</span>}</h1>
        {copy && <p className="rise mt-6 max-w-xl text-lg text-cream/75 leading-relaxed" style={{ animationDelay: "240ms" }}>{copy}</p>}
      </div>
    </section>
  );
}

export function About({ go, onBook }) {
  return (
    <>
      <PageHero eyebrow="About the studio" title="Rooms with" accent="a point of view" img={images["master-bedroom"]}
        copy="Nahom Interiors is an Addis Ababa design and finishing studio. We believe a premium room is a calm room — warm materials, honest light and furniture that belongs exactly where it stands." />
      <section className="bg-cream text-ink">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-24 grid lg:grid-cols-2 gap-14 items-center">
          <Reveal><img src={images["wardrobe-wall"]} alt="Illuminated wardrobe wall by Nahom Interiors" loading="lazy" className="rounded-3xl w-full h-[560px] object-cover" /></Reveal>
          <div>
            <SectionHead dark={false} eyebrow="Our story" title="One team," accent="start to finish"
              copy="Most interior projects fail in the hand-off — the designer draws one thing, the builder builds another, and the client pays for the difference. Nahom Interiors removes the hand-off. The same team that plans your space designs the furniture, selects the materials and supervises the finishing, so what you approve in 3D is what you walk into." />
            <Reveal delay={120}>
              <div className="grid grid-cols-2 gap-x-8 gap-y-8 mt-12">
                {business.stats.map((s) => (
                  <div key={s.label} className="border-t-2 border-forest/15 pt-4">
                    <p className="display text-5xl text-forest"><Counter value={s.value} suffix={s.suffix} /></p>
                    <p className="text-ink/60 mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="bg-forest-deep">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-24">
          <SectionHead eyebrow="What we stand for" title="Principles we" accent="build by" />
          <div className="grid md:grid-cols-3 gap-4 mt-14">
            {[
              ["Craftsmanship first", "Aligned grain, clean shadow gaps, concealed fixings. The details you cannot name are the ones you feel every day."],
              ["Tailored, never templated", "Every wardrobe, shelf and palette is composed for your walls and your light — no catalogue rooms."],
              ["Transparent & on time", "Agreed scope, agreed schedule, progress shared as we build. Surprises belong in the reveal, not the invoice."],
            ].map(([t, b], i) => (
              <Reveal key={t} delay={i * 90}>
                <article className="h-full rounded-3xl border border-linen/20 bg-forest p-8">
                  <p className="text-bronze text-2xl">✦</p>
                  <h3 className="display text-2xl mt-5">{t}</h3>
                  <p className="text-cream/65 leading-relaxed mt-3">{b}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal delay={150}>
            <div className="mt-16 rounded-3xl overflow-hidden relative">
              <img src={images["facade-detail"]} alt="Facade and garden detail" loading="lazy" className="w-full h-[420px] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/85 to-transparent flex items-center">
                <div className="p-8 sm:p-12 max-w-lg">
                  <h3 className="display text-4xl sm:text-5xl">Let's design something <span className="serif-i text-bronze">timeless</span></h3>
                  <div className="flex flex-wrap gap-3 mt-7">
                    <button onClick={onBook} className="bg-bronze text-forest-deep font-semibold px-7 py-3.5 rounded-full hover:bg-cream transition">Book a Consultation</button>
                    <button onClick={() => go("#/work")} className="border border-cream/40 font-semibold px-7 py-3.5 rounded-full hover:border-bronze hover:text-bronze transition">See the work</button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export function Services({ onBook }) {
  return (
    <>
      <PageHero eyebrow="Services" title="What we" accent="do" img={images["living-room"]}
        copy="Six services that cover a space completely — from the first layout sketch to the last styled shelf." />
      <section className="bg-forest-deep">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 pb-24">
          <ServicesGrid />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-20">
            {process.map((p, i) => (
              <Reveal key={p.n} delay={i * 90}>
                <article className="h-full rounded-3xl border border-linen/20 p-8">
                  <p className="display text-5xl text-bronze/70">{p.n}</p>
                  <h3 className="display text-2xl mt-6">{p.title}</h3>
                  <p className="text-cream/65 leading-relaxed mt-3">{p.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal delay={120}>
            <div className="text-center mt-20">
              <h2 className="display text-5xl sm:text-6xl">Not sure where to <span className="serif-i text-bronze">start?</span></h2>
              <p className="text-cream/70 mt-4">Book a free 30-minute consultation and we will map the right service to your space.</p>
              <button onClick={onBook} className="group mt-8 inline-flex items-center gap-2 bg-bronze text-forest-deep font-semibold px-8 py-4 rounded-full hover:bg-cream transition">Book free consultation <Arrow className="w-4 h-4 group-hover:translate-x-1 transition" /></button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

const categories = ["All", ...new Set(projects.map((p) => p.category))];

export function Work({ go }) {
  const [cat, setCat] = useState("All");
  const shown = cat === "All" ? projects : projects.filter((p) => p.category === cat);
  return (
    <>
      <PageHero eyebrow="Portfolio" title="Selected" accent="work" img={images["bedroom-curtains"]}
        copy="Design concepts and finished spaces by Nahom Interiors — bedrooms, living spaces, custom furniture and exteriors." />
      <section className="bg-forest">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 pb-28">
          <div className="flex flex-wrap gap-2.5 -mt-2 mb-12" role="tablist" aria-label="Filter projects">
            {categories.map((c) => (
              <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
                className={`px-5 py-2.5 rounded-full border text-sm font-medium transition ${cat === c ? "bg-bronze text-forest-deep border-bronze font-semibold" : "border-linen/30 hover:border-bronze hover:text-bronze"}`}>{c}</button>
            ))}
            <span className="ml-auto text-cream/55 text-sm self-center">{shown.length} project{shown.length === 1 ? "" : "s"}</span>
          </div>
          <div className="grid md:grid-cols-2 gap-4" key={cat}>
            {shown.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 110} className={i % 3 === 0 ? "md:col-span-2" : ""}>
                <ProjectCard p={p} go={go} large={i % 3 === 0} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function ProjectDetail({ slug, go, onBook }) {
  const idx = projects.findIndex((p) => p.slug === slug);
  const p = projects[idx] || projects[0];
  const next = projects[(idx + 1) % projects.length];
  const related = projects.filter((x) => x.slug !== p.slug && x.category === p.category).slice(0, 2);
  return (
    <>
      <section className="relative bg-forest-deep">
        <img src={p.img} alt={p.title} className="hero-img w-full h-[78dvh] object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-transparent to-forest-deep/30" />
        <div className="absolute bottom-0 inset-x-0">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 pb-12">
            <button onClick={() => go("#/work")} className="text-sm underline underline-offset-4 hover:text-bronze transition">← All projects</button>
            <p className="eyebrow text-bronze mt-6">{p.category}</p>
            <h1 className="display text-6xl sm:text-8xl mt-3">{p.title}</h1>
          </div>
        </div>
      </section>
      <section className="bg-cream text-ink">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-20 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-2xl leading-relaxed" style={{ fontFamily: "var(--font-serif)" }}>{p.blurb}</p>
              <p className="text-ink/65 leading-relaxed mt-6 text-lg">Every Nahom Interiors project begins with the plan — circulation, storage and light — before a single finish is chosen. Materials are then composed as one warm family, furniture is made for the exact walls it serves, and concealed lighting layers the room from morning to night.</p>
              <p className="text-ink/65 leading-relaxed mt-4 text-lg">Want a space like this? Book a free consultation and bring photos of your room — we will talk through what is possible within your budget.</p>
              <button onClick={onBook} className="group mt-9 inline-flex items-center gap-2 bg-forest text-cream font-semibold px-8 py-4 rounded-full hover:bg-bronze hover:text-forest-deep transition">Start a similar project <Arrow className="w-4 h-4 group-hover:translate-x-1 transition" /></button>
            </Reveal>
          </div>
          <Reveal delay={120} className="lg:col-span-5">
            <dl className="rounded-3xl bg-paper border border-linen divide-y divide-linen">
              {[["Category", p.category], ["Scope", p.scope], ["Palette", p.palette], ["Studio", "Nahom Interiors"], ["Location", business.city]].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 px-7 py-5">
                  <dt className="eyebrow text-taupe pt-1">{k}</dt>
                  <dd className="font-medium text-right">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
        {related.length > 0 && (
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 pb-24">
            <SectionHead dark={false} eyebrow="More like this" title="Related" accent="work" />
            <div className="grid md:grid-cols-2 gap-4 mt-12">
              {related.map((r) => <Reveal key={r.slug}><ProjectCard p={r} go={go} /></Reveal>)}
            </div>
          </div>
        )}
      </section>
      <button onClick={() => go(`#/work/${next.slug}`)} className="group relative block w-full text-left overflow-hidden">
        <img src={next.img} alt="" loading="lazy" className="zoom-img w-full h-[380px] object-cover" />
        <span className="absolute inset-0 bg-forest-deep/65 group-hover:bg-forest-deep/50 transition" />
        <span className="absolute inset-0 flex flex-col items-center justify-center text-center px-5">
          <span className="eyebrow text-bronze">Next project</span>
          <span className="display text-5xl sm:text-7xl mt-3">{next.title}</span>
        </span>
      </button>
    </>
  );
}

export function Listings({ onBook }) {
  const cats = ["All", ...new Set(listings.map((l) => l.category))];
  const [cat, setCat] = useState("All");
  const [query, setQuery] = useState("");
  const [postOpen, setPostOpen] = useState(false);
  const shown = useMemo(() => listings.filter((l) =>
    (cat === "All" || l.category === cat) &&
    (l.title + l.category + l.location).toLowerCase().includes(query.toLowerCase())
  ), [cat, query]);

  return (
    <>
      <PageHero eyebrow="Listings" title="Design" accent="packages" img={images["wardrobe-wall"]}
        copy="Ready-to-commission design packages from the studio. Prices depend on your space — tap call or WhatsApp for a quote, or post your own request." />
      <section className="bg-forest">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 pb-28">
          <div className="flex flex-col lg:flex-row gap-4 lg:items-center">
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search packages…" aria-label="Search listings"
              className="lg:w-80 bg-forest-deep/70 border border-linen/25 rounded-full px-6 py-3.5 placeholder:text-cream/40 transition" />
            <div className="flex gap-2.5 overflow-x-auto pb-1 -mx-5 px-5 lg:mx-0 lg:px-0">
              {cats.map((c) => (
                <button key={c} onClick={() => setCat(c)}
                  className={`shrink-0 px-5 py-2.5 rounded-full border text-sm font-medium transition ${cat === c ? "bg-bronze text-forest-deep border-bronze font-semibold" : "border-linen/30 hover:border-bronze hover:text-bronze"}`}>{c}</button>
              ))}
            </div>
            <button onClick={() => setPostOpen(true)} className="lg:ml-auto shrink-0 bg-bronze text-forest-deep font-semibold px-7 py-3.5 rounded-full hover:bg-cream transition">Post a Request</button>
          </div>
          <p className="text-cream/55 text-sm mt-6">{shown.length} package{shown.length === 1 ? "" : "s"} found</p>

          {shown.length === 0 ? (
            <div className="text-center py-24">
              <p className="display text-4xl">Nothing matches <span className="serif-i text-bronze">yet</span></p>
              <p className="text-cream/65 mt-3">Try another search — or post a request and we will design it for you.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8" key={cat + query}>
              {shown.map((l, i) => (
                <Reveal key={l.id} delay={(i % 3) * 80}>
                  <article className="group h-full rounded-3xl overflow-hidden bg-forest-deep border border-linen/15">
                    <div className="relative overflow-hidden">
                      <img src={l.img} alt={l.title} loading="lazy" className="zoom-img w-full h-56 object-cover" />
                      <span className="absolute top-4 left-4 text-[11px] uppercase tracking-[0.25em] bg-black/50 backdrop-blur px-3 py-1.5 rounded-full">{l.category}</span>
                    </div>
                    <div className="p-6">
                      <h3 className="display text-2xl">{l.title}</h3>
                      <p className="text-cream/60 text-sm mt-1.5">{l.location} · {l.note}</p>
                      <div className="flex items-center justify-between mt-5 pt-5 border-t border-linen/15">
                        <p className="text-bronze font-semibold">Price on request</p>
                        <div className="flex gap-2">
                          <a href={business.phoneHref} aria-label={`Call about ${l.title}`} className="w-10 h-10 rounded-full border border-linen/30 flex items-center justify-center hover:border-bronze hover:text-bronze transition"><PhoneIcon className="w-4.5 h-4.5" /></a>
                          <a href={waLink(`Hello Nahom Interiors, I am interested in "${l.title}". Please share pricing and details.`)} target="_blank" rel="noreferrer" aria-label={`WhatsApp about ${l.title}`} className="w-10 h-10 rounded-full border border-linen/30 flex items-center justify-center hover:border-bronze hover:text-bronze transition"><WhatsAppIcon className="w-4.5 h-4.5" /></a>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {postOpen && (
        <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center sm:p-6" role="dialog" aria-modal="true" aria-label="Post a request">
          <button aria-label="Close" onClick={() => setPostOpen(false)} className="absolute inset-0 bg-black/70 backdrop-blur-sm fade-in" />
          <div className="fade-slide relative w-full max-w-xl max-h-[92dvh] overflow-y-auto bg-forest rounded-t-3xl sm:rounded-3xl border border-linen/20 p-7 sm:p-10">
            <div className="flex items-start justify-between">
              <div>
                <p className="eyebrow text-bronze">Post a request</p>
                <h2 className="display text-4xl mt-2">What do you <span className="serif-i text-bronze">need?</span></h2>
              </div>
              <button onClick={() => setPostOpen(false)} aria-label="Close" className="w-10 h-10 rounded-full border border-linen/30 hover:border-bronze hover:text-bronze transition text-xl">×</button>
            </div>
            <div className="mt-7"><EnquiryForm compact /></div>
            <button onClick={() => { setPostOpen(false); onBook(); }} className="mt-4 text-sm underline underline-offset-4 hover:text-bronze">Prefer to talk? Book a free consultation →</button>
          </div>
        </div>
      )}
    </>
  );
}

export function Journal({ go }) {
  const cats = ["All", ...new Set(articles.map((a) => a.category))];
  const [cat, setCat] = useState("All");
  const [query, setQuery] = useState("");
  const shown = articles.filter((a) => (cat === "All" || a.category === cat) && (a.title + a.excerpt).toLowerCase().includes(query.toLowerCase()));
  return (
    <>
      <PageHero eyebrow="Journal" title="Notes on" accent="good rooms" img={images["bathroom"]}
        copy="Short, practical writing on materials, planning and the quiet details that make a room feel expensive." />
      <section className="bg-cream text-ink">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 pb-28">
          <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search articles…" aria-label="Search articles"
              className="sm:w-80 bg-paper border border-linen rounded-full px-6 py-3.5 placeholder:text-ink/40 transition" />
            <div className="flex gap-2.5 overflow-x-auto pb-1">
              {cats.map((c) => (
                <button key={c} onClick={() => setCat(c)}
                  className={`shrink-0 px-5 py-2.5 rounded-full border text-sm font-medium transition ${cat === c ? "bg-forest text-cream border-forest" : "border-forest/25 hover:border-bronze-deep hover:text-bronze-deep"}`}>{c}</button>
              ))}
            </div>
          </div>
          {shown.length === 0 ? (
            <p className="text-center py-24 text-ink/60 text-lg">No articles match that search yet.</p>
          ) : (
            <div className="grid md:grid-cols-3 gap-4 mt-12" key={cat + query}>
              {shown.map((a, i) => (
                <Reveal key={a.slug} delay={i * 90}>
                  <button onClick={() => go(`#/journal/${a.slug}`)} className="group block w-full text-left h-full rounded-3xl overflow-hidden bg-paper border border-linen">
                    <span className="block overflow-hidden"><img src={a.img} alt="" loading="lazy" className="zoom-img w-full h-60 object-cover" /></span>
                    <span className="block p-7">
                      <span className="eyebrow text-bronze-deep">{a.category} · {a.read}</span>
                      <span className="display block text-3xl mt-3 text-forest group-hover:text-bronze-deep transition">{a.title}</span>
                      <span className="block text-ink/60 mt-2.5 leading-relaxed">{a.excerpt}</span>
                      <span className="inline-flex items-center gap-2 mt-5 font-semibold text-forest">Read article <Arrow className="w-4 h-4 group-hover:translate-x-1 transition" /></span>
                    </span>
                  </button>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export function Article({ slug, go, onBook }) {
  const a = articles.find((x) => x.slug === slug) || articles[0];
  const related = articles.filter((x) => x.slug !== a.slug);
  return (
    <>
      <section className="bg-forest-deep">
        <div className="max-w-3xl mx-auto px-5 sm:px-10 pt-44 pb-14 text-center">
          <button onClick={() => go("#/journal")} className="text-sm underline underline-offset-4 hover:text-bronze transition">← All articles</button>
          <p className="eyebrow text-bronze mt-8">{a.category} · {a.read}</p>
          <h1 className="display text-5xl sm:text-7xl mt-5">{a.title}</h1>
          <p className="text-cream/70 text-lg mt-6 leading-relaxed">{a.excerpt}</p>
        </div>
        <div className="max-w-5xl mx-auto px-5 sm:px-10">
          <img src={a.img} alt="" className="w-full h-[52dvh] object-cover rounded-3xl" />
        </div>
      </section>
      <section className="bg-cream text-ink">
        <article className="max-w-3xl mx-auto px-5 sm:px-10 py-20">
          {a.body.map((para, i) => (
            <Reveal key={i}>
              {i === 1 && <blockquote className="border-l-4 border-bronze pl-6 my-10 text-3xl leading-snug text-forest" style={{ fontFamily: "var(--font-serif)", fontStyle: "italic" }}>“The details you cannot name are the ones you feel every day.”</blockquote>}
              <p className={`leading-[1.85] text-lg text-ink/80 ${i ? "mt-6" : ""}`}>{para}</p>
            </Reveal>
          ))}
          <Reveal>
            <div className="mt-14 rounded-3xl bg-forest text-cream p-8 sm:p-10 flex flex-wrap items-center justify-between gap-6">
              <div>
                <h2 className="display text-3xl">Want this in <span className="serif-i text-bronze">your home?</span></h2>
                <p className="text-cream/70 mt-2">Book a free consultation with Nahom.</p>
              </div>
              <button onClick={onBook} className="bg-bronze text-forest-deep font-semibold px-7 py-3.5 rounded-full hover:bg-cream transition">Book a Consultation</button>
            </div>
          </Reveal>
        </article>
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 pb-28">
          <SectionHead dark={false} eyebrow="Keep reading" title="More from the" accent="journal" />
          <div className="grid md:grid-cols-2 gap-4 mt-12">
            {related.map((r) => (
              <Reveal key={r.slug}>
                <button onClick={() => go(`#/journal/${r.slug}`)} className="group flex w-full text-left rounded-3xl overflow-hidden bg-paper border border-linen">
                  <img src={r.img} alt="" loading="lazy" className="zoom-img w-40 sm:w-56 object-cover" />
                  <span className="p-7">
                    <span className="eyebrow text-bronze-deep">{r.category} · {r.read}</span>
                    <span className="display block text-2xl sm:text-3xl mt-3 text-forest group-hover:text-bronze-deep transition">{r.title}</span>
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function Contact({ onBook }) {
  const cards = [
    { label: "Call us", value: business.phoneDisplay, href: business.phoneHref, icon: <PhoneIcon /> },
    { label: "WhatsApp", value: "Message Nahom directly", href: waLink("Hello Nahom Interiors, I would like to discuss a project."), icon: <WhatsAppIcon />, external: true },
    { label: "Instagram", value: business.instagramHandle, href: business.instagram, icon: <InstagramIcon />, external: true },
    { label: "TikTok", value: business.tiktokHandle, href: business.tiktok, icon: <TikTokIcon />, external: true },
  ];
  return (
    <>
      <PageHero eyebrow="Contact" title="Let's talk" accent="spaces" img={images["kids-bedroom"]}
        copy="Tell us about your home, office or renovation. Call, message, or send the enquiry — it reaches Nahom directly." />
      <section className="bg-forest-deep">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 pb-28 grid lg:grid-cols-2 gap-14">
          <div>
            <div className="grid sm:grid-cols-2 gap-4">
              {cards.map((c, i) => (
                <Reveal key={c.label} delay={i * 80}>
                  <a href={c.href} {...(c.external ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="group block h-full rounded-3xl border border-linen/20 bg-forest p-7 hover:border-bronze transition">
                    <span className="text-bronze">{c.icon}</span>
                    <span className="eyebrow block text-cream/55 mt-6">{c.label}</span>
                    <span className="block text-lg font-medium mt-1.5 group-hover:text-bronze transition">{c.value}</span>
                  </a>
                </Reveal>
              ))}
            </div>
            <Reveal delay={200}>
              <div className="rounded-3xl border border-linen/20 p-7 mt-4 flex flex-wrap justify-between gap-6">
                <div>
                  <p className="eyebrow text-cream/55">Studio</p>
                  <p className="text-lg mt-1.5">{business.city}</p>
                </div>
                <div>
                  <p className="eyebrow text-cream/55">Hours</p>
                  <p className="text-lg mt-1.5">{business.hours}</p>
                </div>
                <button onClick={onBook} className="bg-bronze text-forest-deep font-semibold px-7 py-3.5 rounded-full hover:bg-cream transition self-center">Book a Consultation</button>
              </div>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <h2 className="display text-4xl mb-8">Send an <span className="serif-i text-bronze">enquiry</span></h2>
            <EnquiryForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}

export function NotFound({ go }) {
  return (
    <section className="bg-forest-deep min-h-[90dvh] flex items-center">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 pt-32 pb-24">
        <p className="eyebrow text-bronze">404</p>
        <h1 className="display text-6xl sm:text-8xl mt-5">This space is still <span className="serif-i text-bronze">being designed</span></h1>
        <p className="text-cream/70 text-lg mt-6 max-w-md">The page you are looking for has not been built yet — unlike our rooms, which we finish properly.</p>
        <button onClick={() => go("#/")} className="group mt-10 inline-flex items-center gap-2 bg-bronze text-forest-deep font-semibold px-8 py-4 rounded-full hover:bg-cream transition">Return home <Arrow className="w-4 h-4 group-hover:translate-x-1 transition" /></button>
      </div>
    </section>
  );
}
