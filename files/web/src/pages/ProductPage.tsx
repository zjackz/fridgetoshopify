import { useState } from "react";
import { Check, Star, Zap } from "lucide-react";
import { useMediaConfig } from "../hooks/useMediaConfig";

const ProductPage = () => {
  const [activeImg, setActiveImg] = useState(0);
  const [isBundle, setIsBundle] = useState(true);
  const media = useMediaConfig();
  const productImages = media.productGallery;
  const displayedImage = productImages[activeImg] ?? productImages[0];

  return (
    <div className="bg-white animate-fade-in-up">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="w-full lg:w-3/5">
            <div className="sticky top-24 space-y-4">
              <div className="aspect-square rounded-[2rem] overflow-hidden bg-[#F9F9F9] relative">
                <img src={displayedImage} className="w-full h-full object-cover" alt="Product" />
              </div>
              <div className="flex gap-4 overflow-x-auto hide-scrollbar">
                {productImages.map((img, idx) => (
                  <button
                    type="button"
                    key={img}
                    onClick={() => setActiveImg(idx)}
                    className={`w-24 h-24 rounded-xl overflow-hidden cursor-pointer border-2 transition ${
                      activeImg === idx ? "border-rose-gold" : "border-transparent"
                    }`}
                  >
                    <img src={img} className="w-full h-full object-cover" alt={`Thumbnail ${idx + 1}`} />
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="w-full lg:w-2/5">
            <div className="mb-2 flex items-center gap-2">
              <div className="flex text-rose-gold">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} size={14} fill="#C08081" />
                ))}
              </div>
              <span className="text-xs text-gray-500 underline">1,240 Reviews</span>
            </div>
            <h1 className="text-4xl serif text-slate mb-2">
              The Ritual Edit <span className="text-xl text-gray-400 font-sans">6L</span>
            </h1>
            <p className="text-lg text-gray-500 mb-6">The ultimate preservation station with LED mirror.</p>
            <div className="mb-8">
              <div
                className={`border-2 rounded-xl p-4 cursor-pointer transition-all duration-300 mb-3 ${
                  isBundle ? "border-rose-gold bg-mist-pink" : "border-gray-200"
                }`}
                onClick={() => setIsBundle(true)}
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                        isBundle ? "bg-rose-gold border-rose-gold" : "bg-white border-gray-300"
                      }`}
                    >
                      {isBundle && <Check size={12} className="text-white" />}
                    </div>
                    <div>
                      <span className="font-bold text-slate block">Bundle &amp; Save</span>
                      <span className="text-xs text-gray-500">Fridge + Ice Roller + Stickers</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="block font-bold text-rose-gold">$84.00</span>
                  </div>
                </div>
              </div>
              <div
                className={`border-2 rounded-xl p-4 cursor-pointer transition-all duration-300 ${
                  !isBundle ? "border-slate bg-gray-50" : "border-gray-200"
                }`}
                onClick={() => setIsBundle(false)}
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                        !isBundle ? "bg-slate border-slate" : "bg-white border-gray-300"
                      }`}
                    >
                      {!isBundle && <Check size={12} className="text-white" />}
                    </div>
                    <span className="font-bold text-slate">Fridge Only</span>
                  </div>
                  <span className="font-bold text-slate">$69.00</span>
                </div>
              </div>
            </div>
            <button className="w-full btn-primary text-white py-4 rounded-full font-bold text-lg shadow-xl mb-4 flex items-center justify-center gap-2">
              Add to Cart - {isBundle ? "$84.00" : "$69.00"}
            </button>
            <p className="text-xs text-center text-gray-500 mb-8">
              Pay in 4 interest-free payments of <strong>{isBundle ? "$21.00" : "$17.25"}</strong>.
            </p>
            <div className="bg-mist-pink border border-pink-200 rounded-2xl p-6 space-y-4">
              {[
                "28dB whisper-quiet cooling",
                "Smart dual-mode: Cool (8°C) & Warm (50°C)",
                "Removable shelving for tall serums",
                "2-year warranty + 90 day extended coverage",
              ].map(item => (
                <div key={item} className="flex items-start gap-3 text-sm text-gray-600">
                  <Check size={16} className="text-rose-gold mt-0.5" /> {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 pb-safe px-4 py-3 shadow-lg">
        <div className="flex justify-between items-center gap-4">
          <div className="flex flex-col">
            <span className="text-[10px] text-alert font-bold flex items-center gap-1 animate-pulse">
              <Zap size={10} /> Low Stock
            </span>
            <span className="font-bold text-slate text-lg">{isBundle ? "$84.00" : "$69.00"}</span>
          </div>
          <button className="flex-1 btn-primary text-white rounded-full py-3 px-4 font-bold text-sm flex items-center justify-center gap-2 shadow-lg">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
