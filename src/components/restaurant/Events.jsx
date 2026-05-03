import useScrollAnimation from './useScrollAnimation';
import SectionEyebrow from './SectionEyebrow';

const EVENTS_IMG = 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80';

const WEEKLY_EVENTS = [
  { day: 'THU', name: 'Jazz & Wine', desc: 'Live jazz trio with curated wine flight pairing.', time: '8PM – 12AM' },
  { day: 'FRI', name: 'Deep House Fridays', desc: 'Resident DJ spins deep house and soulful electronica.', time: '10PM – 2AM' },
  { day: 'SAT', name: 'Chef\'s Late Table', desc: 'Surprise 7-course tasting menu by the head chef.', time: '9PM – 1AM' },
];

export default function Events() {
  const [ref, isVisible] = useScrollAnimation(0.1);

  return (
    <section id="events" className="py-20 lg:py-32 bg-muted/30" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Content */}
          <div
            className={`transition-all duration-[1.4s] ease-out ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <SectionEyebrow text="After Dark" />
            <h2 className="font-heading text-4xl lg:text-5xl font-light text-champagne tracking-[-0.02em] mb-8">
              Nights That
              <span className="italic text-gold"> Echo</span>
            </h2>

            <div className="space-y-6">
              {WEEKLY_EVENTS.map((event, i) => (
                <div
                  key={i}
                  className="group flex gap-5 p-5 rounded border border-gold/8 bg-card/30 backdrop-blur-sm
                    hover:border-gold/25 hover:shadow-[0_0_30px_rgba(212,175,55,0.06)] transition-all duration-700"
                >
                  <div className="flex-shrink-0 w-14 h-14 rounded flex items-center justify-center border border-gold/20 bg-gold/5">
                    <span className="font-heading text-lg font-semibold text-gold">{event.day}</span>
                  </div>
                  <div>
                    <h3 className="font-heading text-xl text-champagne mb-1 tracking-wide uppercase">
                      {event.name}
                    </h3>
                    <p className="font-body text-sm text-quartz leading-relaxed mb-2">{event.desc}</p>
                    <span className="text-[11px] tracking-[0.2em] text-gold/50 font-body uppercase">{event.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Image */}
          <div
            className={`transition-all duration-[1.4s] delay-200 ease-out ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="relative">
              <img
                src={EVENTS_IMG}
                alt="DJ at Pashmoly"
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
