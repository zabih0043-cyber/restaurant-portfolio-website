import { useEffect, useState } from 'react';

export default function MobileCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = () => {
    const el = document.querySelector('#reserve');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 lg:hidden p-4 bg-obsidian/90 backdrop-blur-xl border-t border-gold/10
        transition-all duration-700 ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
        }`}
    >
      <button
        onClick={scrollTo}
        className="w-full py-3.5 bg-gold text-obsidian font-body text-sm tracking-[0.15em] uppercase font-semibold hover:bg-gold-light transition-all duration-500"
      >
        Reserve a Table
      </button>
    </div>
  );
}
