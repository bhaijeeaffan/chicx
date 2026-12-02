import React, { useState } from 'react';
import { ArrowUpRight, Plus, ShoppingBag } from 'lucide-react';
import { EditorialImage } from '../components/EditorialImage';
import { Reveal } from '../components/Reveal';
import { useStore } from '../context/StoreContext';
import { LOOKBOOK_FRAMES } from '../data/content';

export const ShowcasePage: React.FC = () => {
  const { products, navigate, addToCart } = useStore();
  const [activeFrameId, setActiveFrameId] = useState<string | null>(null);

  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-white/[0.08] pb-8">
            <div>
              <p className="text-xs font-medium text-[#D9541E]">Campaign Monograph</p>
              <h1 className="mt-2 text-4xl sm:text-6xl font-medium text-white">
                Editorial Showcase
              </h1>
              <p className="mt-3 max-w-xl text-sm sm:text-base text-[#9A9A9F]">
                Hover or tap any campaign plate to reveal and shop the exact pieces styled in the frame.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/shop')}
              className="rounded-full border border-white/18 px-5 py-2.5 text-sm font-medium text-white hover:bg-white hover:text-[#0B0B0C] transition-colors cursor-pointer self-start sm:self-auto"
            >
              Shop Full Archive
            </button>
          </div>
        </Reveal>

        {/* Full-Bleed Editorial Campaign Plates */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
          {LOOKBOOK_FRAMES.map((frame, idx) => {
            const linkedProducts = frame.productIds
              .map((id) => products.find((p) => p.id === id))
              .filter((p): p is NonNullable<typeof p> => Boolean(p));
            const isExpanded = activeFrameId === frame.id;

            return (
              <Reveal key={frame.id} delay={(idx % 2) * 90}>
                <section
                  onClick={() => setActiveFrameId(isExpanded ? null : frame.id)}
                  className="group relative aspect-[3/4] w-full overflow-hidden rounded-[32px] border border-white/[0.09] bg-[#141417] cursor-pointer"
                >
                  <EditorialImage
                    src={frame.image}
                    alt={frame.title}
                    priority={idx < 2}
                    containerClassName="h-full w-full"
                    className={`transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 ${
                      frame.imageClass || 'object-top'
                    }`}
                  />

                  {/* Contrast Scrim */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/15" />

                  {/* Top Plate Header */}
                  <div className="absolute inset-x-6 top-6 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-white/75">
                        {frame.season} · {frame.location}
                      </p>
                      <h2 className="mt-1 text-xl sm:text-2xl font-medium text-white">
                        {frame.title}
                      </h2>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full glass-badge px-3.5 py-1.5 text-xs font-medium text-white whitespace-nowrap">
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>{linkedProducts.length} pieces</span>
                    </span>
                  </div>

                  {/* Hover / Tap Reveal Outfit Drawer */}
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className={`absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6 rounded-3xl glass-surface p-4 sm:p-5 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isExpanded
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-100 sm:opacity-0 sm:translate-y-4 sm:group-hover:opacity-100 sm:group-hover:translate-y-0'
                    }`}
                  >
                    <p className="text-[11px] font-medium text-[#D9541E] mb-3">
                      Featured in this look
                    </p>
                    <ul className="space-y-2.5">
                      {linkedProducts.map((item) => (
                        <li
                          key={item.id}
                          className="flex items-center justify-between gap-3 rounded-2xl bg-black/45 px-3 py-2.5 border border-white/[0.08]"
                        >
                          <button
                            type="button"
                            onClick={() => navigate(`/product/${item.slug}`)}
                            className="flex items-center gap-3 min-w-0 text-left flex-1 group/item cursor-pointer"
                          >
                            <img
                              src={item.image}
                              alt={item.name}
                              referrerPolicy="no-referrer"
                              className={`h-11 w-9 shrink-0 rounded-t-full rounded-b-md object-cover ${
                                item.imageClass || 'object-top'
                              }`}
                            />
                            <div className="min-w-0">
                              <p className="truncate text-xs sm:text-sm font-medium text-white group-hover/item:text-[#D9541E] transition-colors">
                                {item.name}
                              </p>
                              <p className="text-xs tabular-nums text-[#A8A8AE]">
                                ${item.price}
                              </p>
                            </div>
                          </button>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => addToCart(item)}
                              aria-label={`Quick add ${item.name}`}
                              className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0B0B0C] hover:bg-[#D9541E] hover:text-white transition-colors cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => navigate(`/product/${item.slug}`)}
                              aria-label={`View ${item.name}`}
                              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/18 text-white hover:bg-white/15 transition-colors cursor-pointer"
                            >
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
};
