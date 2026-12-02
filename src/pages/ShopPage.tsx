import React, { useEffect, useMemo, useState } from 'react';
import { ChevronDown, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { useStore } from '../context/StoreContext';
import { Category } from '../types';

const CATEGORIES: Array<'All' | Category> = ['All', 'Women', 'Men', 'Accessories', 'Footwear'];
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'OS', '39', '40', '41', '42', '43', '44'];
const BRANDS = ['CHICX Atelier', 'Vaelor', 'Kuro Studio', 'Noir Form', 'Solstice Lab'];
const COLOR_FILTERS = [
  { name: 'Black', hex: '#161618', match: ['black', 'noir', 'onyx', 'pitch', 'jet'] },
  { name: 'Charcoal', hex: '#3E4044', match: ['charcoal', 'graphite', 'slate', 'ash', 'pewter'] },
  { name: 'Burnt Orange', hex: '#D9541E', match: ['orange', 'sienna', 'terracotta', 'rust', 'umber'] },
  { name: 'Stone / Sand', hex: '#C8B8A2', match: ['oatmeal', 'sand', 'stone', 'taupe', 'bone', 'clay', 'oat'] },
  { name: 'Silver / Gold', hex: '#C8CACC', match: ['silver', 'gold', 'tortoise', 'espresso'] },
];

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest';

const PAGE_SIZE = 8;

