import { useState } from 'react';
import { Phone, Users, Calendar, Clock, MessageCircle } from 'lucide-react';
import useScrollAnimation from './useScrollAnimation';
import SectionEyebrow from './SectionEyebrow';

const INFO_ITEMS = [
  { icon: Users, label: 'Party Size', value: 'Up to 12 guests' },
  { icon: Calendar, label: 'Advance Booking', value: 'Recommended 2–3 days' },
  { icon: Clock, label: 'Service Hours', value: 'Tue–Sun, 6PM–2AM' },
  { icon: Phone, label: 'Direct Line', value: '+1 (555) 987-6543' },
];

export default function Reservation() {
  const [ref, isVisible] = useScrollAnimation(0.1);
  const [form, setForm] = useState({
    name: '', email: '', phone: '', date: '', time: '', guests: '2', notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="reserve" className="py-20 lg:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left - Info */}
          <div
            className={`transition-all duration-[1.4s] ease-out ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <SectionEyebrow text="Reservations" />
            <h2 className="font-heading text-4xl lg:text-5xl font-light text-champagne tracking-[-0.02em] mb-6">
              Your Table
              <span className="italic text-gold"> Awaits</span>
            </h2>
            <p className="font-body text-base text-quartz leading-relaxed mb-10 max-w-md">
              Secure your evening at Pashmoly. Whether it's an intimate dinner for two or a celebration
              with friends, we'll curate the perfect experience.
            </p>

            <div className="space-y-5 mb-10">
              {INFO_ITEMS.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full border border-gold/15 flex items-center justify-center">
                      <Icon size={16} className="text-gold/70" />
                    </div>
                    <div>
                      <span className="text-xs text-quartz/50 font-body uppercase tracking-wider">{item.label}</span>
                      <p className="text-sm text-champagne font-body">{item.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <a
              href="https://wa.me/15559876543"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3 border border-gold/20 text-champagne font-body text-sm tracking-[0.1em] uppercase hover:border-gold/50 transition-all duration-500 rounded"
            >
              <MessageCircle size={16} className="text-gold" />
              Book via WhatsApp
            </a>
          </div>

          {/* Right - Form */}
          <div
            className={`transition-all duration-[1.4s] delay-200 ease-out ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            {submitted ? (
              <div className="p-10 rounded border border-gold/15 bg-card/50 backdrop-blur-sm text-center">
                <div className="w-16 h-16 rounded-full border border-gold/30 flex items-center justify-center mx-auto mb-6">
                  <Calendar size={24} className="text-gold" />
                </div>
                <h3 className="font-heading text-2xl text-champagne mb-3">Reservation Received</h3>
                <p className="font-body text-sm text-quartz">
                  We'll confirm your booking via email within 2 hours. See you soon.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="p-8 lg:p-10 rounded border border-gold/10 bg-card/40 backdrop-blur-sm space-y-6"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 sm:col-span-1">
                    <label className="text-[11px] tracking-[0.2em] uppercase text-quartz/60 font-body mb-2 block">
                      Name
                    </label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-transparent border-b border-gold/15 pb-2 text-champagne font-body text-sm focus:border-gold/50 focus:outline-none transition-colors placeholder:text-quartz/30"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <label className="text-[11px] tracking-[0.2em] uppercase text-quartz/60 font-body mb-2 block">
                      Email
                    </label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-transparent border-b border-gold/15 pb-2 text-champagne font-body text-sm focus:border-gold/50 focus:outline-none transition-colors placeholder:text-quartz/30"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] tracking-[0.2em] uppercase text-quartz/60 font-body mb-2 block">
                    Phone
                  </label>
                  <input
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-gold/15 pb-2 text-champagne font-body text-sm focus:border-gold/50 focus:outline-none transition-colors placeholder:text-quartz/30"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="text-[11px] tracking-[0.2em] uppercase text-quartz/60 font-body mb-2 block">
                      Date
                    </label>
                    <input
                      name="date"
                      type="date"
                      value={form.date}
                      onChange={handleChange}
                      required
                      className="w-full bg-transparent border-b border-gold/15 pb-2 text-champagne font-body text-sm focus:border-gold/50 focus:outline-none transition-colors [color-scheme:dark]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] tracking-[0.2em] uppercase text-quartz/60 font-body mb-2 block">
                      Time
                    </label>
                    <select
                      name="time"
                      value={form.time}
                      onChange={handleChange}
                      required
                      className="w-full bg-transparent border-b border-gold/15 pb-2 text-champagne font-body text-sm focus:border-gold/50 focus:outline-none appearance-none cursor-pointer"
                    >
                      <option value="" className="bg-card text-quartz">Select</option>
                      {['6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM', '10:00 PM', '11:00 PM'].map((t) => (
                        <option key={t} value={t} className="bg-card text-champagne">{t}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[11px] tracking-[0.2em] uppercase text-quartz/60 font-body mb-2 block">
                      Guests
                    </label>
                    <select
                      name="guests"
                      value={form.guests}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-gold/15 pb-2 text-champagne font-body text-sm focus:border-gold/50 focus:outline-none appearance-none cursor-pointer"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => (
                        <option key={n} value={n} className="bg-card text-champagne">{n}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] tracking-[0.2em] uppercase text-quartz/60 font-body mb-2 block">
                    Special Requests
                  </label>
                  <textarea
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                    rows={3}
                    className="w-full bg-transparent border-b border-gold/15 pb-2 text-champagne font-body text-sm focus:border-gold/50 focus:outline-none transition-colors placeholder:text-quartz/30 resize-none"
                    placeholder="Dietary needs, celebrations, seating preference..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-gold text-obsidian font-body text-sm tracking-[0.15em] uppercase font-semibold hover:bg-gold-light transition-all duration-500"
                >
                  Confirm Reservation
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
