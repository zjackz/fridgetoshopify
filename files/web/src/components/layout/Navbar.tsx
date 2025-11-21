import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { ChevronDown, Menu, ShoppingBag, X } from "lucide-react";
import { useMediaConfig } from "../../hooks/useMediaConfig";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/science", label: "The Science" },
  { to: "/collections", label: "Collections" },
  { to: "/gallery", label: "Inspiration" },
  { to: "/story", label: "Our Story" },
];

const productEntries = [
  {
    key: "ritual4L",
    name: "The Ritual (4L)",
    desc: "Essential Compact",
    tag: "Entry Level",
  },
  {
    key: "pro6L",
    name: "The Pro (6L)",
    desc: "Best Seller 🔥",
    tag: "Hero",
  },
  {
    key: "master10L",
    name: "The Master (10L)",
    desc: "Max Capacity",
    tag: "Storage",
  },
];

export const Navbar = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const media = useMediaConfig();

  const closeMobile = () => setIsMobileOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-md shadow-sm border-b border-pink-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex-shrink-0 flex items-center gap-1 group">
            <span className="serif text-2xl font-bold tracking-tight text-slate group-hover:text-rose-gold transition-colors duration-300">
              Enventor
            </span>
            <span className="handwriting text-3xl text-rose-gold relative -top-1 transform -rotate-6 group-hover:rotate-0 transition-transform duration-300 origin-bottom-left">
              beauty
            </span>
            <div className="w-1.5 h-1.5 rounded-full bg-rose-gold mt-3 ml-0.5 animate-pulse" />
          </Link>
          <nav className="hidden md:flex space-x-8 items-center">
            <div className="relative group flex items-center h-full">
              <button className="text-sm font-medium hover:text-rose-gold transition flex items-center gap-1 text-slate">
                Shop <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
              </button>
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-4 w-[520px] invisible opacity-0 transform translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-50">
                <div className="bg-white rounded-2xl shadow-2xl border border-pink-100 p-6 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rose-gold to-pink-200" />
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
                        Fridges
                      </p>
                      <div className="space-y-2">
                        {productEntries.map(product => (
                          <Link
                            key={product.name}
                            to="/product"
                            className="flex items-center gap-3 p-2 rounded-lg hover:bg-mist-pink cursor-pointer transition group/item"
                          >
                            <div className="w-12 h-12 bg-gray-50 rounded-md overflow-hidden border border-gray-100">
                              <img
                                src={media.productVariants[product.key as keyof typeof media.productVariants]}
                                alt={product.name}
                                className="w-full h-full object-contain p-1"
                              />
                            </div>
                            <div>
                              <div className="font-bold text-slate text-sm group-hover/item:text-rose-gold">
                                {product.name}
                              </div>
                              <div className="text-[10px] text-gray-500">{product.desc}</div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Accessories</p>
                      <div className="space-y-2">
                        <Link
                          to="/bundles"
                          className="flex items-center gap-3 p-2 rounded-lg hover:bg-mist-pink cursor-pointer transition group/item"
                        >
                          <div className="w-12 h-12 bg-blue-50 rounded-md flex items-center justify-center text-xl">❄️</div>
                          <div>
                            <div className="font-bold text-slate text-sm group-hover/item:text-rose-gold">Ice Rollers</div>
                            <div className="text-[10px] text-gray-500">Depuff & Glow</div>
                          </div>
                        </Link>
                        <Link
                          to="/bundles"
                          className="flex items-center gap-3 p-2 rounded-lg hover:bg-mist-pink cursor-pointer transition group/item"
                        >
                          <div className="w-12 h-12 bg-yellow-50 rounded-md flex items-center justify-center text-xl">✨</div>
                          <div>
                            <div className="font-bold text-slate text-sm group-hover/item:text-rose-gold">Sticker Packs</div>
                            <div className="text-[10px] text-gray-500">Customize It</div>
                          </div>
                        </Link>
                      </div>
                      <Link
                        to="/bundles"
                        className="mt-4 p-3 bg-slate rounded-xl text-center text-white font-bold flex items-center justify-center gap-2"
                      >
                        Limited Bundles <ShoppingBag size={16} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {navItems.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm font-medium transition hover:text-rose-gold ${isActive ? "text-rose-gold" : "text-slate"}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <button className="hidden md:flex items-center gap-2 btn-primary text-white px-5 py-2 rounded-full font-semibold text-sm shadow-lg">
              Shop Now <ShoppingBag size={16} />
            </button>
            <button className="md:hidden" onClick={() => setIsMobileOpen(prev => !prev)} aria-label="Toggle Menu">
              {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      {isMobileOpen && (
        <div className="md:hidden bg-white border-t border-pink-100 shadow-2xl">
          <nav className="flex flex-col px-4 py-4 space-y-2">
            {navItems.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={closeMobile}
                className={({ isActive }) =>
                  `py-3 px-2 rounded-lg font-semibold ${
                    isActive ? "text-rose-gold bg-mist-pink" : "text-slate hover:bg-mist-pink/50"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/product"
              onClick={closeMobile}
              className="btn-primary text-white px-4 py-3 rounded-full font-bold text-center text-sm"
            >
              Shop Ritual Edit
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};
