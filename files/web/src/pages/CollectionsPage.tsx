import { useMediaConfig } from "../hooks/useMediaConfig";

const catalog = [
  {
    key: "starter",
    name: "Starter Ritual",
    size: "4L",
    blurb: "Desk-sized cooling for serums.",
  },
  {
    key: "cleanBeauty",
    name: "Clean Beauty Edition",
    size: "6L",
    blurb: "LED mirror + dual-mode cooling.",
  },
  {
    key: "master",
    name: "Master Ritual",
    size: "10L",
    blurb: "For vanity bars and pro kits.",
  },
] as const;

const CollectionsPage = () => {
  const media = useMediaConfig();

  return (
    <div className="bg-white py-16">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.3em] text-rose-gold font-bold">Shop the Ritual</p>
          <h1 className="text-5xl serif text-slate mb-4">Three Sizes, One Ritual</h1>
          <p className="text-gray-600">
            Built so the growth team can highlight bundles, limited colors, and the Pro vs Master positioning from the spec sheet.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {catalog.map(item => (
            <article key={item.name} className="rounded-3xl border border-pink-100 p-5 shadow-sm flex flex-col">
              <div className="aspect-[4/5] rounded-2xl bg-[#F9F9F9] mb-4 overflow-hidden">
                <img src={media.collections[item.key as keyof typeof media.collections]} alt={item.name} className="w-full h-full object-contain p-6" />
              </div>
              <h2 className="text-2xl serif text-slate">{item.name}</h2>
              <p className="text-xs text-gray-400 uppercase tracking-[0.3em] mb-4">{item.size}</p>
              <p className="text-gray-600 text-sm flex-grow">{item.blurb}</p>
              <button className="btn-primary text-white rounded-full py-3 text-sm font-semibold mt-6">View Details</button>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CollectionsPage;
