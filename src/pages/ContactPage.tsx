import React, { useState } from 'react';
import { Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { useStore } from '../context/StoreContext';

interface Boutique {
  id: string;
  city: string;
  district: string;
  address: string;
  hours: string;
  phone: string;
  coords: string;
  pinX: number;
  pinY: number;
}

const BOUTIQUES: Boutique[] = [
  {
    id: 'nyc',
    city: 'New York',
    district: 'SoHo Flagship',
    address: '142 Mercer Street, New York, NY 10012',
    hours: 'Mon – Sun · 11:00 – 19:30',
    phone: '+1 (212) 555-0194',
    coords: '40.7244° N, 73.9991° W',
    pinX: 54,
    pinY: 46,
  },
  {
    id: 'paris',
    city: 'Paris',
    district: 'Le Marais Atelier',
    address: '28 Rue des Francs-Bourgeois, 75003 Paris',
    hours: 'Tue – Sun · 11:00 – 19:00',
    phone: '+33 1 42 78 01 22',
    coords: '48.8573° N, 2.3612° E',
    pinX: 66,
    pinY: 38,
  },
  {
    id: 'tokyo',
    city: 'Tokyo',
    district: 'Minami-Aoyama',
    address: '5-7-21 Minami-Aoyama, Minato-ku, Tokyo',
    hours: 'Daily · 12:00 – 20:00',
    phone: '+81 3-5555-0188',
    coords: '35.6646° N, 139.7124° E',
    pinX: 38,
    pinY: 56,
  },
];

export const ContactPage: React.FC = () => {
  const { showToast } = useStore();
  const [selectedBoutique, setSelectedBoutique] = useState<Boutique>(BOUTIQUES[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Sizing & Styling Inquiry');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || message.trim().length < 10) {
      showToast('Complete all fields', 'Please include a valid email and brief message.', 'error');
      return;
    }
    setSent(true);
    showToast('Inquiry received', 'Our client concierge responds within 12 hours.', 'accent');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <Reveal>
          <p className="text-xs font-medium text-[#D9541E]">Client Concierge</p>
          <h1 className="mt-2 text-4xl sm:text-5xl font-medium text-white">
            Get in touch
          </h1>
          <p className="mt-3 max-w-xl text-sm sm:text-base text-[#9A9A9F]">
            Private styling appointments, garment measurements, press inquiries, and worldwide order assistance.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          {/* Contact Form */}
          <div className="lg:col-span-6 rounded-[32px] border border-white/[0.08] bg-[#121215] p-7 sm:p-9">
            <h2 className="text-xl font-medium text-white">Send a message</h2>
            <p className="mt-1 text-xs text-[#9A9A9F]">
              Direct line to our SoHo & Milan studio advisors.
            </p>

            {sent ? (
              <div className="mt-8 rounded-2xl border border-white/12 bg-[#18181C] p-6">
                <p className="text-base font-medium text-white">Message delivered</p>
                <p className="mt-1.5 text-sm text-[#9A9A9F]">
                  Thank you for writing to CHICX. A specialist will reply shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-5 rounded-full border border-white/18 px-5 py-2.5 text-xs font-medium text-white hover:bg-white/10 cursor-pointer"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs text-[#9A9A9F] mb-1.5 ml-3">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jordan Ellis"
                    className="w-full rounded-full border border-white/12 bg-[#18181C] px-4 py-3 text-sm text-white placeholder:text-[#6C6C72] focus:border-white/40"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs text-[#9A9A9F] mb-1.5 ml-3">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jordan@domain.com"
                    className="w-full rounded-full border border-white/12 bg-[#18181C] px-4 py-3 text-sm text-white placeholder:text-[#6C6C72] focus:border-white/40"
                  />
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs text-[#9A9A9F] mb-1.5 ml-3">
                    Topic
                  </label>
                  <select
                    id="contact-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full rounded-full border border-white/12 bg-[#18181C] px-4 py-3 text-sm text-white focus:border-white/40"
                  >
                    <option>Sizing & Styling Inquiry</option>
                    <option>Order & Express Shipping</option>
                    <option>Private Showroom Appointment</option>
                    <option>Press & Editorial Pulls</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-msg" className="block text-xs text-[#9A9A9F] mb-1.5 ml-3">
                    Message
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us how we can help..."
                    className="w-full rounded-3xl border border-white/12 bg-[#18181C] px-4 py-3.5 text-sm text-white placeholder:text-[#6C6C72] focus:border-white/40 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#0B0B0C] hover:bg-[#D9541E] hover:text-white transition-colors cursor-pointer"
                >
                  <span>Send Message</span>
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>

          {/* Interactive Dark Architectural Studio Map & Boutique Details */}
          <div className="lg:col-span-6 flex flex-col rounded-[32px] border border-white/[0.08] bg-[#121215] p-7 sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-medium text-white">Flagship Showrooms</h2>
              <div className="flex items-center gap-1.5">
                {BOUTIQUES.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setSelectedBoutique(b)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      selectedBoutique.id === b.id
                        ? 'bg-white text-[#0B0B0C]'
                        : 'border border-white/12 text-[#9A9A9F] hover:text-white'
                    }`}
                  >
                    {b.city}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Dark Editorial Architectural Map */}
            <div className="relative mt-6 h-64 sm:h-72 w-full overflow-hidden rounded-3xl border border-white/[0.09] bg-[#0C0C0E]">
              <svg
                viewBox="0 0 600 320"
                className="h-full w-full"
                aria-label={`Architectural map of CHICX ${selectedBoutique.city} flagship`}
              >
                {/* City Blocks & Grid */}
                <defs>
                  <pattern id="streetGrid" width="60" height="48" patternUnits="userSpaceOnUse">
                    <path
                      d="M 60 0 L 0 0 0 48"
                      fill="none"
                      stroke="rgba(255,255,255,0.06)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="600" height="320" fill="url(#streetGrid)" />
                {/* Diagonal Avenues */}
                <path
                  d="M 0 230 L 600 75"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="3"
                />
                <path
                  d="M 120 0 L 245 320"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="2.5"
                />
                <path
                  d="M 380 0 L 450 320"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="2"
                />
                <path
                  d="M 0 140 L 600 185"
                  stroke="rgba(217,84,30,0.22)"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />
                {/* Architectural Building Footprints */}
                <rect x="64" y="54" width="48" height="34" rx="4" fill="rgba(255,255,255,0.035)" />
                <rect x="260" y="96" width="82" height="44" rx="4" fill="rgba(255,255,255,0.045)" />
                <rect x="420" y="150" width="90" height="52" rx="4" fill="rgba(255,255,255,0.035)" />
                <rect x="140" y="198" width="76" height="40" rx="4" fill="rgba(255,255,255,0.04)" />
              </svg>

              {/* Animated Studio Location Marker */}
              <div
                style={{
                  left: `${selectedBoutique.pinX}%`,
                  top: `${selectedBoutique.pinY}%`,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
              >
                <div className="relative flex items-center justify-center">
                  <span className="absolute h-16 w-16 rounded-full bg-[#D9541E]/20" />
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D9541E] text-white shadow-xl border-2 border-white">
                    <MapPin className="h-4 w-4" />
                  </span>
                </div>
                <div className="mt-2 -translate-x-1/2 left-1/2 relative whitespace-nowrap rounded-full glass-surface px-3.5 py-1 text-center text-[11px] font-medium text-white shadow-lg">
                  CHICX {selectedBoutique.district}
                </div>
              </div>

              <div className="absolute bottom-3.5 left-4 rounded-full bg-black/65 px-3 py-1 text-[11px] tabular-nums text-[#9A9A9F] backdrop-blur-md">
                {selectedBoutique.coords}
              </div>
            </div>

            {/* Boutique Info */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm">
              <div className="rounded-2xl border border-white/[0.07] bg-[#17171B] p-4">
                <div className="flex items-center gap-2 text-xs text-[#9A9A9F]">
                  <MapPin className="h-3.5 w-3.5 text-[#D9541E]" />
                  <span>Address</span>
                </div>
                <p className="mt-1.5 text-white">{selectedBoutique.address}</p>
              </div>
              <div className="rounded-2xl border border-white/[0.07] bg-[#17171B] p-4">
                <div className="flex items-center gap-2 text-xs text-[#9A9A9F]">
                  <Clock className="h-3.5 w-3.5 text-[#D9541E]" />
                  <span>Studio Hours</span>
                </div>
                <p className="mt-1.5 text-white">{selectedBoutique.hours}</p>
              </div>
              <div className="rounded-2xl border border-white/[0.07] bg-[#17171B] p-4">
                <div className="flex items-center gap-2 text-xs text-[#9A9A9F]">
                  <Phone className="h-3.5 w-3.5 text-[#D9541E]" />
                  <span>Telephone</span>
                </div>
                <p className="mt-1.5 tabular-nums text-white">{selectedBoutique.phone}</p>
              </div>
              <div className="rounded-2xl border border-white/[0.07] bg-[#17171B] p-4">
                <div className="flex items-center gap-2 text-xs text-[#9A9A9F]">
                  <Mail className="h-3.5 w-3.5 text-[#D9541E]" />
                  <span>Concierge Email</span>
                </div>
                <p className="mt-1.5 text-white">concierge@chicx.studio</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
