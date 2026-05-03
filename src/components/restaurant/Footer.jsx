import GoldDivider from './GoldDivider';

const LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Cocktails', href: '#cocktails' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Events', href: '#events' },
  { label: 'Reservations', href: '#reserve' },
  { label: 'Visit', href: '#visit' },
];

const SOCIALS = [
  { label: 'Instagram', href: '#' },
  { label: 'Facebook', href: '#' },
  { label: 'TikTok', href: '#' },
];

export default function Footer() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="py-16 lg:py-24 bg-muted/20 border-t border-gold/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <span className="font-heading text-2xl text-champagne tracking-[0.15em] font-light">
              PASHMOLY
            </span>
            <p className="font-body text-sm text-quartz leading-relaxed mt-4 max-w-xs">
              A premium dining and lounge experience where culinary artistry meets the energy of the night.
            </p>
          </div>

          {/* Links */}
          <div>
            <span className="text-[11px] tracking-[0.3em] uppercase text-gold/50 font-body mb-5 block">
              Explore
            </span>
            <div className="grid grid-cols-2 gap-3">
              {LINKS.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  className="text-left text-sm text-quartz hover:text-gold font-body transition-colors duration-500"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Socials */}
          <div>
            <span className="text-[11px] tracking-[0.3em] uppercase text-gold/50 font-body mb-5 block">
              Follow
            </span>
            <div className="flex flex-col gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="text-sm text-quartz hover:text-gold font-body transition-colors duration-500"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <GoldDivider />

        <div className="text-center mt-8">
          <p className="text-xs text-quartz/40 font-body">
            © {new Date().getFullYear()} Pashmoly Restaurant & Lounge. All rights reserved.
          </p>
          <p className="font-heading text-sm italic text-gold/30 mt-2">
            Where dinner turns after dark.
          </p>
        </div>
      </div>
    </footer>
  );
}