export const ShopPage: React.FC = () => {
  const { products, route } = useStore();

  const initialCat = (route.query.get('category') as Category | null) || 'All';

  const [selectedCategory, setSelectedCategory] = useState<'All' | Category>(
    CATEGORIES.includes(initialCat as 'All' | Category) ? (initialCat as 'All' | Category) : 'All'
  );
  const [selectedSize, setSelectedSize] = useState<string>('All');
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [selectedColor, setSelectedColor] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(600);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [filtersOpen, setFiltersOpen] = useState<boolean>(false);

  // Sync if URL ?category changes
  useEffect(() => {
    const paramCat = route.query.get('category');
    if (paramCat && CATEGORIES.includes(paramCat as 'All' | Category)) {
      setSelectedCategory(paramCat as 'All' | Category);
      setCurrentPage(1);
    }
  }, [route.query]);

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
        if (selectedBrand !== 'All' && p.brand !== selectedBrand) return false;
        if (selectedSize !== 'All' && !p.sizes.includes(selectedSize)) return false;
        if (p.price > maxPrice) return false;

        if (selectedColor !== 'All') {
          const colorGroup = COLOR_FILTERS.find((c) => c.name === selectedColor);
          if (colorGroup) {
            const hasMatch = p.colors.some((pc) =>
              colorGroup.match.some((kw) => pc.name.toLowerCase().includes(kw))
            );
            if (!hasMatch) return false;
          }
        }

        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const haystack = `${p.name} ${p.brand} ${p.category} ${p.description}`.toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        switch (sortBy) {
          case 'price-asc':
            return a.price - b.price;
          case 'price-desc':
            return b.price - a.price;
          case 'rating':
            return b.rating - a.rating;
          case 'newest':
            return Number(Boolean(b.isNew)) - Number(Boolean(a.isNew));
          default:
            return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
        }
      });
  }, [products, selectedCategory, selectedBrand, selectedSize, selectedColor, maxPrice, searchQuery, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    selectedSize !== 'All' ||
    selectedBrand !== 'All' ||
    selectedColor !== 'All' ||
    maxPrice < 600 ||
    searchQuery.trim() !== '';

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedSize('All');
    setSelectedBrand('All');
    setSelectedColor('All');
    setMaxPrice(600);
    setSearchQuery('');
    setCurrentPage(1);
  };

  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        {/* Header */}
        <Reveal>
          <div className="flex flex-col gap-6 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-medium text-[#D9541E]">Complete Catalog</p>
              <h1 className="mt-2 text-4xl sm:text-5xl font-medium text-white">
                {selectedCategory === 'All' ? 'Shop All Pieces' : selectedCategory}
              </h1>
              <p className="mt-2 text-sm text-[#9A9A9F] tabular-nums">
                Showing {filteredProducts.length} of {products.length} tailored pieces
              </p>
            </div>

            {/* Search + Sort + Filter Toggle */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[200px] sm:w-64 sm:flex-none">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6C6C72]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search coats, boots, wool..."
                  aria-label="Search products"
                  className="w-full rounded-full border border-white/[0.12] bg-[#141417] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-[#6C6C72] focus:border-white/35 transition-colors"
                />
              </div>

              <div className="relative">
                <label htmlFor="shop-sort" className="sr-only">
                  Sort products
                </label>
                <select
                  id="shop-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="appearance-none rounded-full border border-white/[0.12] bg-[#141417] py-2.5 pl-4 pr-10 text-sm text-white hover:border-white/30 transition-colors cursor-pointer"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="newest">Sort: New Arrivals</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9A9A9F]" />
              </div>

              <button
                type="button"
                onClick={() => setFiltersOpen((prev) => !prev)}
                aria-expanded={filtersOpen}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                  filtersOpen
                    ? 'border-white bg-white text-[#0B0B0C]'
                    : 'border-white/[0.14] bg-[#141417] text-white hover:border-white/35'
                }`}
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span>Filters</span>
              </button>
            </div>
          </div>
        </Reveal>

        {/* Top Category Pill Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setCurrentPage(1);
                  }}
                  className={`rounded-full px-5 py-2 text-xs font-medium transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-white text-[#0B0B0C]'
                      : 'border border-white/[0.12] bg-[#141417] text-[#B4B4BA] hover:text-white hover:border-white/30'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D9541E] hover:text-[#F0713E] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset filters</span>
            </button>
          )}
        </div>

        {/* Collapsible Advanced Filter Panel */}
        {filtersOpen && (
          <div className="mt-6 rounded-3xl border border-white/[0.1] bg-[#121215] p-6 sm:p-7">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-sm font-semibold text-white">Refine Catalog</h2>
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                aria-label="Close filters"
                className="text-[#9A9A9F] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-4">
              {/* Size Filter */}
              <div>
                <p className="text-xs font-medium text-[#9A9A9F] mb-3">Size</p>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedSize('All');
                      setCurrentPage(1);
                    }}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                      selectedSize === 'All'
                        ? 'bg-white text-[#0B0B0C]'
                        : 'border border-white/12 text-[#B4B4BA] hover:text-white'
                    }`}
                  >
                    Any
                  </button>
                  {SIZES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        setSelectedSize(selectedSize === s ? 'All' : s);
                        setCurrentPage(1);
                      }}
                      className={`rounded-full px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                        selectedSize === s
                          ? 'bg-white text-[#0B0B0C]'
                          : 'border border-white/12 text-[#B4B4BA] hover:text-white'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Swatches */}
              <div>
                <p className="text-xs font-medium text-[#9A9A9F] mb-3">
                  Color Tone: <span className="text-white">{selectedColor}</span>
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedColor('All');
                      setCurrentPage(1);
                    }}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                      selectedColor === 'All'
                        ? 'bg-white text-[#0B0B0C]'
                        : 'border border-white/12 text-[#B4B4BA] hover:text-white'
                    }`}
                  >
                    All
                  </button>
                  {COLOR_FILTERS.map((color) => {
                    const active = selectedColor === color.name;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        title={color.name}
                        aria-label={`Filter by ${color.name}`}
                        onClick={() => {
                          setSelectedColor(active ? 'All' : color.name);
                          setCurrentPage(1);
                        }}
                        className={`flex h-8 w-8 items-center justify-center rounded-full border transition-transform cursor-pointer ${
                          active ? 'border-[#D9541E] scale-110' : 'border-white/20 hover:scale-105'
                        }`}
                      >
                        <span
                          className="h-5 w-5 rounded-full"
                          style={{ backgroundColor: color.hex }}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Brand Filter */}
              <div>
                <p className="text-xs font-medium text-[#9A9A9F] mb-3">House / Label</p>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedBrand('All');
                      setCurrentPage(1);
                    }}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                      selectedBrand === 'All'
                        ? 'bg-white text-[#0B0B0C]'
                        : 'border border-white/12 text-[#B4B4BA] hover:text-white'
                    }`}
                  >
                    All
                  </button>
                  {BRANDS.map((brand) => (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => {
                        setSelectedBrand(selectedBrand === brand ? 'All' : brand);
                        setCurrentPage(1);
                      }}
                      className={`rounded-full px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                        selectedBrand === brand
                          ? 'bg-white text-[#0B0B0C]'
                          : 'border border-white/12 text-[#B4B4BA] hover:text-white'
                      }`}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>

              {/* Max Price Range */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label htmlFor="price-range" className="text-xs font-medium text-[#9A9A9F]">
                    Max Price
                  </label>
                  <span className="text-sm font-semibold tabular-nums text-white">
                    ${maxPrice}
                  </span>
                </div>
                <input
                  id="price-range"
                  type="range"
                  min={150}
                  max={600}
                  step={10}
                  value={maxPrice}
                  onChange={(e) => {
                    setMaxPrice(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  className="chicx-range w-full"
                />
                <div className="mt-2 flex justify-between text-[11px] tabular-nums text-[#6C6C72]">
                  <span>$150</span>
                  <span>$600</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Product Grid */}
        {paginatedProducts.length === 0 ? (
          <div className="mt-16 rounded-3xl border border-white/[0.08] bg-[#121215] px-6 py-20 text-center">
            <p className="text-xl font-medium text-white">No pieces match your selection</p>
            <p className="mt-2 text-sm text-[#9A9A9F]">
              Try widening your price ceiling or clearing a size filter.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0B0B0C] hover:bg-[#D9541E] hover:text-white transition-colors cursor-pointer"
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {paginatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label="Catalog pagination"
            className="mt-14 flex items-center justify-center gap-2"
          >
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => {
                setCurrentPage((p) => Math.max(1, p - 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="rounded-full border border-white/14 px-4 py-2 text-xs font-medium text-white hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              Previous
            </button>
            {Array.from({ length: totalPages }).map((_, idx) => {
              const page = idx + 1;
              return (
                <button
                  key={page}
                  type="button"
                  onClick={() => {
                    setCurrentPage(page);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  aria-current={safePage === page ? 'page' : undefined}
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                    safePage === page
                      ? 'bg-white text-[#0B0B0C]'
                      : 'border border-white/12 text-[#B4B4BA] hover:text-white hover:border-white/30'
                  }`}
                >
                  {page}
                </button>
              );
            })}
            <button
              type="button"
              disabled={safePage === totalPages}
              onClick={() => {
                setCurrentPage((p) => Math.min(totalPages, p + 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="rounded-full border border-white/14 px-4 py-2 text-xs font-medium text-white hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              Next
            </button>
          </nav>
        )}
      </div>
    </div>
  );
};
