import { useMemo, useState } from "react";
import { business, meetingTypes, timeSlots, waLink } from "../data.js";
import { Arrow, WhatsAppIcon } from "./ui.jsx";

const fmtDate = (d) => d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });

function Calendar({ selected, onSelect }) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const [cursor, setCursor] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const year = cursor.getFullYear(), month = cursor.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const cells = [...Array(firstDay).fill(null), ...Array.from({ length: days }, (_, i) => new Date(year, month, i + 1))];
  const canPrev = cursor > new Date(today.getFullYear(), today.getMonth(), 1);
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <button type="button" disabled={!canPrev} onClick={() => setCursor(new Date(year, month - 1, 1))} className="w-9 h-9 rounded-full border border-linen/40 disabled:opacity-30 hover:border-bronze transition" aria-label="Previous month">‹</button>
        <p className="font-semibold tracking-wide">{cursor.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</p>
        <button type="button" onClick={() => setCursor(new Date(year, month + 1, 1))} className="w-9 h-9 rounded-full border border-linen/40 hover:border-bronze transition" aria-label="Next month">›</button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-[11px] uppercase tracking-widest text-taupe mb-1">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => <span key={d} className="py-1">{d}</span>)}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((d, i) => {
          if (!d) return <span key={i} />;
          const past = d < today, sunday = d.getDay() === 0, disabled = past || sunday;
          const isSel = selected && d.getTime() === selected.getTime();
          const isToday = d.getTime() === today.getTime();
          return (
            <button key={i} type="button" disabled={disabled} onClick={() => onSelect(d)}
              className={`aspect-square rounded-full text-sm transition ${isSel ? "bg-bronze text-forest-deep font-bold" : disabled ? "text-taupe/40 line-through" : "hover:bg-forest-soft"} ${isToday && !isSel ? "ring-1 ring-bronze" : ""}`}>
              {d.getDate()}
            </button>
          );
        })}
      </div>
      <p className="text-xs text-taupe mt-3">Sundays closed · No past dates</p>
    </div>
  );
}

