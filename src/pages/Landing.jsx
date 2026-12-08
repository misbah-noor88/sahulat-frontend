import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import ServiceArt from "../components/ServiceArt.jsx";
import CountUp from "../components/CountUp.jsx";
import { SERVICES, AREAS } from "../utils/services.js";

const FEATURES = [
  { icon: "shieldCheck", title: "Verified providers", text: "Every provider uploads documents and is checked by an admin before taking jobs.", bg: "bg-brand", shadow: "shadow-glow" },
  { icon: "wallet", title: "Wallet payments", text: "Top up once and pay for any booking in a single tap. No cash handling.", bg: "bg-gold", shadow: "shadow-gold" },
  { icon: "pin", title: "Matched by area", text: "Your request goes straight to verified providers in your area.", bg: "bg-mint", shadow: "shadow-md" },
];

const UPDATES = [
  { text: "Request sent to providers near you", time: "2:01 pm", dot: "bg-brand" },
  { text: "A provider accepted your booking", time: "2:04 pm", dot: "bg-gold" },
  { text: "Your provider is on the way", time: "2:20 pm", dot: "bg-sun" },
  { text: "Job completed. Paid from wallet", time: "3:35 pm", dot: "bg-mint" },
];

export default function Landing() {
  const stats = [
    { value: SERVICES.length, label: "Service categories", color: "text-brand" },
    { value: AREAS.length, label: "Areas covered", color: "text-gold" },
    { value: 5, label: "Live tracking stages", color: "text-mint" },
  ];

  return (
    <div className="min-h-screen overflow-hidden">
      {/* NAVBAR */}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
        <span className="flex items-center gap-2 font-display text-2xl font-extrabold text-ink">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-lg text-sun shadow-glow">S</span>
          Sahulat
        </span>
        <div className="flex gap-2">
          <Link to="/login" className="btn-ghost">Log in</Link>
          <Link to="/register" className="btn">Get started</Link>
        </div>
      </header>

      {/* HERO */}
      <section className="relative mesh">
        <span className="animate-drift pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-sun/30 blur-3xl" aria-hidden="true" />
        <span className="animate-drift pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-brand/25 blur-3xl" aria-hidden="true" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-24 pt-10 lg:grid-cols-2">
          <div className="animate-rise">
            <h1 className="text-5xl font-extrabold leading-[1.02] md:text-7xl">
              Everyday services,
              <br />
              <span className="text-gradient animate-gradient">one booking away.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-slate-600">
              Home services, health appointments, bills and tutoring. Pay from your Sahulat
              wallet and follow every step, live.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/register" className="btn px-7 py-3.5 text-base">
                Book a service <Icon name="arrow" className="h-4 w-4" />
              </Link>
              <Link to="/register" className="btn-ghost px-7 py-3.5 text-base">Offer your services</Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {["Live tracking", "Wallet payments", "Verified providers"].map((t, i) => (
                <span key={t} className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold ${["bg-brand-soft text-brand-deep", "bg-gold-soft text-gold", "bg-mint-soft text-emerald-700"][i]}`}>
                  <Icon name="check" className="h-3.5 w-3.5" /> {t}
                </span>
              ))}
            </div>
          </div>

          {/* Hero visual: floating service tiles */}
          <div className="animate-rise relative mx-auto w-full max-w-md" style={{ animationDelay: "120ms" }}>
            <div className="grid grid-cols-2 gap-4">
              {SERVICES.slice(0, 4).map((s, i) => (
                <div
                  key={s.key}
                  className={`group rounded-3xl border-2 border-ink bg-white p-2.5 shadow-pop ${i % 2 === 1 ? "mt-8" : ""} ${i % 2 === 0 ? "animate-float" : ""}`}
                >
                  <ServiceArt category={s.key} />
                  <p className="px-1 pb-1 pt-2.5 font-display text-base font-bold">{s.label}</p>
                </div>
              ))}
            </div>
            <span className="absolute -left-4 top-1/2 flex -translate-y-1/2 items-center gap-2 rounded-2xl border-2 border-ink bg-white px-3 py-2 text-sm font-bold shadow-pop">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-mint text-white">
                <Icon name="check" className="h-4 w-4" />
              </span>
              Verified
            </span>
            <span className="absolute -bottom-4 right-2 rotate-3 rounded-2xl bg-ink px-4 py-2 text-sm font-bold text-white shadow-lg">
              Pay with wallet
            </span>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="mx-auto max-w-6xl px-4 pt-4">
        <div className="grid gap-4 rounded-3xl border-2 border-ink bg-white p-6 shadow-pop sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className={`font-display text-5xl font-extrabold ${s.color}`}>
                <CountUp value={s.value} />
              </p>
              <p className="mt-1 text-sm font-medium text-slate-600">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-6xl px-4 py-24">
        <div className="max-w-xl">
          <h2 className="text-4xl font-extrabold md:text-5xl">Pick a service, we handle the rest</h2>
          <p className="mt-3 text-slate-600">Choose a service. A verified provider in your area can accept it within minutes.</p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <Link
              key={s.key}
              to="/register"
              className="group card card-lift flex flex-col gap-4 p-4"
            >
              <ServiceArt category={s.key} />
              <div>
                <p className="font-display text-xl font-bold">{s.label}</p>
                <p className="mt-1 text-sm text-slate-600">{s.blurb}</p>
              </div>
              <span className="mt-auto flex items-center gap-1 text-sm font-bold text-brand transition group-hover:gap-2">
                Book now <Icon name="arrow" className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto grid max-w-6xl gap-12 px-4 pb-24 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <h2 className="text-4xl font-extrabold md:text-5xl">Every booking, step by step</h2>
          <p className="mt-3 max-w-md text-slate-600">
            From the request to the final receipt, you always know where your booking stands.
          </p>
          <div className="mt-10 grid gap-4">
            {FEATURES.map((f) => (
              <div key={f.title} className="card card-lift flex gap-4">
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-white ${f.bg} ${f.shadow}`}>
                  <Icon name={f.icon} className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-display text-lg font-bold">{f.title}</p>
                  <p className="text-sm text-slate-600">{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <span className="animate-drift pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-sun/40 blur-2xl" aria-hidden="true" />
          <div className="card relative border-2 border-ink p-6 shadow-pop">
            <p className="font-display text-lg font-bold">Live updates</p>
            <p className="text-sm text-slate-500">You get a message at every stage</p>
            <ul className="mt-6 grid gap-3">
              {UPDATES.map((u) => (
                <li key={u.text} className="flex items-center gap-3 rounded-2xl bg-paper p-3">
                  <span className={`h-3 w-3 shrink-0 rounded-full ${u.dot}`} />
                  <span className="flex-1 text-sm font-medium">{u.text}</span>
                  <span className="text-xs text-slate-400">{u.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-24">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-brand via-fuchsia-600 to-gold p-10 text-white animate-gradient md:p-14">
          <span className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-sun/40 blur-2xl" aria-hidden="true" />
          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2 className="text-4xl font-extrabold md:text-5xl">Ready when you are.</h2>
              <p className="mt-2 max-w-md text-white/90">Create a free account and book your first service in under two minutes.</p>
            </div>
            <Link to="/register" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-base font-bold text-brand-deep shadow-lg transition hover:-translate-y-0.5">
              Create free account <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-ink/10 py-8 text-center text-sm text-slate-500">
        Sahulat. Everyday services, made simple.
      </footer>
    </div>
  );
}