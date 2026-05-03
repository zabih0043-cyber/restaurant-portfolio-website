import useScrollAnimation from './useScrollAnimation';
import SectionEyebrow from './SectionEyebrow';

const MENU_CATEGORIES = [
  {
    category: 'Starters',
    title: 'Begin the Journey',
    dishes: [
      { name: 'Burrata & Heirloom Tomato', price: '18' },
      { name: 'Wagyu Tartare', price: '24' },
      { name: 'Truffle Arancini', price: '16' },
      { name: 'Hamachi Crudo', price: '22' },
    ],
    note: 'Seasonal ingredients, subject to availability',
  },
  {
    category: 'Mains',
    title: 'The Grand Course',
    dishes: [
      { name: 'Dry-Aged Ribeye 300g', price: '48' },
      { name: 'Lobster Thermidor', price: '56' },
      { name: 'Lamb Rack & Herb Crust', price: '44' },
      { name: 'Black Cod Miso', price: '42' },
    ],
    note: 'All mains served with seasonal sides',
  },
  {
    category: 'Desserts',
    title: 'The Sweet Finale',
    dishes: [
      { name: 'Dark Chocolate Fondant', price: '16' },
      { name: 'Crème Brûlée au Vanilla', price: '14' },
      { name: 'Tiramisu Deconstructed', price: '15' },
      { name: 'Cheese Board Selection', price: '22' },
    ],
    note: 'Ask about our chef\u2019s surprise dessert',
  },
];

export default function MenuPreview() {
  const [ref, isVisible] = useScrollAnimation(0.1);

  return (
    <section id="menu" className="py-20 lg:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-16">
          <SectionEyebrow text="Our Menu" />
          <h2
            className={`font-heading text-4xl lg:text-6xl font-light text-champagne tracking-[-0.02em] transition-all duration-[1.4s] ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            A Taste of Excellence
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {MENU_CATEGORIES.map((cat, i) => (
            <div
              key={i}
              className={`group p-8 rounded border border-gold/10 bg-card/40 backdrop-blur-sm
                hover:border-gold/25 hover:translate-y-[-4px] hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)]
                transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              style={{ transitionDelay: `${300 + i * 200}ms` }}
            >
              <span className="text-[10px] tracking-[0.3em] uppercase text-gold/60 font-body">
                {cat.category}
              </span>
              <h3 className="font-heading text-2xl text-champagne mt-2 mb-8 italic">
                {cat.title}
              </h3>

              <div className="space-y-5">
                {cat.dishes.map((dish, j) => (
                  <div key={j} className="flex items-baseline justify-between gap-4">
                    <span className="font-heading text-base italic text-champagne/90">
                      {dish.name}
                    </span>
                    <span className="flex-shrink-0 text-xs text-gold/70 font-body">
                      — ${dish.price}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-8 text-[11px] text-quartz/50 font-body italic">
                {cat.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
