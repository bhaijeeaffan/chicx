import React, { useMemo, useState } from 'react';
import { CountdownTimer } from '../components/CountdownTimer';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { useStore } from '../context/StoreContext';
import { Category } from '../types';

const SALE_CATEGORIES: Array<'All' | Category> = ['All', 'Women', 'Men', 'Accessories', 'Footwear'];

export const SalePage: React.FC = () => {
  const { products } = useStore();
  const [category, setCategory] = useState<'All' | Category>('All');

  const saleProducts = useMemo(() => {
    return products.filter((p) => {
      if (!p.originalPrice || p.originalPrice <= p.price) return false;
      if (category !== 'All' && p.category !== category) return false;
      return true;
    });
  }, [products, category]);

  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        {/* Sale Hero Banner */}
        <Reveal>
          <div className="relative overflow-hidden rounded-[36px] border border-white/[0.1] bg-gradient-to-br from-[#211510] via-[#121215] to-[#0E0E11] px-7 py-12 sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-20 -bottom-24 h-72 w-72 rounded-full bg-[#D9541E]/25 blur-[100px]"
            />
            <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center rounded-full bg-[#D9541E] px-3.5 py-1 text-xs font-semibold text-white">
                  End-of-Season Archive
                </span>
                <h1 className="mt-4 text-4xl sm:text-6xl font-medium leading-[1.06] text-white">
                  Up to 40% off seasonal tailoring & footwear
                </h1>
                <p className="mt-4 text-sm sm:text-base text-[#A8A8AE]">
                  Final archive quantities before next season arrives. Complimentary exchanges on all orders above $350.
                </p>
              </div>
              <div className="shrink-0">
                <p className="mb-3 text-xs text-[#9A9A9F]">Archive closes in</p>
                <CountdownTimer />
              </div>
            </div>
          </div>
        </Reveal>

        {/* Category Filter Strip */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
          <div className="flex flex-wrap items-center gap-2">
            {SALE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-white text-[#0B0B0C]'
                    : 'border border-white/12 bg-[#141417] text-[#B4B4BA] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <p className="text-xs tabular-nums text-[#9A9A9F]">
            {saleProducts.length} archive {saleProducts.length === 1 ? 'piece' : 'pieces'} available
          </p>
        </div>

        {/* Discounted Product Grid */}
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {saleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};
