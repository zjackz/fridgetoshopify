import { Instagram, ArrowRight, Star } from "lucide-react";
import { Link } from "react-router-dom";

const BrandMarquee = () => (
  <div className="bg-rose-gold text-white py-3 overflow-hidden border-y border-rose-dark">
    <div className="whitespace-nowrap animate-scroll flex gap-12 items-center">
      {[...Array(10)].map((_, index) => (
        <div key={index} className="flex items-center gap-12">
          <span className="text-xs font-bold uppercase tracking-widest">Preserve Your Glow</span>
          <Star size={12} className="text-[#FFD1DC]" />
          <span className="handwriting text-xl">Self-care is not selfish</span>
          <Star size={12} className="text-[#FFD1DC]" />
        </div>
      ))}
    </div>
  </div>
);

const footerLinks = [
  {
    title: "Shop",
    items: [
      { label: "Ritual Collection (4L)", href: "/collections" },
      { label: "Pro Edition (6L)", href: "/collections" },
      { label: "Master Series (10L)", href: "/collections" },
    ],
  },
  {
    title: "Support",
    items: [
      { label: "Track Order", href: "/support" },
      { label: "Warranty", href: "/support" },
      { label: "Contact Us", href: "/support" },
    ],
  },
];

export const Footer = () => (
  <>
    <BrandMarquee />
    <footer className="bg-slate text-white pt-16 pb-28 md:pb-16 px-6 border-t-4 border-rose-gold">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div>
          <Link to="/" className="flex items-center gap-2 mb-6">
            <span className="serif text-2xl font-bold text-mist-pink">Enventor</span>
            <span className="handwriting text-3xl text-rose-gold -rotate-3">beauty</span>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed">
            Redefining the beauty experience through temperature control technology.
          </p>
        </div>
        {footerLinks.map(section => (
          <div key={section.title}>
            <h4 className="font-bold mb-4 text-[#FFD1DC]">{section.title}</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              {section.items.map(item => (
                <li key={item.label}>
                  <Link to={item.href} className="hover:text-rose-gold transition">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h4 className="font-bold mb-4 text-[#FFD1DC]">Stay Fresh</h4>
          <div className="flex">
            <input
              placeholder="Email address"
              className="bg-[#3D4554] border-none text-white text-sm px-4 py-2 w-full placeholder:text-gray-400"
            />
            <button className="bg-rose-gold px-4" aria-label="Join newsletter">
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto border-t border-gray-700 pt-8 flex justify-between items-center text-xs text-gray-500">
        <div>&copy; 2025 Enventor Inc. All rights reserved.</div>
        <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="hover:text-rose-gold">
          <Instagram size={18} />
        </a>
      </div>
    </footer>
  </>
);
