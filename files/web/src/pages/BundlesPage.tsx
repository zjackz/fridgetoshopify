const bundles = [
  {
    title: "Beauty Ritual Box",
    savings: "Save 30%",
    contents: ["6L Fridge", "Ice Roller", "Sticker Pack", "Travel Pouch"],
  },
  {
    title: "Glow Camp Set",
    savings: "Save 18%",
    contents: ["4L Fridge", "Mask Organizer", "USB Car Cable"],
  },
];

const BundlesPage = () => (
  <div className="bg-white py-16">
    <div className="max-w-4xl mx-auto px-6 space-y-8">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-rose-gold font-bold">Exclusive & Bundles</p>
        <h1 className="text-5xl serif text-slate mb-4">Official Website Perks</h1>
        <p className="text-gray-600">
          Mirrors the &quot;Exclusive Benefit Block&quot; idea so product + marketing can iterate on bundle logic without touching the core PDP.
        </p>
      </div>
      <div className="space-y-6">
        {bundles.map(bundle => (
          <article key={bundle.title} className="border border-pink-100 rounded-3xl p-6 bg-mist-pink/40">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h2 className="text-3xl serif text-slate">{bundle.title}</h2>
                <p className="text-xs uppercase tracking-[0.3em] text-rose-gold font-bold">{bundle.savings}</p>
              </div>
              <button className="btn-primary text-white rounded-full px-6 py-3 text-sm font-semibold">Preorder</button>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2 text-sm text-gray-600">
              {bundle.contents.map(item => (
                <li key={item} className="px-3 py-1 bg-white rounded-full border border-pink-100">{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  </div>
);

export default BundlesPage;
