import { Wine, Music, ChefHat } from 'lucide-react';
import useScrollAnimation from './useScrollAnimation';
import SectionEyebrow from './SectionEyebrow';
import GoldDivider from './GoldDivider';

const HIGHLIGHTS = [
  {
    icon: Wine,
    title: 'Craft Cocktails',
    description: 'Handcrafted by our award-winning mixologists using rare spirits and seasonal botanicals.',
  },
  {
    icon: Music,
    title: 'Live DJ Nights',
    description: 'Curated soundscapes every weekend — deep house, jazz, and soulful electronica.',
  },
  {
    icon: ChefHat,
    title: 'Chef Specials',
    description: 'Weekly rotating tasting menus inspired by global culinary traditions and local ingredients.',
  },
];

export default function About() {
  const [ref, isVisible] = useScrollAnimation(0.1);

  return (
    <section id="about" className="py-28 lg:py-40 relative">
      <div
        ref={ref}
        className={`max-w-3xl mx-auto px-6 lg:px-10 text-center transition-all duration-[1.4s] ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <SectionEyebrow text="Our Story" />
        <h2 className="font-heading text-4xl lg:text-6xl font-light text-champagne tracking-[-0.02em] mb-4">
          A Night Unlike Any Other
        </h2>
        <GoldDivider />
        <div className="space-y-5 text-quartz text-base lg:text-lg leading-relaxed font-body mt-8">
          <p>
            Pashmoly was born from a simple conviction: that the finest evenings are those where time
            dissolves between courses, where conversation flows like good wine, and where the ambiance
            itself becomes the main course.
          </p>
          <p>
            Nestled in the heart of downtown, our space is a sanctuary of deep shadows and warm amber light —
            a place where the boundary between dinner and nightlife disappears entirely.
          </p>
          <p>
            From our kitchen's seasonal creations to our bar's rare spirits, every detail is curated
            to make the night unforgettable.
          </p>
        </div>
      </div>

      {/* Highlight Cards */}
      <div className="max-w-5xl mx-auto px-6 lg:px-10 mt-20 grid md:grid-cols-3 gap-6">
        {HIGHLIGHTS.map((item, i) => {
          const Icon = item.icon;
          return (
            <div
              key={i}
              className={`group p-8 rounded border border-gold/10 bg-card/50 backdrop-blur-sm text-center
                hover:border-gold/30 hover:shadow-[0_0_40px_rgba(212,175,55,0.08)] transition-all duration-700
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${400 + i * 200}ms` }}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-gold/20 mb-5 group-hover:border-gold/40 transition-colors duration-500">
                <Icon size={20} className="text-gold" />
              </div>
              <h3 className="font-heading text-xl text-champagne mb-3">{item.title}</h3>
              <p className="font-body text-sm text-quartz leading-relaxed">{item.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
