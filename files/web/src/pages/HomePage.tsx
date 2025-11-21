import {
  AlertCircle,
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  Droplets,
  Gift,
  Instagram,
  Scissors,
  ShoppingBag,
  Snowflake,
  Sparkles,
  Sun,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useMediaConfig } from "../hooks/useMediaConfig";
import { useMediaQuery } from "../hooks/useMediaQuery";

const productCatalog = [
  { key: "ritual4L", name: "The Ritual (4L)", desc: "Essential desk companion.", price: "$49.00", tag: "Entry Level" },
  { key: "pro6L", name: "The Pro (6L)", desc: "Best-seller with LED mirror.", price: "$69.00", tag: "Best Seller" },
  { key: "master10L", name: "The Master (10L)", desc: "For serious skincare addicts.", price: "$99.00", tag: "Max Capacity" },
] as const;

const Hero = () => {
  const media = useMediaConfig();
  const heroVideo = media.hero.video;
  const heroPoster = media.hero.poster ?? media.hero.background;
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const showVideo = Boolean(heroVideo && isDesktop);

  return (
    <div className="relative overflow-hidden min-h-[85vh] flex items-center">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-mist-pink via-cream/60 to-transparent z-10" />
        {showVideo ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={heroPoster}
            className="absolute inset-0 w-full h-full object-cover object-center"
          >
            <source src={heroVideo} type="video/mp4" />
          </video>
        ) : (
          <img
            src={media.hero.background}
            alt="Pink Beauty Fridge Hero"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        )}
      </div>
      <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
        <div className="max-w-xl animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-pink-100 px-4 py-1.5 rounded-full text-xs font-bold text-rose-gold mb-6 shadow-lg ring-1 ring-white/50">
            <Gift size={14} className="animate-bounce" /> The #1 Viral Gift of 2025
          </div>
          <h1 className="text-6xl md:text-8xl text-slate leading-[0.95] mb-8 tracking-tight">
            <span className="block reveal-on-scroll is-visible delay-100">Beauty,</span>
            <span className="block reveal-on-scroll is-visible delay-200 italic font-light text-rose-gold font-serif">
              Kept Fresh.
            </span>
          </h1>
          <p className="reveal-on-scroll is-visible delay-300 text-xl text-gray-600 mb-10 leading-relaxed max-w-md bg-white/40 p-4 rounded-xl backdrop-blur-sm">
            Extend your skincare&apos;s potency by 40%. A professional beauty preservation terminal that looks stunning on your vanity.
          </p>
          <div className="reveal-on-scroll is-visible delay-300 flex flex-col sm:flex-row gap-5 mb-12">
            <Link
              to="/product"
              className="btn-primary text-white px-10 py-4 rounded-full font-medium transition duration-300 flex items-center justify-center gap-3 text-lg"
            >
              Shop The Edit <ArrowRight size={20} />
            </Link>
          </div>
          <div className="reveal-on-scroll is-visible delay-300 border-t border-gray-200/50 pt-8">
            <p className="text-xs text-gray-400 uppercase tracking-widest mb-4 font-bold">As Seen In</p>
            <div className="flex gap-8 opacity-40 grayscale hover:grayscale-0 transition duration-700 items-baseline hover:opacity-100">
              <span className="font-serif font-bold italic text-2xl">VOGUE</span>
              <span className="font-sans font-bold text-xl tracking-tight">GLAMOUR</span>
              <span className="font-serif font-bold text-xl">Allure</span>
              <span className="font-sans font-extrabold text-xl italic">ELLE</span>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-rose-gold/50 hidden md:block">
        <ChevronDown size={32} />
      </div>
    </div>
  );
};

