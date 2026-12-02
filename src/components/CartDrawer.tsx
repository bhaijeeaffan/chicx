import React, { useEffect } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const FREE_SHIPPING_THRESHOLD = 350;

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartCount,
    subtotal,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    navigate,
  } = useStore();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isCartOpen) setIsCartOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCartOpen, setIsCartOpen]);

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div
      aria-hidden={!isCartOpen}
      className={`fixed inset-0 z-50 transition-all duration-300 ${
        isCartOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        className={`absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col bg-[#0F0F12] border-l border-white/[0.1] shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-5">
          <div className="flex items-center gap-2.5">
            <h2 className="text-lg font-semibold text-white">Your Bag</h2>
            <span className="text-sm tabular-nums text-[#9A9A9F]">({cartCount})</span>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close shopping bag"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-[#9A9A9F] hover:text-white hover:border-white/30 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        {cart.length > 0 && (
          <div className="border-b border-white/[0.08] bg-[#141418] px-6 py-3.5">
            <p className="text-xs text-[#C6C6CC]">
              {remainingForFreeShipping === 0 ? (
                <span>Complimentary express shipping unlocked.</span>
              ) : (
                <span>
                  Add <strong className="font-semibold text-white tabular-nums">${remainingForFreeShipping}</strong> more for complimentary express shipping.
                </span>
              )}
            </p>
            <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-[#D9541E] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Item List */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-[#9A9A9F]">
                <ShoppingBag className="h-7 w-7" strokeWidth={1.5} />
              </div>
              <p className="mt-5 text-base font-medium text-white">Your bag is empty</p>
              <p className="mt-1.5 max-w-[260px] text-sm text-[#9A9A9F]">
                Explore the spring collection to add tailored outerwear and essentials.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  navigate('/shop');
                }}
                className="mt-6 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0B0B0C] hover:bg-[#D9541E] hover:text-white transition-colors cursor-pointer"
              >
                Explore Shop
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-white/[0.08]">
              {cart.map((item) => (
                <li
                  key={`${item.product.id}-${item.size}-${item.color}`}
                  className="flex gap-4 py-4 first:pt-0"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate(`/product/${item.product.slug}`);
                    }}
                    className="h-24 w-20 shrink-0 overflow-hidden rounded-t-full rounded-b-lg bg-[#1A1A1E] cursor-pointer"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover ${item.product.imageClass || 'object-top'}`}
                    />
                  </button>
                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => {
                            setIsCartOpen(false);
                            navigate(`/product/${item.product.slug}`);
                          }}
                          className="block truncate text-left text-sm font-medium text-white hover:text-[#D9541E] transition-colors cursor-pointer"
                        >
                          {item.product.name}
                        </button>
                        <p className="mt-0.5 text-xs text-[#9A9A9F]">
                          Size {item.size} · {item.color}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.product.id, item.size, item.color)}
                        aria-label={`Remove ${item.product.name}`}
                        className="text-[#6C6C72] hover:text-white transition-colors p-1 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-white/[0.12] bg-[#17171B]">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.size, item.color, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="flex h-8 w-8 items-center justify-center text-[#9A9A9F] hover:text-white cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-medium tabular-nums text-white">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.size, item.color, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="flex h-8 w-8 items-center justify-center text-[#9A9A9F] hover:text-white cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold tabular-nums text-white">
                        ${item.product.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Summary & CTAs */}
        {cart.length > 0 && (
          <div className="border-t border-white/[0.08] bg-[#121215] px-6 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#9A9A9F]">Subtotal</span>
              <span className="text-lg font-semibold tabular-nums text-white">${subtotal}</span>
            </div>
            <p className="mt-1 text-xs text-[#6C6C72]">
              Taxes and duties calculated at checkout.
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  navigate('/checkout');
                }}
                className="group flex w-full items-center justify-between rounded-full bg-white py-3.5 pl-6 pr-2.5 text-sm font-semibold text-[#0B0B0C] hover:bg-[#F2F2F4] transition-colors cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0B0B0C] text-white transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  navigate('/cart');
                }}
                className="w-full rounded-full border border-white/16 py-3 text-sm font-medium text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
              >
                View Full Bag
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
