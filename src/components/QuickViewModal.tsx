import React, { useEffect, useState } from 'react';
import { ArrowRight, Star, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const QuickViewModal: React.FC = () => {
  const { quickViewProduct, setQuickViewProduct, addToCart, navigate } = useStore();
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedSize(quickViewProduct.sizes[Math.min(1, quickViewProduct.sizes.length - 1)] || 'OS');
      setSelectedColor(quickViewProduct.colors[0]?.name || '');
    }
  }, [quickViewProduct]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && quickViewProduct) setQuickViewProduct(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quickViewProduct, setQuickViewProduct]);

  if (!quickViewProduct) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${quickViewProduct.name}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-md"
        onClick={() => setQuickViewProduct(null)}
      />

      <div className="relative z-10 grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-3xl border border-white/[0.12] bg-[#121215] shadow-2xl sm:grid-cols-12">
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close quick view"
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full glass-surface text-white hover:bg-white hover:text-[#0B0B0C] transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left Image */}
        <div className="sm:col-span-5 bg-[#19191D] p-5 flex items-center justify-center">
          <div className="aspect-[3/4] w-full max-w-[260px] overflow-hidden arch-frame">
            <img
              src={quickViewProduct.image}
              alt={quickViewProduct.name}
              referrerPolicy="no-referrer"
              className={`h-full w-full object-cover ${quickViewProduct.imageClass || 'object-top'}`}
            />
          </div>
        </div>

        {/* Right Details */}
        <div className="sm:col-span-7 flex flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#9A9A9F]">
              <span>{quickViewProduct.brand}</span>
              <span aria-hidden="true">·</span>
              <span>{quickViewProduct.category}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-white tabular-nums">
                <Star className="h-3 w-3 fill-[#D9541E] text-[#D9541E]" />
                {quickViewProduct.rating}
              </span>
            </div>

            <h3 className="mt-2 text-2xl font-semibold text-white pr-8">
              {quickViewProduct.name}
            </h3>

            <div className="mt-2 flex items-center gap-2.5 tabular-nums">
              <span className="text-xl font-semibold text-white">${quickViewProduct.price}</span>
              {quickViewProduct.originalPrice && (
                <span className="text-sm text-[#6C6C72] line-through">
                  ${quickViewProduct.originalPrice}
                </span>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#9A9A9F]">
              {quickViewProduct.description}
            </p>

            {/* Color Swatches */}
            <div className="mt-5">
              <p className="text-xs text-[#9A9A9F]">
                Color: <span className="text-white font-medium">{selectedColor}</span>
              </p>
              <div className="mt-2 flex items-center gap-2.5">
                {quickViewProduct.colors.map((c) => {
                  const active = selectedColor === c.name;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColor(c.name)}
                      aria-label={`Select color ${c.name}`}
                      className={`flex h-8 w-8 items-center justify-center rounded-full border transition-transform cursor-pointer ${
                        active ? 'border-white scale-110' : 'border-white/20 hover:scale-105'
                      }`}
                    >
                      <span
                        className="h-5 w-5 rounded-full"
                        style={{ backgroundColor: c.hex }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sizes */}
            <div className="mt-5">
              <p className="text-xs text-[#9A9A9F]">Size</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {quickViewProduct.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[44px] rounded-full px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-white text-[#0B0B0C]'
                          : 'border border-white/14 bg-white/[0.03] text-white hover:border-white/35'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={() => {
                addToCart(quickViewProduct, {
                  size: selectedSize,
                  color: selectedColor,
                  openDrawer: true,
                });
                setQuickViewProduct(null);
              }}
              className="flex-1 rounded-full bg-white py-3.5 px-6 text-sm font-semibold text-[#0B0B0C] hover:bg-[#D9541E] hover:text-white transition-colors cursor-pointer"
            >
              Add to Bag
            </button>
            <button
              type="button"
              onClick={() => {
                const slug = quickViewProduct.slug;
                setQuickViewProduct(null);
                navigate(`/product/${slug}`);
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/18 px-5 py-3.5 text-sm font-medium text-white hover:bg-white/[0.06] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Full Details</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