const CollectionGrid = () => {
  const media = useMediaConfig();
  const heroProducts = productCatalog.map(product => ({
    ...product,
    img: media.productVariants[product.key as keyof typeof media.productVariants],
  }));

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal-on-scroll">
          <h2 className="text-4xl serif mb-4 text-slate">Meet The Family</h2>
          <p className="text-gray-500 text-lg">Find the perfect size for your collection.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {heroProducts.map((product, index) => (
            <div key={product.name} className="group reveal-on-scroll cursor-pointer" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="relative rounded-3xl overflow-hidden bg-[#F9F9F9] aspect-[4/5] mb-6">
                <img
                  src={product.img}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-contain p-8 transition duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-slate shadow-sm">
                  {product.tag}
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition duration-300" />
                <Link
                  to="/product"
                  className="absolute bottom-6 left-6 right-6 bg-white text-slate py-3 rounded-full font-bold opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition duration-300 shadow-lg flex items-center justify-center gap-2 hover:bg-slate hover:text-white"
                >
                  Quick View <ArrowRight size={16} />
                </Link>
              </div>
              <div className="text-center">
                <h3 className="text-2xl serif text-slate mb-1">{product.name}</h3>
                <p className="text-gray-500 text-sm mb-3">{product.desc}</p>
                <div className="font-bold text-rose-gold">{product.price}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PreservationComparison = () => {
  const media = useMediaConfig();

  return (
    <section className="py-24 bg-mist-pink">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16 reveal-on-scroll">
        <div className="inline-flex items-center gap-2 bg-red-50 text-red-500 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
          <AlertCircle size={14} /> Stop Wasting Money
        </div>
        <h2 className="text-4xl md:text-5xl serif text-slate mb-4">Is Your Skincare Dying?</h2>
        <p className="text-gray-500 max-w-2xl mx-auto text-lg">
          Heat and humidity in your bathroom are destroying active ingredients. See the difference after 30 days.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="reveal-on-scroll bg-white rounded-[2rem] p-10 border border-gray-100 relative overflow-hidden group hover:shadow-lg transition duration-500">
          <div className="absolute top-0 right-0 bg-red-100 text-red-600 px-5 py-2 rounded-bl-2xl font-bold text-xs uppercase tracking-wider">
            Bathroom (25°C+)
          </div>
          <div className="flex flex-col items-center text-center mt-8">
            <div className="w-32 h-32 rounded-full bg-orange-50 mb-8 flex items-center justify-center relative group-hover:scale-110 transition duration-500">
              <Droplets size={48} className="text-orange-300 opacity-50" />
              <X size={64} className="text-red-500 absolute opacity-80 drop-shadow-lg" strokeWidth={3} />
            </div>
            <h3 className="text-2xl font-bold text-gray-700 mb-6 font-serif">Oxidized &amp; Separated</h3>
            <ul className="text-sm text-gray-500 space-y-4 text-left bg-gray-50 p-6 rounded-2xl shadow-inner w-full max-w-xs mx-auto">
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-red-400 rounded-full" /> Vitamin C turns yellow (Potency -40%)
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-red-400 rounded-full" /> Creams separate &amp; lose texture
              </li>
            </ul>
          </div>
        </div>
        <div className="reveal-on-scroll delay-100 bg-white rounded-[2rem] p-10 border-2 border-rose-gold relative overflow-hidden shadow-xl transform md:-translate-y-6 hover:-translate-y-8 transition duration-500">
          <div className="absolute top-0 right-0 bg-rose-gold text-white px-5 py-2 rounded-bl-2xl font-bold text-xs uppercase tracking-wider flex items-center gap-1">
            <Check size={12} /> Enventor (10°C)
          </div>
          <div className="flex flex-col items-center text-center mt-8">
            <div className="w-32 h-32 rounded-full bg-mist-pink mb-8 flex items-center justify-center shadow-inner group-hover:scale-110 transition duration-500 relative overflow-hidden">
              <div className="absolute inset-0 bg-blue-50 opacity-50 animate-pulse" />
              <Snowflake size={48} className="text-rose-gold relative z-10" />
            </div>
            <h3 className="text-2xl font-bold text-slate mb-6 font-serif">Potent &amp; Fresh</h3>
            <ul className="text-sm text-gray-600 space-y-4 text-left bg-mist-pink p-6 rounded-2xl shadow-inner w-full max-w-xs mx-auto border border-pink-100">
              <li className="flex items-center gap-3">
                <Check size={16} className="text-green-500" /> Vit C stays clear (98%+ Potency)
              </li>
              <li className="flex items-center gap-3">
                <Check size={16} className="text-green-500" /> Cool touch depuffs instantly
              </li>
            </ul>
            <div className="mt-8 pt-6 border-t border-pink-200/50 flex gap-4 items-start text-left">
              <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden flex-shrink-0 border-2 border-white shadow-sm">
                <img src={media.story.expertAvatar} alt="Doctor" />
              </div>
              <div>
                <p className="text-sm italic text-gray-600 leading-snug">
                  &quot;Temperature stability is crucial for active ingredients. Enventor provides the ideal environment.&quot;
                </p>
                <p className="text-[10px] font-bold text-rose-gold mt-2 uppercase tracking-wide">Dr. Emily Chen, Dermatologist</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  );
};

const DIYShowcase = () => {
  const media = useMediaConfig();
  const creatorAvatars = media.creatorAvatars.length ? media.creatorAvatars : [media.story.expertAvatar];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-20">
          <div className="w-full md:w-1/2 order-2 md:order-1 reveal-on-scroll">
            <div className="relative group cursor-pointer">
              <div className="absolute inset-0 bg-rose-gold rounded-3xl transform rotate-3 translate-x-2 translate-y-2 opacity-20 group-hover:rotate-6 transition duration-500" />
              <img
                src={media.diyShowcase}
                alt="Customized Fridges"
                className="w-full h-auto rounded-3xl shadow-2xl relative z-10 transform transition duration-700 group-hover:-rotate-1"
              />
              <div className="absolute -top-6 -right-8 bg-[#FEF3C7] text-[#92400E] px-6 py-3 rounded-full shadow-lg transform rotate-12 handwriting text-3xl font-bold animate-bounce hidden md:block border-4 border-white z-20">
                Your Vibe!
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/2 order-1 md:order-2 reveal-on-scroll delay-100">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-pink-100 text-rose-gold rounded-full text-xs font-bold uppercase tracking-wider mb-6">
              <Scissors size={14} /> Free Gift Included
            </div>
            <h2 className="text-5xl md:text-6xl serif text-slate mb-6 leading-none">
              Make It <span className="text-rose-gold handwriting ml-2 relative top-2">Yours.</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Why settle for basic? Every Enventor fridge comes with our exclusive <strong>&quot;Glow &amp; Shine&quot; Sticker Pack</strong>.
              Personalize your skincare station to match your unique aesthetic.
            </p>
            <div className="flex items-center gap-4 p-5 bg-mist-pink/50 rounded-2xl border border-pink-100 backdrop-blur-sm">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => {
                const avatar = creatorAvatars[(i - 1) % creatorAvatars.length];
                return (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center overflow-hidden shadow-sm">
                    <img src={avatar} alt="Creator" />
                  </div>
                );
              })}
            </div>
              <p className="text-sm font-medium text-gray-600">
                Join <span className="font-bold text-slate">5,000+</span> creators showing off their designs on TikTok
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const HomeProductFeature = () => {
  const [isBundle, setIsBundle] = useState(true);
  const [stock, setStock] = useState(9);
  const [animateGift, setAnimateGift] = useState(false);
  const media = useMediaConfig();

  useEffect(() => {
    const timer = setTimeout(() => setStock(8), 15000);
    return () => clearTimeout(timer);
  }, []);

  const toggleBundle = () => {
    setIsBundle(prev => !prev);
    if (!isBundle) {
      setAnimateGift(true);
      setTimeout(() => setAnimateGift(false), 1000);
    }
  };

  return (
    <section className="py-24 bg-mist-pink">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div className="relative rounded-[2.5rem] overflow-hidden aspect-square shadow-2xl group bg-white sticky top-24 reveal-on-scroll">
            <img
              src={media.productVariants.pro6L}
              alt="Enventor Fridge"
              className={`w-full h-full object-cover transition-transform duration-1000 ${isBundle ? "scale-105" : "scale-100"}`}
            />
            <div className="absolute top-6 left-6 glass-panel px-4 py-2 rounded-full flex items-center gap-2 text-xs animate-pulse-subtle shadow-sm z-10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              <span className="font-bold text-slate">24 people</span> are viewing this
            </div>
            {isBundle && (
              <div className="absolute bottom-6 left-6 flex flex-col gap-3 animate-fade-in-up">
                <div className="glass-panel p-3 rounded-lg text-xs flex items-center gap-3 w-fit backdrop-blur-md border-l-4 border-rose-gold shadow-lg">
                  <div className="w-8 h-8 bg-mist-pink rounded-full flex items-center justify-center text-lg">🎁</div>
                  <div>
                    <p className="font-bold text-slate">Ice Roller + Stickers</p>
                    <p className="text-rose-gold font-bold">$25.00 Value (FREE)</p>
                  </div>
                </div>
              </div>
            )}
            {animateGift && (
              <>
                <Sparkles className="absolute top-1/2 left-1/2 text-yellow-400 animate-sparkle" />
                <Sparkles className="absolute top-1/3 right-1/3 text-pink-400 animate-sparkle delay-100" />
              </>
            )}
          </div>
          <div className="reveal-on-scroll delay-100 pt-4">
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-slate text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest rounded-sm">Best Seller</span>
              <span className="text-rose-gold text-xs font-bold uppercase tracking-widest flex items-center gap-1">
                <Clock size={12} /> Selling Fast
              </span>
            </div>
            <h2 className="text-5xl serif text-slate mb-2">
              The Ritual Edit <span className="text-2xl font-sans font-light text-gray-400 align-top">6L</span>
            </h2>
            <p className="text-gray-500 mb-8 text-lg">The complete set for the ultimate skincare preservation.</p>
            <div className="mb-8">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-5">What&apos;s Inside</h3>
              <ul className="space-y-4">
                {["Enventor 6L Fridge", "Facial Ice Roller", "Custom Sticker Pack"].map(item => (
                  <li key={item} className="flex items-start gap-4 group">
                    <div className="bg-white p-1 rounded-full shadow-sm border border-pink-100 group-hover:scale-110 transition">
                      <Check size={14} className="text-rose-gold" />
                    </div>
                    <div>
                      <span className="font-bold text-slate text-lg">{item}</span>
                      <p className="text-sm text-gray-500">{item === "Enventor 6L Fridge" ? "With LED Mirror & 10°C Smart Cool Tech" : item === "Facial Ice Roller" ? "For morning depuffing rituals" : "To personalize your device"}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mb-8 bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
              <div className="flex justify-between text-xs font-bold mb-2">
                <span className="text-alert flex items-center gap-1 animate-pulse">
                  <Zap size={14} /> High Demand
                </span>
                <span className="text-gray-500">Only {stock} sets left at this price</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-alert rounded-full transition-all duration-1000" style={{ width: `${(stock / 20) * 100}%` }} />
              </div>
            </div>
            <div
              className={`border-2 rounded-xl p-5 mb-8 cursor-pointer transition-all duration-300 ${isBundle ? "border-rose-gold bg-white shadow-xl ring-2 ring-pink-100 transform scale-[1.02]" : "border-gray-200 bg-white/50 hover:border-pink-200"}`}
              onClick={toggleBundle}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div
                    className={`w-6 h-6 rounded-full border transition-colors duration-300 flex items-center justify-center ${
                      isBundle ? "bg-rose-gold border-rose-gold" : "bg-white border-gray-300"
                    }`}
                  >
                    {isBundle && <Check size={14} className="text-white" />}
                  </div>
                  <span className={`font-bold text-lg ${isBundle ? "text-slate" : "text-gray-500"}`}>Yes, I want the full Ritual Edit</span>
                </div>
                <span className="text-[10px] bg-slate text-white px-2 py-1 rounded font-bold tracking-wider">SAVE 30%</span>
              </div>
            </div>
            <div className="flex items-center gap-6 mb-6">
              <div>
                <div className="text-4xl serif text-slate font-bold">{isBundle ? "$84.00" : "$69.00"}</div>
                {isBundle && <div className="text-sm text-gray-400 line-through font-medium">$110.00</div>}
              </div>
              <Link
                to="/product"
                className="flex-1 btn-primary text-white py-5 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition duration-300 flex items-center justify-center gap-3 group"
              >
                Add to Cart <ShoppingBag size={20} className="group-hover:rotate-12 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SocialProofFeed = () => {
  const media = useMediaConfig();
  const socialProofAvatars = media.socialProofAvatars.length
    ? media.socialProofAvatars
    : [media.story.expertAvatar];
  const socialProofImages =
    media.socialProofCards.length > 0 ? media.socialProofCards : [media.socialProofCard];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 mb-16 text-center reveal-on-scroll">
        <Instagram className="w-10 h-10 mx-auto text-rose-gold mb-4" />
        <h2 className="text-4xl serif mb-4">Real Routines, Real Glow</h2>
        <p className="text-gray-500 text-lg">
          Join 10,000+ women upgrading their skincare ritual.{" "}
          <span className="font-bold text-rose-gold">#BeautyKeptFresh</span>
        </p>
      </div>
      <div className="flex gap-6 animate-scroll">
        {[1, 2, 3, 4, 5].map(idx => {
          const avatar = socialProofAvatars[(idx - 1) % socialProofAvatars.length];
          const proofImg = socialProofImages[(idx - 1) % socialProofImages.length];
          return (
            <div key={idx} className="min-w-[280px] bg-white border border-pink-100 rounded-3xl p-5 shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <img src={avatar} className="w-12 h-12 rounded-full" alt="Creator" />
                <div>
                  <p className="font-bold text-slate">GlowUp{idx}</p>
                  <p className="text-xs text-gray-400">@beautyroutine</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                &quot;Week {idx}: my vitamin C still looks new. The cool mist every morning is addictive.&quot;
              </p>
              <div className="rounded-2xl overflow-hidden bg-slate">
                <img src={proofImg} alt={`UGC ${idx}`} className="w-full h-40 object-cover" />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

const CapacityVisualizer = () => {
  const [activeSize, setActiveSize] = useState<"4L" | "6L" | "10L">("6L");
  const [activeMode, setActiveMode] = useState<"cool" | "warm">("cool");
  const media = useMediaConfig();
  const contentData = {
    "4L": {
      image: media.capacity["4L"],
      coolItems: ["4x Face Masks", "2x Serums", "1x Moisturizer"],
      warmItems: ["1x Small Towel", "1x Wax Pot"],
    },
    "6L": {
      image: media.capacity["6L"],
      coolItems: ["6x Masks", "3x Serums", "2x Creams", "1x Jade Roller", "1x Mist"],
      warmItems: ["2x Facial Towels", "1x Face Oil", "1x Wax Strips"],
    },
    "10L": {
      image: media.capacity["10L"],
      coolItems: ["10+ Masks", "Full Routine", "Body Lotion", "Perfume"],
      warmItems: ["Spa Towels", "Massage Stones", "Hair Mask"],
    },
  };

  const activeContent = contentData[activeSize];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <div className="w-full md:w-1/3 space-y-8 reveal-on-scroll">
            <div>
              <h2 className="text-4xl serif mb-3 text-slate">What Fits Inside?</h2>
              <p className="text-gray-500 text-lg">Switch modes to see how to use your Enventor.</p>
            </div>
            <div className="flex bg-gray-100 p-1.5 rounded-xl mb-8">
              <button
                type="button"
                onClick={() => setActiveMode("cool")}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold transition-all duration-300 ${
                  activeMode === "cool" ? "bg-white text-slate shadow-md" : "text-gray-400 hover:text-gray-600"
                }`}
              >
                <Snowflake size={16} /> Cool (10°C)
              </button>
              <button
                type="button"
                onClick={() => setActiveMode("warm")}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold transition-all duration-300 ${
                  activeMode === "warm" ? "bg-white text-rose-gold shadow-md" : "text-gray-400 hover:text-gray-600"
                }`}
              >
                <Sun size={16} /> Warm (45°C)
              </button>
            </div>
            <div className="flex flex-col gap-3">
              {(["4L", "6L", "10L"] as const).map(size => (
                <button
                  type="button"
                  key={size}
                  onClick={() => setActiveSize(size)}
                  className={`text-left px-6 py-5 rounded-xl transition-all duration-300 border group ${
                    activeSize === size ? "bg-mist-pink border-rose-gold ring-1 ring-pink-100 shadow-sm" : "bg-white border-gray-100 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className={`font-bold text-lg ${activeSize === size ? "text-rose-gold" : "text-gray-400 group-hover:text-gray-600"}`}>
                      {size} Series
                    </span>
                    {activeSize === size && <div className="w-2.5 h-2.5 rounded-full bg-rose-gold animate-pulse" />}
                  </div>
                </button>
              ))}
            </div>
          </div>
          <div className="w-full md:w-2/3 relative reveal-on-scroll delay-100">
            <div className="aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl relative bg-mist-pink transition-all duration-500">
              <div
                className={`absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] ${
                  activeMode === "cool" ? "from-white to-blue-50" : "from-white to-orange-50"
                } z-0 transition-colors duration-700`}
              />
              <img src={activeContent.image} alt={activeSize} className="absolute inset-0 w-full h-full object-contain p-10 transition-all duration-700 ease-in-out transform hover:scale-105 z-10" />
              <div className="absolute bottom-8 left-8 right-8 glass-panel p-6 rounded-2xl text-slate z-20 backdrop-blur-xl border border-white/50 shadow-lg">
                <h4 className="text-xs font-bold uppercase tracking-wider mb-3 text-gray-500 flex items-center gap-2">
                  {activeMode === "cool" ? <Snowflake size={12} /> : <Sun size={12} />}
                  {activeMode === "cool" ? "Perfect For Preserving:" : "Perfect For Spa Night:"}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {(activeMode === "cool" ? activeContent.coolItems : activeContent.warmItems).map(item => (
                    <span
                      key={item}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold shadow-sm border transition-all hover:scale-105 cursor-default ${
                        activeMode === "cool" ? "bg-blue-50 text-blue-800 border-blue-100" : "bg-orange-50 text-orange-800 border-orange-100"
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ExclusiveBenefits = () => (
  <section className="py-24 bg-mist-pink">
    <div className="max-w-4xl mx-auto px-4">
      <div className="text-center mb-16 reveal-on-scroll">
        <h2 className="text-4xl serif mb-4">Why Shop Direct?</h2>
        <p className="text-gray-500 text-lg">Exclusive benefits you won&apos;t find on Amazon or other retailers.</p>
      </div>
      <div className="bg-white rounded-[2rem] overflow-hidden shadow-xl border border-pink-100 reveal-on-scroll delay-100">
        <div className="grid grid-cols-3 bg-[#FDF2F2] p-6 border-b border-pink-50">
          <div className="font-bold text-gray-400 text-sm flex items-center justify-center">Other Retailers</div>
          <div />
          <div className="font-bold text-rose-gold text-sm flex items-center justify-center uppercase tracking-wider">Enventor Official</div>
        </div>
        {[
          { name: "Standard Warranty", retail: "30 Days", official: "1 Year + 90 Days Bonus" },
          { name: "Beauty Ritual Sticker Pack", retail: false, official: true },
          { name: "Exclusive Ice Roller Gift", retail: false, official: true },
          { name: "Customer Support", retail: "Bot / Email", official: "Priority Concierge" },
        ].map(row => (
          <div key={row.name} className="grid grid-cols-3 p-6 border-b border-pink-50 last:border-0 items-center hover:bg-pink-50/30 transition duration-300">
            <div className="text-center text-gray-300 text-sm flex justify-center">
              {typeof row.retail === "boolean" ? (row.retail ? <Check size={20} /> : <X size={20} />) : row.retail}
            </div>
            <div className="text-center font-bold text-slate text-sm">{row.name}</div>
            <div className="text-center text-rose-gold font-bold text-sm flex justify-center bg-mist-pink py-2 rounded-lg mx-4 shadow-sm">
              {typeof row.official === "boolean" ? (row.official ? <Check size={20} /> : <X size={20} />) : row.official}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const faqs = [
    {
      q: "Can I put pure Vitamin C in this fridge?",
      a: "Absolutely. This is exactly what Enventor is designed for. Keeping Vitamin C at 10°C prevents oxidation and extends its shelf life by up to 3 months.",
    },
    {
      q: "Is the fridge noisy?",
      a: "We use advanced semi-conductor cooling technology which is whisper-quiet (28dB). It's quieter than a library.",
    },
    {
      q: "Does it produce condensation?",
      a: "Our 'Dry-Cool' airflow system minimizes condensation. We recommend a quick wipe down once a week.",
    },
  ];
  return (
    <section className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-4xl serif mb-12 text-center text-slate reveal-on-scroll">Common Questions</h2>
        <div className="space-y-4 reveal-on-scroll delay-100">
          {faqs.map((item, idx) => (
            <div key={item.q} className="bg-mist-pink rounded-2xl border border-transparent hover:border-pink-100 overflow-hidden transition-all duration-300">
              <button
                onClick={() => setOpenIndex(idx === openIndex ? -1 : idx)}
                className="w-full px-8 py-6 text-left flex justify-between items-center focus:outline-none group"
              >
                <span className={`font-bold text-lg transition-colors ${openIndex === idx ? "text-rose-gold" : "text-slate group-hover:text-rose-gold"}`}>
                  {item.q}
                </span>
                <ChevronDown
                  size={20}
                  className={`text-rose-gold transition-transform duration-300 ${openIndex === idx ? "transform rotate-180" : ""}`}
                />
              </button>
              <div className={`px-8 text-gray-600 leading-relaxed transition-all duration-500 ease-in-out overflow-hidden ${openIndex === idx ? "max-h-40 pb-8 opacity-100" : "max-h-0 opacity-0"}`}>
                {item.a}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HomePage = () => (
  <div className="animate-fade-in-up">
    <Hero />
    <CollectionGrid />
    <PreservationComparison />
    <DIYShowcase />
    <HomeProductFeature />
    <SocialProofFeed />
    <CapacityVisualizer />
    <ExclusiveBenefits />
    <FAQSection />
  </div>
);

export default HomePage;
