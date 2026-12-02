import React, { useEffect, useState } from 'react';
import { LogOut, Menu, ShoppingBag, User, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Shop', path: '/shop' },
  { label: 'Sale', path: '/sale' },
  { label: 'Blog', path: '/blog' },
  { label: 'Showcase', path: '/showcase' },
];

export const BrandLogoMark: React.FC<{ className?: string }> = ({ className = 'h-7 w-7' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="36" height="36" rx="18" fill="white" fillOpacity="0.08" />
    <path
      d="M23.8 13.4A7.6 7.6 0 1 0 23.8 22.6"
      stroke="#FFFFFF"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <circle cx="24.5" cy="18" r="2.2" fill="#D9541E" />
  </svg>
);

export const Navbar: React.FC = () => {
  const {
    route,
    navigate,
    cartCount,
    cartPulse,
    setIsCartOpen,
    user,
    setAuthModalMode,
    logout,
  } = useStore();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [route.path]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isActive = (path: string) => {
    if (path === '/') return route.path === '/';
    return route.path === path || route.path.startsWith(`${path}/`);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0B0B0C]/82 backdrop-blur-xl border-b border-white/[0.08] py-3'
            : 'bg-transparent py-4 sm:py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-6 px-5 sm:px-8">
          {/* Left: Brand Logo & Wordmark */}
          <button
            type="button"
            onClick={() => navigate('/')}
            aria-label="CHICX Home"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group cursor-pointer"
          >
            <BrandLogoMark className="h-8 w-8 transition-transform duration-200 group-hover:scale-105" />
            <span className="font-semibold text-[18px] tracking-[0.14em] text-white">
              CHICX
            </span>
          </button>

          {/* Center: Dark Pill Nav Container */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 rounded-full border border-white/[0.09] bg-[#141417]/88 p-1.5 backdrop-blur-xl"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.path);
              return (
                <button
                  key={link.path}
                  type="button"
                  onClick={() => navigate(link.path)}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-full px-5 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-white text-[#0B0B0C] shadow-sm'
                      : 'text-[#B4B4BA] hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Cart Circle + Login / Sign up Pills */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Open shopping bag (${cartCount} items)`}
              className={`relative flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.12] bg-[#161619]/85 text-white hover:border-white/30 hover:bg-[#1E1E22] transition-all duration-200 cursor-pointer ${
                cartPulse ? 'scale-110 border-[#D9541E]' : ''
              }`}
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.75} />
              {cartCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#D9541E] px-1 text-[11px] font-semibold tabular-nums text-white shadow">
                  {cartCount}
                </span>
              )}
            </button>

            {user ? (
              <div className="hidden lg:flex items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#161619]/85 px-4 py-2.5 text-[13px] font-medium text-white whitespace-nowrap">
                  <User className="h-3.5 w-3.5 text-[#D9541E]" />
                  {user.name}
                </span>
                <button
                  type="button"
                  onClick={logout}
                  aria-label="Sign out"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.12] bg-transparent text-[#9A9A9F] hover:text-white hover:border-white/30 transition-colors cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="hidden lg:flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setAuthModalMode('login')}
                  className="rounded-full border border-white/[0.18] px-5 py-2.5 text-[13px] font-medium text-white hover:border-white/40 hover:bg-white/[0.06] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => setAuthModalMode('signup')}
                  className="rounded-full bg-white px-5 py-2.5 text-[13px] font-semibold text-[#0B0B0C] hover:bg-[#F0F0F2] active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Sign up
                </button>
              </div>
            )}

            {/* Mobile menu trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="flex lg:hidden h-11 w-11 items-center justify-center rounded-full border border-white/[0.12] bg-[#161619]/85 text-white hover:bg-[#202024] transition-colors cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Slide-in Dark Overlay */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-50 lg:hidden transition-all duration-300 ${
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div
          className="absolute inset-0 bg-black/70 backdrop-blur-md"
          onClick={() => setMobileOpen(false)}
        />
        <aside
          aria-label="Mobile menu"
          className={`absolute inset-y-0 right-0 flex w-full max-w-[380px] flex-col justify-between bg-[#0E0E10] border-l border-white/[0.09] p-6 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="flex items-center gap-2.5"
              >
                <BrandLogoMark className="h-8 w-8" />
                <span className="font-semibold text-lg tracking-[0.14em] text-white">CHICX</span>
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 text-white hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-10 flex flex-col gap-2">
              {NAV_LINKS.map((link) => {
                const active = isActive(link.path);
                return (
                  <button
                    key={link.path}
                    type="button"
                    onClick={() => navigate(link.path)}
                    className={`flex items-center justify-between rounded-full px-5 py-3.5 text-left text-lg font-medium transition-colors ${
                      active
                        ? 'bg-white text-[#0B0B0C]'
                        : 'text-white/85 hover:bg-white/[0.06]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {link.path === '/sale' && (
                      <span
                        className={`text-xs font-medium ${
                          active ? 'text-[#D9541E]' : 'text-[#D9541E]'
                        }`}
                      >
                        Up to 40%
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="mt-6 border-t border-white/[0.08] pt-6 flex flex-wrap gap-x-6 gap-y-3 px-2 text-sm text-[#9A9A9F]">
              <button type="button" onClick={() => navigate('/about')} className="hover:text-white">
                About
              </button>
              <button type="button" onClick={() => navigate('/contact')} className="hover:text-white">
                Contact
              </button>
              <button type="button" onClick={() => navigate('/cart')} className="hover:text-white">
                Bag ({cartCount})
              </button>
            </div>
          </div>

          <div className="border-t border-white/[0.08] pt-6">
            {user ? (
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-white">{user.name}</p>
                  <p className="text-xs text-[#9A9A9F]">{user.email}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                  }}
                  className="rounded-full border border-white/16 px-4 py-2.5 text-xs font-medium text-white hover:bg-white/10"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setAuthModalMode('login');
                  }}
                  className="rounded-full border border-white/18 py-3 text-sm font-medium text-white hover:bg-white/[0.06]"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setAuthModalMode('signup');
                  }}
                  className="rounded-full bg-white py-3 text-sm font-semibold text-[#0B0B0C]"
                >
                  Sign up
                </button>
              </div>
            )}
          </div>
        </aside>
      </div>
    </>
  );
};
