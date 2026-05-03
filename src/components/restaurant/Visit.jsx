import { MapPin, Clock, Car, Shirt, Phone, Mail, Navigation } from 'lucide-react';
import useScrollAnimation from './useScrollAnimation';
import SectionEyebrow from './SectionEyebrow';

const DETAILS = [
  { icon: MapPin, label: 'Address', value: '127 Obsidian Lane, Downtown District' },
  { icon: Clock, label: 'Hours', value: 'Tue–Thu 6PM–12AM · Fri–Sat 6PM–2AM · Sun 6PM–11PM' },
  { icon: Car, label: 'Parking', value: 'Complimentary valet available Fri & Sat' },
  { icon: Shirt, label: 'Dress Code', value: 'Smart casual · No sportswear or flip-flops' },
];

export default function Visit() {
  const [ref, isVisible] = useScrollAnimation(0.1);

  return (
    <section id="visit" className="py-20 lg:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left - Info */}
          <div
            className={`transition-all duration-[1.4s] ease-out ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <SectionEyebrow text="Find Us" />
            <h2 className="font-heading text-4xl lg:text-5xl font-light text-champagne tracking-[-0.02em] mb-8">
              Visit
              <span className="italic text-gold"> Pashmoly</span>
            </h2>

            <div className="space-y-6 mb-10">
              {DETAILS.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full border border-gold/15 flex items-center justify-center mt-0.5">
                      <Icon size={16} className="text-gold/70" />
                    </div>
                    <div>
                      <span className="text-[11px] tracking-[0.2em] uppercase text-quartz/50 font-body">{item.label}</span>
                      <p className="text-sm text-champagne font-body mt-0.5">{item.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <a
                href="tel:+15559876543"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-gold/20 text-champagne font-body text-sm tracking-[0.1em] uppercase hover:border-gold/50 transition-all duration-500 rounded"
              >
                <Phone size={14} className="text-gold/70" />
                Call
              </a>
              <a
                href="mailto:hello@pashmoly.com"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-gold/20 text-champagne font-body text-sm tracking-[0.1em] uppercase hover:border-gold/50 transition-all duration-500 rounded"
              >
                <Mail size={14} className="text-gold/70" />
                Email
              </a>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-gold/20 text-champagne font-body text-sm tracking-[0.1em] uppercase hover:border-gold/50 transition-all duration-500 rounded"
              >
                <Navigation size={14} className="text-gold/70" />
                Directions
              </a>
            </div>
          </div>

          {/* Right - Map Card */}
          <div
            className={`transition-all duration-[1.4s] delay-200 ease-out ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="rounded border border-gold/10 bg-card/40 backdrop-blur-sm overflow-hidden h-full min-h-[320px] flex flex-col">
              <div className="flex-1 bg-muted/50 flex items-center justify-center relative">
                <div className="text-center p-8">
                  <MapPin size={32} className="text-gold/40 mx-auto mb-4" />
                  <p className="font-heading text-lg text-champagne/60 italic">127 Obsidian Lane</p>
                  <p className="font-body text-xs text-quartz/40 mt-1">Downtown District</p>
                </div>
                {/* Decorative grid overlay */}
                <div className="absolute inset-0 opacity-5" style={{
                  backgroundImage: 'linear-gradient(rgba(212,175,55,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.3) 1px, transparent 1px)',
                  backgroundSize: '40px 40px'
                }} />
              </div>
              <div className="p-5 text-center border-t border-gold/10">
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs tracking-[0.2em] uppercase text-gold/60 hover:text-gold font-body transition-colors duration-500"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