export default function BookingModal({ open, onClose }) {
  const [step, setStep] = useState(1);
  const [type, setType] = useState(meetingTypes[0]);
  const [date, setDate] = useState(null);
  const [slot, setSlot] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "", details: "" });
  const [trackCode, setTrackCode] = useState("");
  const [tracked, setTracked] = useState(null);

  const code = useMemo(() => "NI-" + Math.random().toString(36).slice(2, 7).toUpperCase(), [step === 3]);

  if (!open) return null;
  const close = () => { onClose(); setTimeout(() => { setStep(1); setDate(null); setSlot(null); setTracked(null); }, 250); };

  const submit = () => {
    const booking = { code, type: type.title, date: fmtDate(date), slot, ...form, status: "Requested — awaiting confirmation", createdAt: new Date().toISOString() };
    try {
      const all = JSON.parse(localStorage.getItem("nahom-bookings") || "[]");
      localStorage.setItem("nahom-bookings", JSON.stringify([...all, booking]));
    } catch { /* storage unavailable */ }
    setStep(3);
  };

  const track = () => {
    try {
      const all = JSON.parse(localStorage.getItem("nahom-bookings") || "[]");
      setTracked(all.find((b) => b.code.toLowerCase() === trackCode.trim().toLowerCase()) || "not-found");
    } catch { setTracked("not-found"); }
  };

  const waText = `Hello Nahom Interiors, I would like to book a ${type.title} on ${date ? fmtDate(date) : ""} at ${slot || ""}. Name: ${form.name}. Phone: ${form.phone}. ${form.details} (Ref ${code})`;

  return (
    <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-6" role="dialog" aria-modal="true" aria-label="Schedule a consultation">
      <button aria-label="Close booking" onClick={close} className="absolute inset-0 bg-black/70 backdrop-blur-sm fade-in" />
      <div className="fade-slide relative w-full max-w-2xl max-h-[92dvh] overflow-y-auto bg-forest text-cream rounded-t-3xl sm:rounded-3xl border border-linen/20 shadow-2xl">
        <div className="sticky top-0 bg-forest/95 backdrop-blur px-6 sm:px-10 pt-7 pb-4 border-b border-linen/15 z-10">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="eyebrow text-bronze">Book a consultation</p>
              <h2 className="display text-3xl sm:text-4xl mt-2">Schedule a <span className="serif-i text-bronze">consultation</span></h2>
            </div>
            <button onClick={close} aria-label="Close" className="w-10 h-10 shrink-0 rounded-full border border-linen/30 hover:border-bronze hover:text-bronze transition text-xl leading-none">×</button>
          </div>
          <div className="flex gap-2 mt-5" aria-label={`Step ${step} of 4`}>
            {["Date & Time", "Your Details", "Submitted", "My Booking"].map((label, i) => (
              <div key={label} className="flex-1">
                <div className={`h-1 rounded-full transition-colors duration-500 ${step >= i + 1 ? "bg-bronze" : "bg-linen/20"}`} />
                <p className={`text-[10px] sm:text-[11px] uppercase tracking-widest mt-2 ${step === i + 1 ? "text-bronze" : "text-taupe"}`}>{i + 1}. {label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="px-6 sm:px-10 py-7">
          {step === 1 && (
            <div className="fade-slide">
              <div className="grid grid-cols-2 gap-3 mb-8">
                {meetingTypes.map((m) => (
                  <button key={m.id} type="button" onClick={() => setType(m)}
                    className={`text-left rounded-2xl border p-4 transition ${type.id === m.id ? "border-bronze bg-forest-soft" : "border-linen/25 hover:border-bronze/60"}`}>
                    <p className="font-semibold">{m.title}</p>
                    <p className="text-sm text-cream/60 mt-1">{m.detail}</p>
                  </button>
                ))}
              </div>
              <Calendar selected={date} onSelect={(d) => { setDate(d); setSlot(null); }} />
              {date && (
                <div className="mt-7 fade-slide">
                  <p className="eyebrow text-bronze mb-3">Available times — {fmtDate(date)}</p>
                  <div className="flex flex-wrap gap-2">
                    {timeSlots.map((s) => (
                      <button key={s} type="button" onClick={() => setSlot(s)}
                        className={`px-4 py-2.5 rounded-full border text-sm transition ${slot === s ? "bg-bronze text-forest-deep font-bold border-bronze" : "border-linen/30 hover:border-bronze"}`}>{s}</button>
                    ))}
                  </div>
                </div>
              )}
              <button type="button" disabled={!date || !slot} onClick={() => setStep(2)}
                className="mt-9 w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-bronze text-forest-deep font-semibold px-8 py-4 rounded-full disabled:opacity-40 hover:bg-cream transition">
                Continue <Arrow />
              </button>
              <button type="button" onClick={() => setStep(4)} className="block mt-5 text-sm text-cream/70 underline underline-offset-4 hover:text-bronze">Already booked? Track status →</button>
            </div>
          )}

          {step === 2 && (
            <form className="fade-slide space-y-5" onSubmit={(e) => { e.preventDefault(); submit(); }}>
              <p className="text-cream/80">{type.title} · <span className="text-bronze">{date && fmtDate(date)}</span> · {slot}</p>
              <label className="block">
                <span className="eyebrow text-cream/60">Full name *</span>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" className="mt-2 w-full bg-forest-deep/60 border border-linen/25 rounded-xl px-4 py-3.5 placeholder:text-cream/35 transition" />
              </label>
              <label className="block">
                <span className="eyebrow text-cream/60">Phone / WhatsApp *</span>
                <input required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+251 …" className="mt-2 w-full bg-forest-deep/60 border border-linen/25 rounded-xl px-4 py-3.5 placeholder:text-cream/35 transition" />
              </label>
              <label className="block">
                <span className="eyebrow text-cream/60">About your project</span>
                <textarea rows={4} value={form.details} onChange={(e) => setForm({ ...form, details: e.target.value })} placeholder="A 3-bedroom apartment in Bole, full interior design…" className="mt-2 w-full bg-forest-deep/60 border border-linen/25 rounded-xl px-4 py-3.5 placeholder:text-cream/35 transition resize-none" />
              </label>
              <div className="flex flex-wrap gap-3 pt-1">
                <button type="button" onClick={() => setStep(1)} className="px-6 py-4 rounded-full border border-linen/30 hover:border-bronze transition">Back</button>
                <button type="submit" className="inline-flex items-center gap-2 bg-bronze text-forest-deep font-semibold px-8 py-4 rounded-full hover:bg-cream transition">Request booking <Arrow /></button>
              </div>
            </form>
          )}

          {step === 3 && (
            <div className="fade-slide text-center py-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-bronze/15 border border-bronze flex items-center justify-center text-bronze text-3xl">✓</div>
              <h3 className="display text-3xl mt-6">Request <span className="serif-i text-bronze">received</span></h3>
              <p className="text-cream/75 mt-3 max-w-md mx-auto">{type.title} on {date && fmtDate(date)} at {slot}. Your reference is <strong className="text-bronze">{code}</strong> — keep it to track your booking.</p>
              <p className="text-cream/60 text-sm mt-3">One last tap sends it straight to Nahom on WhatsApp so it is confirmed faster:</p>
              <a href={waLink(waText)} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 bg-[#25d366] text-[#0b241c] font-semibold px-8 py-4 rounded-full hover:brightness-110 transition">
                <WhatsAppIcon /> Confirm on WhatsApp
              </a>
              <div className="mt-6 flex justify-center gap-5 text-sm">
                <button onClick={() => setStep(4)} className="underline underline-offset-4 hover:text-bronze">Track my booking</button>
                <button onClick={close} className="underline underline-offset-4 hover:text-bronze">Done</button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="fade-slide">
              <p className="text-cream/75 mb-5">Enter the reference from your booking (for example <span className="text-bronze">NI-XXXXX</span>) to see its status on this device.</p>
              <div className="flex gap-3">
                <input value={trackCode} onChange={(e) => setTrackCode(e.target.value)} placeholder="NI-XXXXX" className="flex-1 bg-forest-deep/60 border border-linen/25 rounded-xl px-4 py-3.5 uppercase placeholder:normal-case placeholder:text-cream/35 transition" />
                <button type="button" onClick={track} className="bg-bronze text-forest-deep font-semibold px-6 rounded-xl hover:bg-cream transition">Track</button>
              </div>
              {tracked === "not-found" && <p className="mt-5 text-cream/70">No booking with that reference on this device. Call <a className="text-bronze underline" href={business.phoneHref}>{business.phoneDisplay}</a> and we will check for you.</p>}
              {tracked && tracked !== "not-found" && (
                <div className="mt-6 rounded-2xl border border-linen/25 bg-forest-deep/50 p-5 space-y-1.5">
                  <p><span className="text-taupe">Reference:</span> <strong className="text-bronze">{tracked.code}</strong></p>
                  <p><span className="text-taupe">Meeting:</span> {tracked.type}</p>
                  <p><span className="text-taupe">When:</span> {tracked.date} · {tracked.slot}</p>
                  <p><span className="text-taupe">Status:</span> {tracked.status}</p>
                </div>
              )}
              <button type="button" onClick={() => setStep(1)} className="mt-7 text-sm underline underline-offset-4 hover:text-bronze">← Book a new consultation</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
