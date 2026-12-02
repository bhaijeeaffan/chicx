import React, { useState } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const CartPage: React.FC = () => {
  const { cart, subtotal, updateQuantity, removeFromCart, navigate, showToast } = useStore();
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  const shipping = subtotal === 0 || subtotal >= 350 ? 0 : 18;
  const discount = promoApplied ? Math.round(subtotal * 0.15) : 0;
  const total = Math.max(0, subtotal - discount + shipping);

  const handlePromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoInput.trim().toUpperCase() === 'CHICX15') {
      setPromoApplied(true);
      showToast('Code CHICX15 applied', '15% editorial savings unlocked.', 'accent');
    } else {
      showToast('Invalid promo code', 'Try CHICX15 for 15% off.', 'error');
    }
  };

  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="border-b border-white/[0.08] pb-6">
          <p className="text-xs font-medium text-[#D9541E]">Your Selection</p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-medium text-white">Shopping Bag</h1>
        </div>

        {cart.length === 0 ? (
          <div className="mt-14 rounded-[32px] border border-white/[0.08] bg-[#121215] px-6 py-20 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-[#9A9A9F]">
              <ShoppingBag className="h-7 w-7" strokeWidth={1.5} />
            </div>
            <h2 className="mt-5 text-2xl font-medium text-white">Your bag is currently empty</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#9A9A9F]">
              Discover architectural coats, sculpted knitwear, and Italian leather essentials in our current season catalog.
            </p>
            <button
              type="button"
              onClick={() => navigate('/shop')}
              className="mt-7 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#0B0B0C] hover:bg-[#D9541E] hover:text-white transition-colors cursor-pointer"
            >
              Browse Shop
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            {/* Items Column */}
            <div className="lg:col-span-8 divide-y divide-white/[0.08] rounded-[28px] border border-white/[0.08] bg-[#121215] px-5 sm:px-7">
              {cart.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}-${item.color}`}
                  className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center"
                >
                  <button
                    type="button"
                    onClick={() => navigate(`/product/${item.product.slug}`)}
                    className="h-28 w-22 shrink-0 overflow-hidden rounded-t-full rounded-b-xl bg-[#1A1A1E] cursor-pointer"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover ${item.product.imageClass || 'object-top'}`}
                    />
                  </button>

                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-[#9A9A9F]">{item.product.brand}</p>
                    <button
                      type="button"
                      onClick={() => navigate(`/product/${item.product.slug}`)}
                      className="mt-0.5 text-left text-base font-medium text-white hover:text-[#D9541E] transition-colors cursor-pointer"
                    >
                      {item.product.name}
                    </button>
                    <p className="mt-1 text-xs text-[#9A9A9F]">
                      Size {item.size} · {item.color}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-5 sm:justify-end">
                    <div className="inline-flex items-center rounded-full border border-white/[0.12] bg-[#18181C]">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.product.id, item.size, item.color, item.quantity - 1)
                        }
                        aria-label="Decrease quantity"
                        className="flex h-9 w-9 items-center justify-center text-[#9A9A9F] hover:text-white cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-medium tabular-nums text-white">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.product.id, item.size, item.color, item.quantity + 1)
                        }
                        aria-label="Increase quantity"
                        className="flex h-9 w-9 items-center justify-center text-[#9A9A9F] hover:text-white cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <span className="min-w-[68px] text-right text-base font-semibold tabular-nums text-white">
                      ${item.product.price * item.quantity}
                    </span>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.product.id, item.size, item.color)}
                      aria-label={`Remove ${item.product.name}`}
                      className="text-[#6C6C72] hover:text-white transition-colors p-1.5 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary Column */}
            <aside className="lg:col-span-4 rounded-[28px] border border-white/[0.08] bg-[#121215] p-6 sm:p-7 lg:sticky lg:top-28">
              <h2 className="text-lg font-medium text-white">Order Summary</h2>

              <form onSubmit={handlePromo} className="mt-5 flex gap-2">
                <label htmlFor="promo-code" className="sr-only">
                  Promo code
                </label>
                <div className="relative flex-1">
                  <Tag className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6C6C72]" />
                  <input
                    id="promo-code"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo code (CHICX15)"
                    className="w-full rounded-full border border-white/12 bg-[#18181C] py-2.5 pl-9 pr-3 text-xs text-white placeholder:text-[#6C6C72] focus:border-white/35"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-full border border-white/18 px-4 py-2.5 text-xs font-medium text-white hover:bg-white hover:text-[#0B0B0C] transition-colors cursor-pointer"
                >
                  Apply
                </button>
              </form>

              <dl className="mt-6 space-y-3 border-t border-white/[0.08] pt-5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#9A9A9F]">Subtotal</dt>
                  <dd className="tabular-nums text-white">${subtotal}</dd>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between">
                    <dt className="text-[#D9541E]">Promo (CHICX15)</dt>
                    <dd className="tabular-nums text-[#D9541E]">-${discount}</dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-[#9A9A9F]">Express Shipping</dt>
                  <dd className="tabular-nums text-white">
                    {shipping === 0 ? 'Complimentary' : `$${shipping}`}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-white/[0.08] pt-4 text-base font-semibold">
                  <dt className="text-white">Total</dt>
                  <dd className="tabular-nums text-white">${total}</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => navigate('/checkout')}
                className="group mt-6 flex w-full items-center justify-between rounded-full bg-white py-3.5 pl-6 pr-2.5 text-sm font-semibold text-[#0B0B0C] hover:bg-[#D9541E] hover:text-white transition-colors cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0B0B0C] text-white group-hover:bg-white group-hover:text-[#0B0B0C] transition-colors">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};
