import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  Star,
  Truck,
  ZoomIn,
} from 'lucide-react';
import { EditorialImage } from '../components/EditorialImage';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { useStore } from '../context/StoreContext';

interface ProductDetailPageProps {
  slug: string;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ slug }) => {
  const { products, navigate, addToCart, toggleWishlist, isWishlisted } = useStore();

  const product = useMemo(
    () => products.find((p) => p.slug === slug) || null,
    [products, slug]
  );

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<'details' | 'shipping' | 'returns' | null>('details');
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });

  const relatedScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (product) {
      setActiveImgIdx(0);
      setSelectedSize(product.sizes[Math.min(1, product.sizes.length - 1)] || 'OS');
      setSelectedColor(product.colors[0]?.name || '');
      setQuantity(1);
      setIsZoomed(false);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="pt-36 pb-28 text-center px-5">
        <h1 className="text-3xl font-medium text-white">Piece not found</h1>
        <p className="mt-2 text-sm text-[#9A9A9F]">
          This garment may have left the seasonal archive.
        </p>
        <button
          type="button"
          onClick={() => navigate('/shop')}
          className="mt-6 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0B0B0C] cursor-pointer"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  const saved = isWishlisted(product.id);
  const activeGalleryItem = product.gallery[activeImgIdx] || product.gallery[0];

  const relatedProducts = products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, 6);

  const handleImageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  const scrollRelated = (dir: 'left' | 'right') => {
    const el = relatedScrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === 'right' ? 340 : -340, behavior: 'smooth' });
  };

  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-[#9A9A9F]">
          <button type="button" onClick={() => navigate('/')} className="hover:text-white cursor-pointer">
            Home
          </button>
          <span aria-hidden="true">/</span>
          <button type="button" onClick={() => navigate('/shop')} className="hover:text-white cursor-pointer">
            Shop
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => navigate(`/shop?category=${encodeURIComponent(product.category)}`)}
            className="hover:text-white cursor-pointer"
          >
            {product.category}
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-white truncate">{product.name}</span>
        </nav>

        {/* Main 2-Column Split: Gallery Left + Contiguous Purchase Module Right */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Sticky Gallery */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div
              onClick={() => setIsZoomed((z) => !z)}
              onMouseMove={handleImageMove}
              onMouseLeave={() => setIsZoomed(false)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setIsZoomed((z) => !z);
                }
              }}
              aria-label={isZoomed ? 'Reset image zoom' : 'Zoom in on garment photo'}
              className={`relative aspect-[3/4] w-full overflow-hidden arch-frame border border-white/[0.09] bg-[#161619] ${
                isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
              }`}
            >
              <img
                src={activeGalleryItem.src}
                alt={activeGalleryItem.alt}
                referrerPolicy="no-referrer"
                style={
                  isZoomed
                    ? {
                        transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                        transform: 'scale(1.85)',
                      }
                    : undefined
                }
                className={`h-full w-full object-cover transition-transform duration-300 ease-out ${
                  activeGalleryItem.className || 'object-top'
                }`}
              />
              <span className="pointer-events-none absolute right-5 bottom-5 inline-flex items-center gap-1.5 rounded-full glass-surface px-3.5 py-2 text-xs text-white">
                <ZoomIn className="h-3.5 w-3.5" />
                <span>{isZoomed ? 'Click to reset' : 'Click to zoom'}</span>
              </span>
            </div>

            {/* Thumbnails */}
            <div className="mt-4 flex items-center gap-3">
              {product.gallery.map((item, idx) => (
                <button
                  key={`${item.alt}-${idx}`}
                  type="button"
                  onClick={() => {
                    setActiveImgIdx(idx);
                    setIsZoomed(false);
                  }}
                  aria-label={`View gallery photo ${idx + 1}`}
                  aria-current={activeImgIdx === idx}
                  className={`h-24 w-20 overflow-hidden rounded-t-full rounded-b-xl border transition-all cursor-pointer ${
                    activeImgIdx === idx
                      ? 'border-white opacity-100'
                      : 'border-white/10 opacity-55 hover:opacity-85'
                  }`}
                >
                  <EditorialImage
                    src={item.src}
                    alt={item.alt}
                    containerClassName="h-full w-full"
                    className={item.className || 'object-top'}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Contiguous Purchase Module */}
          <div className="lg:col-span-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-[#9A9A9F]">
                <span className="text-white font-medium">{product.brand}</span>
                <span aria-hidden="true">·</span>
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span>{product.inStock ? 'In Stock' : 'Waitlist'}</span>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs tabular-nums text-white">
                <Star className="h-3.5 w-3.5 fill-[#D9541E] text-[#D9541E]" />
                <span className="font-medium">{product.rating}</span>
                <span className="text-[#9A9A9F]">({product.reviewCount} reviews)</span>
              </div>
            </div>

            <h1 className="mt-3 text-3xl sm:text-4xl font-medium text-white">
              {product.name}
            </h1>

            <div className="mt-4 flex items-baseline gap-3 tabular-nums">
              <span className="text-2xl sm:text-3xl font-semibold text-white">
                ${product.price}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-base text-[#6C6C72] line-through">
                    ${product.originalPrice}
                  </span>
                  <span className="text-xs font-semibold text-[#D9541E]">
                    Save ${product.originalPrice - product.price}
                  </span>
                </>
              )}
            </div>

            <p className="mt-5 text-[15px] leading-relaxed text-[#A8A8AE]">
              {product.description}
            </p>

            {/* Color Swatches */}
            <div className="mt-7 border-t border-white/[0.08] pt-6">
              <p className="text-xs text-[#9A9A9F]">
                Color: <span className="font-medium text-white">{selectedColor}</span>
              </p>
              <div className="mt-3 flex items-center gap-3">
                {product.colors.map((color) => {
                  const active = selectedColor === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color.name)}
                      aria-label={`Select color ${color.name}`}
                      aria-pressed={active}
                      className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all cursor-pointer ${
                        active
                          ? 'border-white scale-110'
                          : 'border-white/18 hover:border-white/45'
                      }`}
                    >
                      <span
                        className="h-7 w-7 rounded-full"
                        style={{ backgroundColor: color.hex }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selector Pills */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <p className="text-xs text-[#9A9A9F]">
                  Size: <span className="font-medium text-white">{selectedSize}</span>
                </p>
                <span className="text-xs text-[#6C6C72]">Relaxed architectural fit</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={active}
                      className={`min-w-[52px] rounded-full px-4 py-2.5 text-xs font-medium transition-all cursor-pointer ${
                        active
                          ? 'bg-white text-[#0B0B0C]'
                          : 'border border-white/[0.14] bg-[#141417] text-white hover:border-white/40'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Primary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center rounded-full border border-white/[0.14] bg-[#141417] px-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-12 w-10 items-center justify-center text-[#9A9A9F] hover:text-white cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-medium tabular-nums text-white">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="flex h-12 w-10 items-center justify-center text-[#9A9A9F] hover:text-white cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  addToCart(product, {
                    size: selectedSize,
                    color: selectedColor,
                    quantity,
                    openDrawer: true,
                  })
                }
                className="flex-1 min-w-[180px] rounded-full bg-white py-3.5 px-7 text-sm font-semibold text-[#0B0B0C] hover:bg-[#D9541E] hover:text-white active:scale-[0.98] transition-all cursor-pointer"
              >
                Add to Cart · ${product.price * quantity}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
                aria-pressed={saved}
                className={`flex h-12 w-12 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                  saved
                    ? 'border-[#D9541E] bg-[#D9541E] text-white'
                    : 'border-white/[0.16] bg-[#141417] text-white hover:border-white/40'
                }`}
              >
                <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Buy Now Outlined Pill */}
            <button
              type="button"
              onClick={() => {
                addToCart(product, {
                  size: selectedSize,
                  color: selectedColor,
                  quantity,
                  openDrawer: false,
                });
                navigate('/checkout');
              }}
              className="mt-3 w-full rounded-full border border-white/20 py-3.5 text-sm font-medium text-white hover:bg-white/[0.06] hover:border-white/45 transition-colors cursor-pointer"
            >
              Buy Now
            </button>

            {/* Quick Assurance Row */}
            <div className="mt-7 grid grid-cols-2 gap-3 rounded-2xl border border-white/[0.08] bg-[#121215] p-4 text-xs text-[#A8A8AE]">
              <div className="flex items-center gap-2.5">
                <Truck className="h-4 w-4 text-[#D9541E] shrink-0" />
                <span>Complimentary express over $350</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 text-[#D9541E] shrink-0" />
                <span>30-day complimentary returns</span>
              </div>
            </div>

            {/* Accordions: Details, Shipping, Returns */}
            <div className="mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {[
                {
                  id: 'details' as const,
                  title: 'Details & Composition',
                  content: (
                    <ul className="space-y-2 text-sm text-[#A8A8AE] list-disc pl-5">
                      {product.details.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  ),
                },
                {
                  id: 'shipping' as const,
                  title: 'Shipping & Delivery',
                  content: (
                    <p className="text-sm leading-relaxed text-[#A8A8AE]">
                      Orders placed before 2:00 PM EST dispatch the same business day from our New York or Milan hub via DHL Express. Complimentary worldwide express shipping applies automatically on orders over $350; standard flat-rate shipping is $18.
                    </p>
                  ),
                },
                {
                  id: 'returns' as const,
                  title: 'Returns & Exchanges',
                  content: (
                    <p className="text-sm leading-relaxed text-[#A8A8AE]">
                      Unworn garments with original atelier tags attached may be returned or exchanged within 30 days of delivery using the prepaid return label enclosed in every parcel.
                    </p>
                  ),
                },
              ].map((section) => {
                const isOpen = openAccordion === section.id;
                return (
                  <div key={section.id}>
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? null : section.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between py-4 text-left text-sm font-medium text-white hover:text-[#D9541E] transition-colors cursor-pointer"
                    >
                      <span>{section.title}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#9A9A9F] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && <div className="pb-5">{section.content}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* You May Also Like Carousel */}
        <section className="mt-24 border-t border-white/[0.08] pt-16">
          <Reveal>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#D9541E]">Complete the Look</p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-medium text-white">
                  You may also like
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollRelated('left')}
                  aria-label="Scroll related products left"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/14 bg-[#141417] text-white hover:bg-white hover:text-[#0B0B0C] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollRelated('right')}
                  aria-label="Scroll related products right"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/14 bg-[#141417] text-white hover:bg-white hover:text-[#0B0B0C] transition-colors cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </Reveal>

          <div
            ref={relatedScrollRef}
            className="no-scrollbar mt-8 flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory"
          >
            {relatedProducts.map((item) => (
              <div key={item.id} className="w-[230px] sm:w-[270px] shrink-0 snap-start">
                <ProductCard product={item} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
