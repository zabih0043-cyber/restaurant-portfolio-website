import { Check } from 'lucide-react';
import useScrollAnimation from './useScrollAnimation';
import SectionEyebrow from './SectionEyebrow';

const FOOD_IMG = 'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1200&q=80';

const FEATURES = [
  'Locally sourced seasonal ingredients',
  'Wood-fired preparations & open kitchen',
  'Weekly rotating tasting menus',
  'Accommodates all dietary needs',
];

export default function FoodFeature() {
  const [ref, isVisible] = useScrollAnimation(0.1);

  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 lg:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div
            className={`transition-all duration-[1.4s] ease-out ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="relative">
              <img
                src={FOOD_IMG}
                alt="Gourmet dish at Pashmoly"
                className="w-full rounded shadow-2xl shadow-obsidian/80"
              />
              <div className="absolute inset-0 rounded ring-1 ring-inset ring-gold/10" />
            </div>
          </div>

          {/* Content */}
          <div
            className={`transition-all duration-[1.4s] delay-200 ease-out ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <SectionEyebrow text="The Kitchen" />
            <h2 className="font-heading text-4xl lg:text-5xl font-light text-champagne tracking-[-0.02em] mb-6">
              Culinary Artistry,
              <br />
              <span className="italic text-gold">Flame & Flavor</span>
            </h2>
            <p className="font-body text-base text-quartz leading-relaxed mb-8 max-w-md">
              Our kitchen is a theatre of fire and precision. Every plate is composed with the care
              of an artist and the discipline of a craftsman, celebrating bold flavors rooted in tradition.
            </p>

            <ul className="space-y-4 mb-10">
              {FEATURES.map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full border border-gold/30 flex items-center justify-center">
                    <Check size={12} className="text-gold" />
                  </div>
                  <span className="font-body text-sm text-quartz">{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => scrollTo('#reserve')}
                className="px-7 py-3 bg-gold text-obsidian font-body text-sm tracking-[0.1em] uppercase font-semibold hover:bg-gold-light transition-all duration-500"
              >
                Reserve
              </button>
              <button
                onClick={() => scrollTo('#menu')}
                className="px-7 py-3 border border-gold/30 text-champagne font-body text-sm tracking-[0.1em] uppercase hover:border-gold/60 transition-all duration-500"
              >
                View Menu
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
