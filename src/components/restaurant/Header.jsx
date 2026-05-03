import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Cocktails', href: '#cocktails' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Events', href: '#events' },
  { label: 'Reserve', href: '#reserve' },
  { label: 'Visit', href: '#visit' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? 'bg-obsidian/80 backdrop-blur-xl border-b border-gold/10'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          {/* Mobile Header */}
          <div className="flex lg:hidden items-center justify-between h-16">
            <button onClick={() => setMobileOpen(!mobileOpen)} className="text-champagne p-2">
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
            <span className="font-heading text-xl text-champagne tracking-wider">P</span>
            <div className="w-10" />
          </div>

          {/* Desktop Header */}
          <div className="hidden lg:flex items-center justify-between h-20">
            <div className="flex-1" />
            <div className="flex flex-col items-center">
              <span className="font-heading text-2xl text-champagne tracking-[0.15em] font-light">
                PASHMOLY
              </span>
              <span className="text-[10px] tracking-[0.4em] text-gold-light/60 uppercase font-body mt-0.5">
                Restaurant & Lounge
              </span>
            </div>
            <nav className="flex-1 flex justify-end gap-8">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollTo(item.href)}
                  className="text-xs tracking-[0.2em] uppercase text-quartz hover:text-gold transition-colors duration-500 font-body"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-obsidian/95 backdrop-blur-2xl transition-all duration-700 lg:hidden flex flex-col items-center justify-center gap-8 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <span className="font-heading text-3xl text-champagne tracking-[0.2em] mb-8">PASHMOLY</span>
        {NAV_ITEMS.map((item, i) => (
          <button
            key={item.label}
            onClick={() => scrollTo(item.href)}
            className="text-sm tracking-[0.3em] uppercase text-quartz hover:text-gold transition-all duration-500 font-body"
            style={{ transitionDelay: `${i * 50}ms` }}
          >
            {item.label}
          </button>
        ))}
      </div>
    </>
  );
}
