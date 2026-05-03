import { useState } from 'react';
import { X } from 'lucide-react';
import useScrollAnimation from './useScrollAnimation';
import SectionEyebrow from './SectionEyebrow';

const IMAGES = [
  { src: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=1200&q=80', label: 'The Spread', span: 'md:col-span-2 md:row-span-2' },
  { src: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=800&q=80', label: 'The Pour', span: '' },
  { src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80', label: 'The Moment', span: '' },
  { src: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=800&q=80', label: 'The Craft', span: '' },
  { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80', label: 'Private Dining', span: 'md:col-span-2' },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null);
  const [ref, isVisible] = useScrollAnimation(0.05);

  return (
    <>
      <section id="gallery" className="py-20 lg:py-32" ref={ref}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <SectionEyebrow text="Gallery" />
            <h2
              className={`font-heading text-4xl lg:text-6xl font-light text-champagne tracking-[-0.02em] transition-all duration-[1.4s] ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              Moments in Amber
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[200px] md:auto-rows-[220px]">
            {IMAGES.map((img, i) => (
              <div
                key={i}
                className={`group relative rounded overflow-hidden cursor-pointer ${img.span}
                  transition-all duration-[1.2s] ease-out ${
                    isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                  }`}
                style={{ transitionDelay: `${200 + i * 150}ms` }}
                onClick={() => setLightbox(img.src)}
              >
                <img
                  src={img.src}
                  alt={img.label}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-obsidian/0 group-hover:bg-obsidian/50 transition-all duration-500 flex items-end p-4">
                  <span className="text-xs tracking-[0.2em] uppercase text-champagne opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500 font-body">
                    {img.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[60] bg-obsidian/95 backdrop-blur-xl flex items-center justify-center p-6"
          onClick={() => setLightbox(null)}
        >
          <button className="absolute top-6 right-6 text-champagne/60 hover:text-champagne transition-colors">
            <X size={28} />
          </button>
          <img
            src={lightbox}
            alt="Gallery fullscreen"
            className="max-w-full max-h-[85vh] object-contain rounded"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
