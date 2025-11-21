import { Snowflake, Thermometer, Sun } from "lucide-react";

const scienceEntries = [
  {
    title: "Vitamin C Stability",
    subtitle: "30-Day Controlled Study",
    details: [
      "Room Temp: visible oxidation from Day 9",
      "Enventor 10°C: potency retained through Day 30",
      "Recommended storage: sealed jar + 10°C"
    ],
  },
  {
    title: "Retinol Activation",
    subtitle: "LED exposure vs. dark storage",
    details: [
      "Unprotected shelf loses 32% efficacy",
      "Frosted drawer + darkness keeps retinol intact",
      "Ideal duo: cool mode + UV blocking glass"
    ],
  },
  {
    title: "Warm Mode Rituals",
    subtitle: "Spa towels in 45°C setting",
    details: [
      "Heats in under 4 minutes",
      "Moist heat stays consistent for 20 minutes",
      "Perfect for depuffing masks before bedtime"
    ],
  },
];

const SciencePage = () => (
  <div className="bg-white py-20">
    <div className="max-w-4xl mx-auto px-6 space-y-12">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-rose-gold font-bold">The Science of Chill</p>
        <h1 className="text-5xl serif text-slate mb-4">Why 10°C Matters</h1>
        <p className="text-gray-600">
          A magazine-style briefing that translates the whitepaper data into digestible experiments you can cite during launch.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {scienceEntries.map(entry => (
          <article key={entry.title} className="border border-pink-100 rounded-3xl p-6 bg-mist-pink/50 shadow-sm">
            <h2 className="text-2xl serif text-slate">{entry.title}</h2>
            <p className="text-xs uppercase tracking-widest text-gray-500 mb-4">{entry.subtitle}</p>
            <ul className="space-y-2 text-sm text-gray-600">
              {entry.details.map(detail => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <section className="grid md:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-mist-pink p-6 flex flex-col items-center text-center">
          <Snowflake className="text-rose-gold mb-3" />
          <p className="font-bold text-slate">Cool Mode</p>
          <p className="text-sm text-gray-500">Actives + masks stay potent at 8-10°C.</p>
        </div>
        <div className="rounded-2xl bg-blue-50 p-6 flex flex-col items-center text-center">
          <Thermometer className="text-blue-700 mb-3" />
          <p className="font-bold text-slate">Stable Humidity</p>
          <p className="text-sm text-gray-500">Dry-cool circulation reduces condensation.</p>
        </div>
        <div className="rounded-2xl bg-orange-50 p-6 flex flex-col items-center text-center">
          <Sun className="text-orange-500 mb-3" />
          <p className="font-bold text-slate">Warm Mode</p>
          <p className="text-sm text-gray-500">45°C spa towels ready every night.</p>
        </div>
      </section>
      <div className="p-6 border border-gray-200 rounded-3xl flex flex-col gap-4 bg-white">
        <h2 className="text-2xl serif text-slate">Downloadable Brief</h2>
        <p className="text-gray-600 text-sm">
          Need the raw data? This page is wired to host the same PDF referenced in the proposal so the growth team has a single shareable link.
        </p>
        <button className="btn-primary text-white rounded-full px-6 py-3 self-start text-sm font-bold">Download Lab Notes</button>
      </div>
    </div>
  </div>
);

export default SciencePage;
