import React, { useState } from 'react';
import { ArrowUpRight, Instagram, Mail, Share2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BrandLogoMark } from './Navbar';

export const Footer: React.FC = () => {
  const { navigate, goToCategory, showToast } = useStore();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Enter a valid email', 'Please include an @ address to subscribe.', 'error');
      return;
    }
    showToast('Subscribed to CHICX', 'You will receive private capsule alerts.', 'accent');
    setEmail('');
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#09090A] pt-16 pb-10 sm:pt-20">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        {/* Top Row: Large Wordmark + Newsletter */}
        <div className="grid grid-cols-1 gap-10 pb-14 border-b border-white/[0.08] lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex items-center gap-3 group cursor-pointer"
            >
              <BrandLogoMark className="h-10 w-10" />
              <span className="text-4xl sm:text-5xl font-semibold tracking-[0.12em] text-white">
                CHICX
              </span>
            </button>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#9A9A9F]">
              Modern editorial fashion crafted around architectural proportion, natural fabrics, and timeless dark-mode elegance.
            </p>
          </div>

          <div className="lg:col-span-6 lg:flex lg:flex-col lg:items-end">
            <div className="w-full max-w-md">
              <p className="text-sm font-medium text-white">Join the private list</p>
              <p className="mt-1 text-xs text-[#9A9A9F]">
                Early access to seasonal drops, archive sales, and Milan lookbooks.
              </p>
              <form onSubmit={handleSubscribe} className="mt-4 flex items-center gap-2">
                <label htmlFor="footer-newsletter" className="sr-only">
                  Email address
                </label>
                <div className="relative flex-1">
                  <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6C6C72]" />
                  <input
                    id="footer-newsletter"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full rounded-full border border-white/[0.12] bg-[#141417] py-3 pl-11 pr-4 text-sm text-white placeholder:text-[#6C6C72] focus:border-white/35 transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#0B0B0C] hover:bg-[#D9541E] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Join</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Link Columns */}
        <div className="grid grid-cols-2 gap-8 py-12 sm:grid-cols-4">
          <div>
            <h3 className="text-sm font-semibold text-white">Shop</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#9A9A9F]">
              <li>
                <button type="button" onClick={() => navigate('/shop')} className="hover:text-white transition-colors cursor-pointer">
                  All Arrivals
                </button>
              </li>
              <li>
                <button type="button" onClick={() => goToCategory('Men')} className="hover:text-white transition-colors cursor-pointer">
                  Men
                </button>
              </li>
              <li>
                <button type="button" onClick={() => goToCategory('Women')} className="hover:text-white transition-colors cursor-pointer">
                  Women
                </button>
              </li>
              <li>
                <button type="button" onClick={() => goToCategory('Accessories')} className="hover:text-white transition-colors cursor-pointer">
                  Accessories
                </button>
              </li>
              <li>
                <button type="button" onClick={() => goToCategory('Footwear')} className="hover:text-white transition-colors cursor-pointer">
                  Footwear
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/sale')} className="text-[#D9541E] hover:text-[#EA6B36] transition-colors cursor-pointer">
                  Seasonal Sale
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#9A9A9F]">
              <li>
                <button type="button" onClick={() => navigate('/about')} className="hover:text-white transition-colors cursor-pointer">
                  About CHICX
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/showcase')} className="hover:text-white transition-colors cursor-pointer">
                  Campaign Showcase
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/blog')} className="hover:text-white transition-colors cursor-pointer">
                  Editorial Journal
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/contact')} className="hover:text-white transition-colors cursor-pointer">
                  Flagship Boutiques
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Help</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#9A9A9F]">
              <li>
                <button type="button" onClick={() => navigate('/contact')} className="hover:text-white transition-colors cursor-pointer">
                  Client Concierge
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/cart')} className="hover:text-white transition-colors cursor-pointer">
                  Shopping Bag
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/checkout')} className="hover:text-white transition-colors cursor-pointer">
                  Shipping & Delivery
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/login')} className="hover:text-white transition-colors cursor-pointer">
                  Member Account
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Legal</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#9A9A9F]">
              <li>
                <button
                  type="button"
                  onClick={() => showToast('Privacy Policy', 'Zero third-party ad tracking. Local encrypted preferences.')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => showToast('Terms of Sale', '30-day complimentary returns on all unworn garments.')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Terms of Sale
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => showToast('Accessibility', 'CHICX conforms to WCAG 2.1 AA contrast & keyboard standards.')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Accessibility
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => showToast('Sustainability Report', '100% RWS wool & vegetable-tanned European leather.')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Sustainability
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Strip: Socials, Payment Badges, Copyright */}
        <div className="flex flex-col gap-5 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            {[
              { label: 'Instagram', icon: Instagram },
              { label: 'Share CHICX', icon: Share2 },
            ].map(({ label, icon: Icon }) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                onClick={() => showToast(label, '@chicx.atelier')}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.1] text-[#9A9A9F] hover:border-white/30 hover:text-white transition-colors cursor-pointer"
              >
                <Icon className="h-4 w-4" />
              </button>
            ))}
            <span className="ml-2 text-xs text-[#6C6C72]">
              © {new Date().getFullYear()} CHICX Studio. All rights reserved.
            </span>
          </div>

          {/* Payment Icons */}
          <div className="flex flex-wrap items-center gap-2" aria-label="Accepted payment methods">
            {['VISA', 'MASTERCARD', 'AMEX', 'APPLE PAY', 'KLARNA'].map((method) => (
              <span
                key={method}
                className="rounded-md border border-white/[0.1] bg-[#141417] px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#9A9A9F]"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
