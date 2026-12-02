import React from 'react';
import { Eye, Heart, Plus } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';
import { EditorialImage } from './EditorialImage';

interface ProductCardProps {
  product: Product;
  showQuickView?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, showQuickView = true }) => {
  const { navigate, addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const saved = isWishlisted(product.id);
  const discountPct =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  return (
    <article className="group flex flex-col">
      {/* Arch-shaped Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden arch-frame bg-[#161619] border border-white/[0.06] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
        <button
          type="button"
          onClick={() => navigate(`/product/${product.slug}`)}
          aria-label={`View ${product.name}`}
          className="block h-full w-full text-left cursor-pointer"
        >
          {/* Primary Image */}
          <EditorialImage
            src={product.image}
            alt={product.name}
            containerClassName="h-full w-full"
            className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:opacity-0 ${
              product.imageClass || 'object-top'
            }`}
          />

          {/* Secondary Hover Image */}
          <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100">
            <img
              src={product.hoverImage}
              alt=""
              aria-hidden="true"
              loading="lazy"
              referrerPolicy="no-referrer"
              className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 ${
                product.hoverImageClass || 'object-center'
              }`}
            />
          </div>

          {/* Subtle Bottom Scrim for Button Contrast */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </button>

        {/* Subtle Sale Percentage Label (only on discounted items) */}
        {discountPct > 0 && (
          <span className="pointer-events-none absolute left-4 top-6 rounded-full bg-[#D9541E] px-2.5 py-1 text-[11px] font-semibold tabular-nums text-white shadow-md">
            -{discountPct}%
          </span>
        )}

        {/* Wishlist Heart Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          className={`absolute right-3.5 top-5 flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md transition-all duration-200 cursor-pointer ${
            saved
              ? 'bg-[#D9541E] text-white border border-[#D9541E]'
              : 'bg-black/45 text-white/90 border border-white/18 hover:bg-white hover:text-[#0B0B0C]'
          }`}
        >
          <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} strokeWidth={1.8} />
        </button>

        {/* Hover Quick View Pill */}
        {showQuickView && (
          <div className="absolute inset-x-3 bottom-3.5 flex items-center justify-center opacity-0 translate-y-2 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-hover:translate-y-0">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setQuickViewProduct(product);
              }}
              className="inline-flex items-center gap-1.5 rounded-full glass-badge px-4 py-2 text-xs font-medium text-white hover:bg-white hover:text-[#0B0B0C] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Quick view</span>
            </button>
          </div>
        )}
      </div>

      {/* Product Info Footer */}
      <div className="mt-3.5 flex items-start justify-between gap-2 px-1">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-[11px] text-[#9A9A9F]">
            <span>{product.brand}</span>
            <span aria-hidden="true">·</span>
            <span>{product.category}</span>
          </div>
          <button
            type="button"
            onClick={() => navigate(`/product/${product.slug}`)}
            className="mt-0.5 block w-full truncate text-left text-[15px] font-medium text-white hover:text-[#D9541E] transition-colors cursor-pointer"
          >
            {product.name}
          </button>
          <div className="mt-1 flex items-center gap-2 text-sm tabular-nums">
            <span className="font-semibold text-white">${product.price}</span>
            {product.originalPrice && (
              <span className="text-xs text-[#6C6C72] line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
        </div>

        {/* Quick Add Circular Button */}
        <button
          type="button"
          onClick={() => addToCart(product)}
          aria-label={`Quick add ${product.name} to bag`}
          className="mt-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/[0.14] bg-[#161619] text-white hover:bg-white hover:text-[#0B0B0C] hover:border-white active:scale-95 transition-all duration-200 cursor-pointer"
        >
          <Plus className="h-4 w-4" strokeWidth={2} />
        </button>
      </div>
    </article>
  );
};
