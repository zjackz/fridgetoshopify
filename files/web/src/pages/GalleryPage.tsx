import { useMediaConfig } from "../hooks/useMediaConfig";

const GalleryPage = () => {
  const media = useMediaConfig();
  const galleryItems = media.galleryGrid.map((image, index) => ({
    id: index,
    image,
    caption: `Creator desk setup ${index + 1}`,
  }));

  return (
    <div className="bg-cream py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.4em] text-rose-gold font-bold">Inspiration Gallery</p>
          <h1 className="text-5xl serif text-slate mb-4">UGC Control Center</h1>
          <p className="text-gray-600">
            A dedicated canvas to highlight TikTok and creator assets per the playbook so the marketing team can plug in weekly drops.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {galleryItems.map(item => (
            <figure key={item.id} className="rounded-3xl overflow-hidden border border-pink-100 bg-white shadow-sm">
              <img src={item.image} alt={item.caption} className="w-full h-64 object-cover" />
              <figcaption className="p-4 text-sm text-gray-600">{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GalleryPage;
