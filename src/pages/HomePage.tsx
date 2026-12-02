import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Mail, Star } from 'lucide-react';
import { CountdownTimer } from '../components/CountdownTimer';
import { EditorialImage } from '../components/EditorialImage';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { useStore } from '../context/StoreContext';
import {
  BRAND_PARTNERS,
  FEATURED_CATEGORIES,
  HERO_SLIDES,
  LOOKBOOK_FRAMES,
  TESTIMONIALS,
} from '../data/content';

export const HomePage: React.FC = () => {
  const { products, navigate, goToCategory, showToast } = useStore();

  // Hero 5-card Arch Carousel state (index 2 starts centered on Obsidian & Sienna with "$400/mo")
  const [activeSlide, setActiveSlide] = useState(2);
  const [isPaused, setIsPaused] = useState(false);
  const pointerStartX = useRef<number | null>(null);
  const dragDelta = useRef(0);

  // Testimonial slider state
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  // Newsletter CTA state
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const totalSlides = HERO_SLIDES.length;

  const nextSlide = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Autoplay every 5s when not hovered/focused
  useEffect(() => {
    if (isPaused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % totalSlides);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [isPaused, totalSlides]);

  const getRelativeOffset = (index: number) => {
    let diff = index - activeSlide;
    if (diff > totalSlides / 2) diff -= totalSlides;
    if (diff < -totalSlides / 2) diff += totalSlides;
    return diff;
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    pointerStartX.current = e.clientX;
    dragDelta.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (pointerStartX.current === null) return;
    dragDelta.current = e.clientX - pointerStartX.current;
  };

  const handlePointerUp = () => {
    if (pointerStartX.current === null) return;
    if (dragDelta.current < -45) nextSlide();
    else if (dragDelta.current > 45) prevSlide();
    pointerStartX.current = null;
    dragDelta.current = 0;
  };

  const handleHeroKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextSlide();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevSlide();
    }
  };

  const trendingProducts = products.filter((p) => p.trending).slice(0, 8);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.includes('@')) {
      showToast('Enter a valid email', 'Please check your email format.', 'error');
      return;
    }
    showToast('Welcome to the CHICX List', 'Private lookbook access sent to your inbox.', 'accent');
    setNewsletterEmail('');
  };

  return (
    <div className="overflow-x-clip">
      {/* HERO SECTION */}
      <section className="relative hero-spotlight pt-28 pb-16 sm:pt-36 sm:pb-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          {/* Centered Editorial Copy */}
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <div className="inline-flex items-center rounded-full border border-white/18 bg-white/[0.03] px-4 py-1.5 text-xs font-medium text-[#D5D5DA]">
              New spring collection 2023
            </div>

            <h1 className="mt-6 text-[clamp(2.35rem,5.2vw,4.6rem)] font-medium leading-[1.06] tracking-[-0.035em] text-white">
              Where style speaks, trends resonate, fashion flourishes
            </h1>

            <p className="mt-5 max-w-xl text-sm sm:text-base font-light leading-relaxed text-[#9A9A9F]">
              Unveiling a fashion destination where trends blend seamlessly with your individual style aspirations. Discover today!
            </p>

            {/* Primary White Pill CTA with Circular Sliding Arrow */}
            <div className="mt-8">
              <button
                type="button"
                onClick={() => navigate('/shop')}
                className="group inline-flex items-center gap-4 rounded-full bg-white py-2 pl-6 pr-2 text-sm font-semibold text-[#0B0B0C] hover:scale-[1.02] hover:bg-[#F5F5F7] active:scale-[0.98] transition-all duration-200 cursor-pointer shadow-[0_12px_40px_rgba(255,255,255,0.12)]"
              >
                <span>New collection</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0B0B0C] text-white overflow-hidden transition-colors duration-200 group-hover:bg-[#D9541E]">
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* 5-Card Tall Arch Editorial Carousel */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Spring collection editorial showcase"
          tabIndex={0}
          onKeyDown={handleHeroKeyDown}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative mx-auto mt-12 sm:mt-16 max-w-[1440px] select-none touch-pan-y cursor-grab active:cursor-grabbing"
        >
          <div className="relative h-[430px] sm:h-[520px] lg:h-[590px] w-full overflow-hidden">
            {HERO_SLIDES.map((slide, index) => {
              const offset = getRelativeOffset(index);
              const abs = Math.abs(offset);
              const isCenter = offset === 0;

              // Position each of the 5 arches symmetrically; outer two crop gracefully at edges
              const translateXPercent = offset * 104;
              const scale = isCenter ? 1 : abs === 1 ? 0.85 : 0.72;
              const translateY = isCenter ? 0 : abs === 1 ? 34 : 62;
              const opacity = isCenter ? 1 : abs === 1 ? 0.86 : 0.52;
              const zIndex = isCenter ? 30 : abs === 1 ? 20 : 10;

              return (
                <div
                  key={slide.id}
                  style={{
                    transform: `translate3d(calc(-50% + ${translateXPercent}%), ${translateY}px, 0) scale(${scale})`,
                    opacity,
                    zIndex,
                  }}
                  className="absolute left-1/2 top-0 h-[420px] w-[265px] sm:h-[500px] sm:w-[320px] lg:h-[560px] lg:w-[360px] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
                >
                  <div
                    onClick={() => {
                      if (Math.abs(dragDelta.current) > 12) return;
                      if (isCenter) {
                        navigate(`/product/${slide.productSlug}`);
                      } else {
                        setActiveSlide(index);
                      }
                    }}
                    className={`group relative h-full w-full overflow-hidden arch-frame-pure border transition-colors duration-300 cursor-pointer ${
                      isCenter
                        ? 'border-white/22 shadow-[0_32px_80px_rgba(0,0,0,0.75)]'
                        : 'border-white/10'
                    }`}
                  >
                    <EditorialImage
                      src={slide.image}
                      alt={`${slide.title} — ${slide.subtitle}`}
                      priority={abs <= 1}
                      containerClassName="h-full w-full"
                      className={`transition-transform duration-700 group-hover:scale-105 ${
                        slide.imageClass || 'object-top'
                      }`}
                    />

                    {/* Subtle bottom editorial caption gradient */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />

                    <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-2">
                      <div>
                        <p className="text-[11px] text-white/75">{slide.subtitle}</p>
                        <p className="text-base font-medium text-white">{slide.title}</p>
                      </div>
                      {isCenter && (
                        <span className="flex h-9 w-9 items-center justify-center rounded-full glass-badge text-white group-hover:bg-white group-hover:text-[#0B0B0C] transition-colors">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      )}
                    </div>

                    {/* Glassmorphic Circular Price Badge on Center Arch */}
                    {isCenter && (
                      <div className="pointer-events-none absolute right-5 top-16 sm:right-6 sm:top-20 flex h-24 w-24 sm:h-28 sm:w-28 flex-col items-center justify-center rounded-full glass-badge p-3 text-center shadow-xl">
                        <span className="text-[10px] leading-tight text-white/80">
                          {slide.priceLabel.includes('$400/mo') ? 'Price for all' : 'Starting'}
                        </span>
                        <span className="mt-0.5 text-sm sm:text-base font-semibold tabular-nums text-white leading-tight">
                          {slide.priceLabel.includes('$400/mo')
                            ? '$400/mo'
                            : slide.priceLabel.replace('Capsule from ', '').replace('Objects from ', '')}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Circular Glass Prev / Next Arrows */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous look"
            className="absolute left-4 sm:left-8 top-1/2 z-40 -translate-y-1/2 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full glass-surface text-white hover:bg-white hover:text-[#0B0B0C] active:scale-95 transition-all duration-200 cursor-pointer"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next look"
            className="absolute right-4 sm:right-8 top-1/2 z-40 -translate-y-1/2 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full glass-surface text-white hover:bg-white hover:text-[#0B0B0C] active:scale-95 transition-all duration-200 cursor-pointer"
          >
            <ArrowRight className="h-5 w-5" />
          </button>

          {/* Subtle Slide Indicators */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={`Go to look ${idx + 1}: ${s.title}`}
                aria-current={activeSlide === idx}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  activeSlide === idx
                    ? 'w-8 bg-white'
                    : 'w-2 bg-white/25 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* BRAND LOGOS INFINITE MARQUEE */}
      <section
        aria-label="Partner fashion houses"
        className="border-y border-white/[0.07] bg-[#0E0E10] py-7 overflow-hidden"
      >
        <div className="animate-marquee flex items-center gap-14 sm:gap-20">
          {[...BRAND_PARTNERS, ...BRAND_PARTNERS].map((brand, idx) => (
            <span
              key={`${brand}-${idx}`}
              className="text-sm sm:text-base font-semibold tracking-[0.26em] text-white/38 hover:text-white/75 transition-colors whitespace-nowrap select-none"
            >
              {brand}
            </span>
          ))}
        </div>
      </section>

      {/* FEATURED CATEGORIES — 4 ARCH CARDS */}
      <section className="mx-auto max-w-[1360px] px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium text-[#D9541E]">Curated Departments</p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-medium text-white">
                Shop by silhouette
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/shop')}
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#9A9A9F] hover:text-white transition-colors cursor-pointer self-start sm:self-auto"
            >
              <span>Explore full catalog</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {FEATURED_CATEGORIES.map((cat, idx) => (
            <Reveal key={cat.name} delay={idx * 70}>
              <button
                type="button"
                onClick={() => goToCategory(cat.name)}
                className="group relative block aspect-[3/4] w-full overflow-hidden arch-frame border border-white/[0.08] bg-[#161619] text-left cursor-pointer"
              >
                <EditorialImage
                  src={cat.image}
                  alt={`${cat.name} collection`}
                  containerClassName="h-full w-full"
                  className={`transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-108 ${
                    cat.imageClass || 'object-top'
                  }`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="absolute inset-x-4 bottom-5 sm:inset-x-5 sm:bottom-6 flex items-end justify-between gap-2">
                  <div>
                    <p className="text-xs text-white/70">{cat.count}</p>
                    <h3 className="mt-0.5 text-xl sm:text-2xl font-medium text-white">
                      {cat.name}
                    </h3>
                    <p className="mt-1 hidden sm:block text-xs text-white/65 line-clamp-1">
                      {cat.tagline}
                    </p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full glass-badge text-white transition-all duration-200 group-hover:bg-white group-hover:text-[#0B0B0C]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TRENDING PRODUCTS */}
      <section className="mx-auto max-w-[1360px] px-5 py-14 sm:px-8 sm:py-20">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium text-[#D9541E]">Most Requested</p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-medium text-white">
                Trending right now
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/shop')}
              className="group inline-flex items-center gap-3 rounded-full border border-white/16 px-5 py-2.5 text-sm font-medium text-white hover:bg-white hover:text-[#0B0B0C] transition-colors cursor-pointer self-start sm:self-auto"
            >
              <span>View all 24 pieces</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {trendingProducts.map((product, idx) => (
            <Reveal key={product.id} delay={(idx % 4) * 60}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* END-OF-SEASON SALE PROMO BANNER */}
      <section className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-[36px] border border-white/[0.1] bg-gradient-to-br from-[#191514] via-[#131316] to-[#1D120D] p-8 sm:p-12 lg:p-16">
            {/* Subtle warm spotlight glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#D9541E]/20 blur-[100px]"
            />

            <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-medium text-[#D9541E]">Private Seasonal Archive</p>
                <h2 className="mt-3 text-3xl sm:text-5xl font-medium leading-[1.08] text-white">
                  Up to 40% off, end-of-season sale
                </h2>
                <p className="mt-4 max-w-xl text-sm sm:text-base text-[#9A9A9F] leading-relaxed">
                  Limited archive quantities across virgin wool outerwear, vegetable-tanned flight jackets, and handcrafted Portuguese footwear.
                </p>

                <div className="mt-7">
                  <CountdownTimer />
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigate('/sale')}
                    className="group inline-flex items-center gap-3 rounded-full bg-white py-2.5 pl-6 pr-2.5 text-sm font-semibold text-[#0B0B0C] hover:bg-[#D9541E] hover:text-white transition-colors cursor-pointer"
                  >
                    <span>Shop the Sale</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0B0B0C] text-white group-hover:bg-white group-hover:text-[#0B0B0C] transition-colors">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </button>
                  <span className="text-xs text-[#9A9A9F] px-2">
                    Extra 15% off with code <strong className="text-white font-medium">CHICX15</strong>
                  </span>
                </div>
              </div>

              {/* Right visual arch preview */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="relative grid grid-cols-2 gap-4 max-w-md w-full">
                  <div className="aspect-[3/4] overflow-hidden arch-frame border border-white/12">
                    <EditorialImage
                      src="/src/assets/images/chicx_hero_center_1796156299725.jpg"
                      alt="Obsidian Trench on sale"
                      containerClassName="h-full w-full"
                      className="object-top"
                    />
                  </div>
                  <div className="mt-8 aspect-[3/4] overflow-hidden arch-frame border border-white/12">
                    <EditorialImage
                      src="/src/assets/images/chicx_streetwear_outerwear_1796156302623.jpg"
                      alt="Washed Calfskin Bomber on sale"
                      containerClassName="h-full w-full"
                      className="object-top"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* LOOKBOOK / SHOWCASE ASYMMETRIC MASONRY GRID */}
      <section className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium text-[#D9541E]">Campaign Lookbook</p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-medium text-white">
                Editorial Showcase
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/showcase')}
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#9A9A9F] hover:text-white transition-colors cursor-pointer self-start sm:self-auto"
            >
              <span>Shop full editorial gallery</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Left tall feature */}
          <Reveal className="md:col-span-5">
            <button
              type="button"
              onClick={() => navigate('/showcase')}
              className="group relative block h-[460px] sm:h-[580px] w-full overflow-hidden rounded-[28px] border border-white/[0.08] text-left cursor-pointer"
            >
              <EditorialImage
                src={LOOKBOOK_FRAMES[0].image}
                alt={LOOKBOOK_FRAMES[0].title}
                containerClassName="h-full w-full"
                className="object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute inset-x-6 bottom-6 flex items-end justify-between">
                <div>
                  <p className="text-xs text-white/75">{LOOKBOOK_FRAMES[0].location}</p>
                  <p className="mt-1 text-xl font-medium text-white">{LOOKBOOK_FRAMES[0].title}</p>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-full glass-badge text-white group-hover:bg-white group-hover:text-[#0B0B0C] transition-colors">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </button>
          </Reveal>

          {/* Center stacked pair */}
          <div className="md:col-span-4 flex flex-col gap-5">
            <Reveal delay={80}>
              <button
                type="button"
                onClick={() => navigate('/showcase')}
                className="group relative block h-[280px] w-full overflow-hidden rounded-[28px] border border-white/[0.08] text-left cursor-pointer"
              >
                <EditorialImage
                  src={LOOKBOOK_FRAMES[4].image}
                  alt={LOOKBOOK_FRAMES[4].title}
                  containerClassName="h-full w-full"
                  className="object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                <div className="absolute inset-x-5 bottom-5">
                  <p className="text-xs text-white/75">{LOOKBOOK_FRAMES[4].season}</p>
                  <p className="text-lg font-medium text-white">{LOOKBOOK_FRAMES[4].title}</p>
                </div>
              </button>
            </Reveal>
            <Reveal delay={140}>
              <button
                type="button"
                onClick={() => navigate('/showcase')}
                className="group relative block h-[280px] w-full overflow-hidden rounded-[28px] border border-white/[0.08] text-left cursor-pointer"
              >
                <EditorialImage
                  src={LOOKBOOK_FRAMES[5].image}
                  alt={LOOKBOOK_FRAMES[5].title}
                  containerClassName="h-full w-full"
                  className="object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                <div className="absolute inset-x-5 bottom-5">
                  <p className="text-xs text-white/75">{LOOKBOOK_FRAMES[5].season}</p>
                  <p className="text-lg font-medium text-white">{LOOKBOOK_FRAMES[5].title}</p>
                </div>
              </button>
            </Reveal>
          </div>

          {/* Right tall editorial frame */}
          <Reveal delay={180} className="md:col-span-3">
            <button
              type="button"
              onClick={() => navigate('/showcase')}
              className="group relative block h-[420px] sm:h-[580px] w-full overflow-hidden arch-frame border border-white/[0.08] text-left cursor-pointer"
            >
              <EditorialImage
                src={LOOKBOOK_FRAMES[1].image}
                alt={LOOKBOOK_FRAMES[1].title}
                containerClassName="h-full w-full"
                className="object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute inset-x-5 bottom-6">
                <p className="text-xs text-white/75">{LOOKBOOK_FRAMES[1].location}</p>
                <p className="mt-0.5 text-lg font-medium text-white">{LOOKBOOK_FRAMES[1].title}</p>
              </div>
            </button>
          </Reveal>
        </div>
      </section>

      {/* TESTIMONIALS SLIDER */}
      <section className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium text-[#D9541E]">Client Perspectives</p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-medium text-white">
                Worn worldwide
              </h2>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                }
                aria-label="Previous testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/14 bg-[#141417] text-white hover:bg-white hover:text-[#0B0B0C] transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
                aria-label="Next testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/14 bg-[#141417] text-white hover:bg-white hover:text-[#0B0B0C] transition-colors cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {[0, 1, 2].map((offset) => {
            const t = TESTIMONIALS[(testimonialIdx + offset) % TESTIMONIALS.length];
            return (
              <article
                key={`${t.id}-${offset}`}
                className="flex flex-col justify-between rounded-[28px] border border-white/[0.08] bg-[#121215] p-7 transition-colors hover:border-white/16"
              >
                <div>
                  <div className="flex items-center gap-1" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-[#D9541E] text-[#D9541E]"
                      />
                    ))}
                  </div>
                  <p className="mt-5 text-[15px] leading-relaxed text-[#E4E4E7]">
                    “{t.quote}”
                  </p>
                </div>

                <div className="mt-8 flex items-center gap-3.5 border-t border-white/[0.07] pt-5">
                  <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-white/12">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover ${t.avatarClass || 'object-top'}`}
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-white truncate">{t.name}</p>
                    <p className="text-xs text-[#9A9A9F] truncate">
                      {t.role} · {t.city}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* NEWSLETTER CTA */}
      <section className="mx-auto max-w-[1360px] px-5 pt-8 pb-24 sm:px-8">
        <Reveal>
          <div className="rounded-[36px] border border-white/[0.09] bg-[#121215] px-6 py-14 text-center sm:px-12 sm:py-20">
            <p className="text-xs font-medium text-[#D9541E]">Private Releases</p>
            <h2 className="mx-auto mt-3 max-w-2xl text-3xl sm:text-4xl font-medium text-white">
              First access to numbered capsules and studio archive drops
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-[#9A9A9F]">
              Zero noise. Only seasonal lookbooks, private invitations, and 15% off your inaugural order.
            </p>
            <form
              onSubmit={handleNewsletterSubmit}
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="home-newsletter" className="sr-only">
                Email address
              </label>
              <div className="relative flex-1">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6C6C72]" />
                <input
                  id="home-newsletter"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full rounded-full border border-white/14 bg-[#19191D] py-3.5 pl-11 pr-5 text-sm text-white placeholder:text-[#6C6C72] focus:border-white/40 transition-colors"
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#0B0B0C] hover:bg-[#D9541E] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          </div>
        </Reveal>
      </section>
    </div>
  );
};
