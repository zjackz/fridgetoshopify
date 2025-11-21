import { Thermometer } from "lucide-react";
import { useMediaConfig } from "../hooks/useMediaConfig";

const StoryPage = () => {
  const media = useMediaConfig();

  return (
    <div className="bg-cream animate-fade-in-up">
      <div className="pt-20 pb-10 px-6 text-center">
        <p className="text-rose-gold font-bold tracking-widest text-xs uppercase mb-4">About Us</p>
        <h1 className="text-5xl md:text-7xl serif text-slate mb-6">
          It started with a
          <br />
          <span className="italic text-rose-gold">melted lipstick.</span>
        </h1>
      </div>
      <div className="max-w-6xl mx-auto px-6 mb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[600px]">
          <div className="col-span-2 row-span-2 rounded-[2rem] overflow-hidden relative group">
            <img
              src={media.story.muse}
              className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
              alt="Muse"
            />
            <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur px-4 py-2 rounded-lg text-xs font-bold shadow-lg">
              Our Muse
            </div>
          </div>
          <div className="col-span-1 row-span-1 rounded-[2rem] overflow-hidden bg-mist-pink flex items-center justify-center relative">
            <Thermometer size={48} className="text-rose-gold" />
            <span className="absolute bottom-4 text-xs font-bold text-rose-gold uppercase tracking-wider">Precision Tech</span>
          </div>
          <div className="col-span-1 row-span-2 rounded-[2rem] overflow-hidden">
            <img src={media.story.lab} className="w-full h-full object-cover" alt="Lab" />
          </div>
          <div className="col-span-1 row-span-1 rounded-[2rem] overflow-hidden bg-[#F5F5F5] p-6 flex flex-col justify-center">
            <span className="handwriting text-3xl text-slate mb-2">
              &quot;Skincare is expensive. Keeping it fresh shouldn&apos;t be hard.&quot;
            </span>
          </div>
        </div>
      </div>
      <div className="max-w-3xl mx-auto px-6 pb-24">
        <p className="text-xl text-gray-600 leading-relaxed mb-8 first-letter:text-5xl first-letter:font-serif first-letter:text-rose-gold first-letter:mr-2 first-letter:float-left">
          We’ve all been there. You spend $300 on a luxury Vitamin C serum, only to watch it turn orange and oxidize. Enventor was born from a simple
          frustration: <strong>Why do we treat our food better than our faces?</strong>
        </p>
        <p className="text-lg text-gray-600 leading-relaxed mb-12">
          We built a <em>sanctuary</em> for your skincare. Whisper-quiet, perfectly temperature-controlled, and beautiful enough for your vanity.
        </p>
        <div className="border-t border-pink-200 pt-8 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gray-200 overflow-hidden">
            <img src={media.story.founderAvatar} alt="Founder" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Sarah J., Founder of Enventor</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoryPage;
