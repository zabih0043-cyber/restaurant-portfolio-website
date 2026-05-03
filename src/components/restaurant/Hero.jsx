import { useEffect, useState } from 'react';
import { Clock, MapPin, Star } from 'lucide-react';

const HERO_BG = 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=2400&q=85';
const CARD_IMAGES = [
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=600&q=80',
];

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-end overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={HERO_BG}
          alt="Pashmoly interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/70 via-obsidian/50 to-obsidian" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/80 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 pb-20 pt-32 lg:pb-28">
        <div className="grid lg:grid-cols-5 gap-12 items-end">
          {/* Left Content */}
          <div className="lg:col-span-3">
            <div
              className={`transition-all duration-[1.5s] ease-out ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="flex items-center gap-2 mb-6">
                <MapPin size={12} className="text-gold" />
                <span className="text-xs tracking-[0.3em] uppercase text-gold-light font-body">
                  Downtown · Fine Dining · Lounge
                </span>
              </div>

              <h1 className="font-heading text-5xl sm:text-6xl lg:text-[5.5rem] xl:text-[6.5rem] font-light leading-[0.95] tracking-[-0.03em] text-champagne mb-6">
                Where dinner
                <br />
                <span className="italic text-gold">turns after dark</span>
              </h1>

              <p className="font-body text-base lg:text-lg text-quartz max-w-lg leading-relaxed mb-6">
                An immersive dining and lounge experience crafted for those who believe
                the night is still young after dessert.
              </p>

              <div className="flex items-center gap-3 text-quartz/60 text-sm font-body mb-10">
                <Clock size={14} />
                <span>Tue – Sun · 6PM – 2AM</span>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap gap-4 mb-12">
                <button
                  onClick={() => scrollTo('#reserve')}
                  className="px-8 py-3.5 bg-gold text-obsidian font-body text-sm tracking-[0.15em] uppercase font-semibold hover:bg-gold-light transition-all duration-500 animate-glow-pulse"
                >
                  Reserve a Table
                </button>
                <button
                  onClick={() => scrollTo('#menu')}
                  className="px-8 py-3.5 border border-gold/30 text-champagne font-body text-sm tracking-[0.15em] uppercase hover:border-gold/60 hover:text-gold transition-all duration-500"
                >
                  View Menu
                </button>
              </div>

              {/* Capsule Tags */}
              <div className="flex flex-wrap gap-3 mb-8">
                {['Live DJ', 'Craft Cocktails', 'Chef\'s Table', 'Private Events'].map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-1.5 border border-gold/15 text-[11px] tracking-[0.2em] uppercase text-quartz font-body rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Trust Signals */}
              <div className="flex flex-wrap gap-6 text-quartz/50 text-xs font-body">
                <span className="flex items-center gap-1.5">
                  <Star size={12} className="text-gold/60" /> 4.9 Rating
                </span>
                <span>500+ Reviews</span>
                <span>Award-Winning Chef</span>
              </div>
            </div>
          </div>

          {/* Right - Cards + Tonight's Mood */}
          <div
            className={`lg:col-span-2 hidden lg:block transition-all duration-[1.8s] delay-300 ease-out ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <div className="mb-8">
              <span className="text-xs tracking-[0.3em] uppercase text-gold/50 font-body">Tonight's Mood</span>
              <p className="font-heading text-xl italic text-champagne/70 mt-2 leading-relaxed">
                "Velvet shadows, amber glow, and the quiet clinking of crystal —
                tonight, we dine in slow motion."
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {CARD_IMAGES.map((img, i) => (
                <div
                  key={i}
                  className="aspect-[3/4] rounded overflow-hidden group cursor-pointer"
                >
                  <img
                    src={img}
                    alt={`Pashmoly experience ${i + 1}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
