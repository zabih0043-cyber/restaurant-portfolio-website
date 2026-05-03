import useScrollAnimation from './useScrollAnimation';
import SectionEyebrow from './SectionEyebrow';

const COCKTAIL_IMG = 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1200&q=80';

const COCKTAILS = [
  { name: 'The Pashmoly Old Fashioned', note: 'House barrel-aged bourbon · orange bitters · smoked cherry' },
  { name: 'Velvet Midnight', note: 'Hendrick\'s gin · lavender · butterfly pea · champagne foam' },
  { name: 'Amber Ritual', note: 'Japanese whisky · yuzu · honey · gold leaf' },
  { name: 'Dark Orchid', note: 'Mezcal · charcoal · agave · orchid tincture' },
];

const PILLS = ['Signature', 'Rare Spirits', 'Late Night'];

export default function CocktailFeature() {
  const [ref, isVisible] = useScrollAnimation(0.1);

  return (
    <section id="cocktails" className="py-20 lg:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content - Left on desktop */}
          <div
            className={`order-2 lg:order-1 transition-all duration-[1.4s] ease-out ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <SectionEyebrow text="The Bar" />
            <h2 className="font-heading text-4xl lg:text-5xl font-light text-champagne tracking-[-0.02em] mb-6">
              Liquid
              <span className="italic text-gold"> Alchemy</span>
            </h2>
            <p className="font-body text-base text-quartz leading-relaxed mb-6 max-w-md">
              Our bar is a stage for rare spirits and inventive cocktails. Each drink is a ceremony —
              crafted, not mixed — with ingredients sourced from around the world.
            </p>

            {/* Pills */}
            <div className="flex flex-wrap gap-3 mb-10">
              {PILLS.map((pill) => (
                <span
                  key={pill}
                  className="px-4 py-1.5 border border-gold/20 text-[11px] tracking-[0.2em] uppercase text-gold-light font-body rounded-full"
                >
                  {pill}
                </span>
              ))}
            </div>

            {/* Drink List */}
            <div className="space-y-6">
              {COCKTAILS.map((drink, i) => (
                <div key={i} className="group">
                  <h4 className="font-heading text-lg italic text-champagne group-hover:text-gold transition-colors duration-500">
                    {drink.name}
                  </h4>
                  <p className="font-body text-xs text-quartz/60 mt-1">{drink.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Image - Right */}
          <div
            className={`order-1 lg:order-2 transition-all duration-[1.4s] delay-200 ease-out ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="relative">
              <img
                src={COCKTAIL_IMG}
                alt="Signature cocktail at Pashmoly"
                className="w-full rounded shadow-2xl shadow-obsidian/80"
              />
              <div className="absolute inset-0 rounded ring-1 ring-inset ring-gold/10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
