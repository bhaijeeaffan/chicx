import React from 'react';
import { ArrowRight } from 'lucide-react';
import { EditorialImage } from '../components/EditorialImage';
import { Reveal } from '../components/Reveal';
import { useStore } from '../context/StoreContext';

export const AboutPage: React.FC = () => {
  const { navigate } = useStore();

  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-medium text-[#D9541E]">Our House</p>
              <h1 className="mt-3 text-4xl sm:text-6xl font-medium leading-[1.06] text-white">
                Sculpted restraint for the modern uniform
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#9A9A9F]">
                Founded between Milan and New York, CHICX builds contemporary wardrobes defined by architectural tailoring, heavyweight natural fibers, and a disciplined nocturnal palette warmed by mineral terracotta.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#9A9A9F]">
                Every silhouette is drafted in small studio runs with partner mills in Biella, vegetable tanneries in Tuscany, and third-generation footwear workshops outside Porto.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/shop')}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#0B0B0C] hover:bg-[#D9541E] hover:text-white transition-colors cursor-pointer"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="rounded-full border border-white/18 px-6 py-3.5 text-sm font-medium text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
                >
                  Visit Flagships
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-5">
              <div className="aspect-[3/4] overflow-hidden arch-frame border border-white/10">
                <EditorialImage
                  src="/src/assets/images/chicx_men_tailoring_1796156300748.jpg"
                  alt="CHICX Menswear Tailoring Studio"
                  priority
                  containerClassName="h-full w-full"
                  className="object-top"
                />
              </div>
              <div className="mt-10 aspect-[3/4] overflow-hidden arch-frame border border-white/10">
                <EditorialImage
                  src="/src/assets/images/chicx_women_terracotta_1796156302960.jpg"
                  alt="CHICX Terracotta Blazer Atelier"
                  priority
                  containerClassName="h-full w-full"
                  className="object-top"
                />
              </div>
            </div>
          </div>
        </Reveal>

        {/* Craftsmanship Metrics Strip */}
        <Reveal delay={100}>
          <div className="mt-20 grid grid-cols-2 gap-5 rounded-[32px] border border-white/[0.08] bg-[#121215] p-7 sm:p-10 lg:grid-cols-4">
            {[
              { value: '100%', label: 'RWS-certified virgin wool & organic cotton' },
              { value: '48 Steps', label: 'Hand-finished footwear construction in Porto' },
              { value: '3 Cities', label: 'Showrooms in New York, Paris & Tokyo' },
              { value: '250 Max', label: 'Numbered units per seasonal archive drop' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl sm:text-3xl font-semibold tabular-nums text-white">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#9A9A9F]">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Pillars */}
        <div className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              title: '01. Architectural Proportion',
              body: 'Dropped shoulder geometry, clean internal canvas, and fluid drape ensure every coat moves effortlessly across seasons.',
            },
            {
              title: '02. Traceable Provenance',
              body: 'We publish the exact mill weight and workshop origin on every garment, prioritizing repairable construction over rapid turnover.',
            },
            {
              title: '03. Quiet Palette',
              body: 'Anchored in charcoal, obsidian, warm stone, and oxidized terracotta so pieces purchased years apart layer harmoniously.',
            },
          ].map((pillar, idx) => (
            <Reveal key={pillar.title} delay={idx * 70}>
              <div className="h-full rounded-[28px] border border-white/[0.08] bg-[#121215] p-7">
                <h2 className="text-lg font-medium text-white">{pillar.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-[#9A9A9F]">{pillar.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
};
