import React, { useState } from 'react';
import { ArrowLeft, Check, CreditCard, Lock, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';

type Step = 1 | 2 | 3;

export const CheckoutPage: React.FC = () => {
  const { cart, subtotal, clearCart, navigate, showToast, user } = useStore();

  const [step, setStep] = useState<Step>(1);
  const [orderConfirmedId, setOrderConfirmedId] = useState<string | null>(null);
  const [confirmedTotal, setConfirmedTotal] = useState(0);
  const [confirmedCount, setConfirmedCount] = useState(0);

  // Shipping form
  const [fullName, setFullName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postal, setPostal] = useState('');
  const [country, setCountry] = useState('United States');

  // Payment form
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple' | 'cod'>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [error, setError] = useState('');

  const shippingCost = subtotal >= 350 || subtotal === 0 ? 0 : 18;
  const tax = Math.round(subtotal * 0.08);
  const grandTotal = subtotal + shippingCost + tax;

  const validateShipping = () => {
    if (!fullName.trim() || !email.includes('@') || !address.trim() || !city.trim() || !postal.trim()) {
      setError('Please complete all required shipping fields.');
      return false;
    }
    setError('');
    return true;
  };

  const validatePayment = () => {
    if (paymentMethod === 'card') {
      if (cardNumber.replace(/\s+/g, '').length < 12 || !cardExpiry.trim() || cardCvc.trim().length < 3) {
        setError('Please enter valid card details or select another payment method.');
        return false;
      }
    }
    setError('');
    return true;
  };

  const handlePlaceOrder = () => {
    const orderNum = `CHX-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmedTotal(grandTotal);
    setConfirmedCount(cart.reduce((s, i) => s + i.quantity, 0));
    setOrderConfirmedId(orderNum);
    clearCart();
    showToast(`Order ${orderNum} Confirmed`, 'Confirmation sent to your email.', 'accent');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (orderConfirmedId) {
    return (
      <div className="pt-32 pb-28 px-5">
        <div className="mx-auto max-w-xl rounded-[32px] border border-white/[0.1] bg-[#121215] p-8 sm:p-12 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#D9541E] text-white">
            <Check className="h-8 w-8" strokeWidth={2.5} />
          </div>
          <p className="mt-6 text-xs font-medium text-[#D9541E]">Order Confirmed</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-medium text-white">
            Order #{orderConfirmedId}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#9A9A9F]">
            Thank you, {fullName || 'Client'}. We are preparing your {confirmedCount}{' '}
            {confirmedCount === 1 ? 'piece' : 'pieces'} for dispatch to {address}, {city}.
          </p>

          <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#17171B] p-5 text-left text-sm space-y-2.5">
            <div className="flex justify-between">
              <span className="text-[#9A9A9F]">Status</span>
              <span className="font-medium text-white">Preparing Shipment</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#9A9A9F]">Payment</span>
              <span className="text-white">
                {paymentMethod === 'card'
                  ? 'Credit / Debit Card'
                  : paymentMethod === 'apple'
                  ? 'Apple Pay'
                  : 'Cash on Delivery'}
              </span>
            </div>
            <div className="flex justify-between border-t border-white/[0.08] pt-2.5 font-semibold">
              <span className="text-white">Total Paid</span>
              <span className="tabular-nums text-white">${confirmedTotal}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/shop')}
              className="rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#0B0B0C] hover:bg-[#D9541E] hover:text-white transition-colors cursor-pointer"
            >
              Continue Shopping
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="rounded-full border border-white/18 px-7 py-3.5 text-sm font-medium text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="pt-36 pb-24 text-center px-5">
        <h1 className="text-3xl font-medium text-white">Your bag is empty</h1>
        <p className="mt-2 text-sm text-[#9A9A9F]">Add a piece to proceed to checkout.</p>
        <button
          type="button"
          onClick={() => navigate('/shop')}
          className="mt-6 rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#0B0B0C] cursor-pointer"
        >
          Explore Shop
        </button>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        <button
          type="button"
          onClick={() => navigate('/cart')}
          className="inline-flex items-center gap-2 text-xs text-[#9A9A9F] hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Return to Bag</span>
        </button>

        <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between border-b border-white/[0.08] pb-7">
          <h1 className="text-3xl sm:text-4xl font-medium text-white">Checkout</h1>
          {/* Step Indicator */}
          <div className="flex items-center gap-2 text-xs">
            {[
              { id: 1 as const, label: '01. Shipping' },
              { id: 2 as const, label: '02. Payment' },
              { id: 3 as const, label: '03. Review' },
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  if (s.id < step) setStep(s.id);
                }}
                className={`rounded-full px-4 py-2 font-medium transition-colors whitespace-nowrap ${
                  step === s.id
                    ? 'bg-white text-[#0B0B0C]'
                    : s.id < step
                    ? 'bg-[#D9541E]/20 text-[#F28258] cursor-pointer'
                    : 'bg-[#151518] text-[#6C6C72]'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          {/* Left Multi-Step Form */}
          <div className="lg:col-span-7 rounded-[28px] border border-white/[0.08] bg-[#121215] p-6 sm:p-8">
            {step === 1 && (
              <div>
                <h2 className="text-xl font-medium text-white">Shipping Information</h2>
                <p className="mt-1 text-xs text-[#9A9A9F]">
                  Orders over $350 include complimentary express courier delivery.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="chk-name" className="block text-xs text-[#9A9A9F] mb-1.5 ml-3">
                      Full Name *
                    </label>
                    <input
                      id="chk-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="w-full rounded-full border border-white/12 bg-[#18181C] px-4 py-3 text-sm text-white placeholder:text-[#6C6C72] focus:border-white/40"
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-email" className="block text-xs text-[#9A9A9F] mb-1.5 ml-3">
                      Email *
                    </label>
                    <input
                      id="chk-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@domain.com"
                      className="w-full rounded-full border border-white/12 bg-[#18181C] px-4 py-3 text-sm text-white placeholder:text-[#6C6C72] focus:border-white/40"
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-phone" className="block text-xs text-[#9A9A9F] mb-1.5 ml-3">
                      Phone
                    </label>
                    <input
                      id="chk-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (212) 555-0194"
                      className="w-full rounded-full border border-white/12 bg-[#18181C] px-4 py-3 text-sm text-white placeholder:text-[#6C6C72] focus:border-white/40"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="chk-address" className="block text-xs text-[#9A9A9F] mb-1.5 ml-3">
                      Street Address *
                    </label>
                    <input
                      id="chk-address"
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="142 Mercer Street, Apt 4B"
                      className="w-full rounded-full border border-white/12 bg-[#18181C] px-4 py-3 text-sm text-white placeholder:text-[#6C6C72] focus:border-white/40"
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-city" className="block text-xs text-[#9A9A9F] mb-1.5 ml-3">
                      City *
                    </label>
                    <input
                      id="chk-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="New York"
                      className="w-full rounded-full border border-white/12 bg-[#18181C] px-4 py-3 text-sm text-white placeholder:text-[#6C6C72] focus:border-white/40"
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-postal" className="block text-xs text-[#9A9A9F] mb-1.5 ml-3">
                      Postal Code *
                    </label>
                    <input
                      id="chk-postal"
                      type="text"
                      value={postal}
                      onChange={(e) => setPostal(e.target.value)}
                      placeholder="10012"
                      className="w-full rounded-full border border-white/12 bg-[#18181C] px-4 py-3 text-sm text-white placeholder:text-[#6C6C72] focus:border-white/40"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="chk-country" className="block text-xs text-[#9A9A9F] mb-1.5 ml-3">
                      Country / Region
                    </label>
                    <select
                      id="chk-country"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full rounded-full border border-white/12 bg-[#18181C] px-4 py-3 text-sm text-white focus:border-white/40"
                    >
                      <option>United States</option>
                      <option>United Kingdom</option>
                      <option>France</option>
                      <option>Italy</option>
                      <option>Japan</option>
                      <option>Canada</option>
                    </select>
                  </div>
                </div>

                {error && <p role="alert" className="mt-4 text-xs text-[#F28258]">{error}</p>}

                <div className="mt-7 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      if (validateShipping()) setStep(2);
                    }}
                    className="rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-[#0B0B0C] hover:bg-[#D9541E] hover:text-white transition-colors cursor-pointer"
                  >
                    Continue to Payment
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h2 className="text-xl font-medium text-white">Payment Method</h2>
                <p className="mt-1 text-xs text-[#9A9A9F]">
                  Encrypted checkout. Select your preferred settlement method.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {[
                    { id: 'card' as const, label: 'Card', icon: CreditCard },
                    { id: 'apple' as const, label: 'Apple Pay', icon: Lock },
                    { id: 'cod' as const, label: 'Cash on Delivery', icon: Truck },
                  ].map(({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPaymentMethod(id)}
                      className={`flex items-center justify-center gap-2 rounded-2xl border py-3.5 px-4 text-xs font-medium transition-colors cursor-pointer ${
                        paymentMethod === id
                          ? 'border-white bg-white text-[#0B0B0C]'
                          : 'border-white/12 bg-[#17171B] text-white hover:border-white/30'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{label}</span>
                    </button>
                  ))}
                </div>

                {paymentMethod === 'card' && (
                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label htmlFor="card-num" className="block text-xs text-[#9A9A9F] mb-1.5 ml-3">
                        Card Number
                      </label>
                      <input
                        id="card-num"
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder="4242 4242 4242 4242"
                        className="w-full rounded-full border border-white/12 bg-[#18181C] px-4 py-3 text-sm tabular-nums text-white placeholder:text-[#6C6C72] focus:border-white/40"
                      />
                    </div>
                    <div>
                      <label htmlFor="card-exp" className="block text-xs text-[#9A9A9F] mb-1.5 ml-3">
                        Expiry (MM/YY)
                      </label>
                      <input
                        id="card-exp"
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="09/29"
                        className="w-full rounded-full border border-white/12 bg-[#18181C] px-4 py-3 text-sm tabular-nums text-white placeholder:text-[#6C6C72] focus:border-white/40"
                      />
                    </div>
                    <div>
                      <label htmlFor="card-cvc" className="block text-xs text-[#9A9A9F] mb-1.5 ml-3">
                        Security Code
                      </label>
                      <input
                        id="card-cvc"
                        type="text"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        placeholder="842"
                        className="w-full rounded-full border border-white/12 bg-[#18181C] px-4 py-3 text-sm tabular-nums text-white placeholder:text-[#6C6C72] focus:border-white/40"
                      />
                    </div>
                  </div>
                )}

                {paymentMethod === 'apple' && (
                  <div className="mt-6 rounded-2xl border border-white/[0.08] bg-[#17171B] p-5 text-sm text-[#A8A8AE]">
                    Apple Pay will prompt biometric verification on the final confirmation step.
                  </div>
                )}

                {paymentMethod === 'cod' && (
                  <div className="mt-6 rounded-2xl border border-white/[0.08] bg-[#17171B] p-5 text-sm text-[#A8A8AE]">
                    Pay <strong className="text-white tabular-nums">${grandTotal}</strong> upon courier delivery to {address}, {city} ({postal}).
                  </div>
                )}

                {error && <p role="alert" className="mt-4 text-xs text-[#F28258]">{error}</p>}

                <div className="mt-7 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="rounded-full border border-white/16 px-6 py-3 text-sm font-medium text-white hover:bg-white/[0.06] cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (validatePayment()) setStep(3);
                    }}
                    className="rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-[#0B0B0C] hover:bg-[#D9541E] hover:text-white transition-colors cursor-pointer"
                  >
                    Review Order
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <h2 className="text-xl font-medium text-white">Review & Confirm</h2>
                <p className="mt-1 text-xs text-[#9A9A9F]">
                  Verify your delivery destination and pieces before confirming.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/[0.08] bg-[#17171B] p-4">
                    <p className="text-xs text-[#9A9A9F]">Shipping To</p>
                    <p className="mt-1.5 text-sm font-medium text-white">{fullName}</p>
                    <p className="text-xs text-[#A8A8AE] mt-0.5">
                      {address}, {city} {postal}
                    </p>
                    <p className="text-xs text-[#A8A8AE]">{country} · {email}</p>
                  </div>
                  <div className="rounded-2xl border border-white/[0.08] bg-[#17171B] p-4">
                    <p className="text-xs text-[#9A9A9F]">Payment Method</p>
                    <p className="mt-1.5 text-sm font-medium text-white">
                      {paymentMethod === 'card'
                        ? `Card ending in ${cardNumber.slice(-4) || '4242'}`
                        : paymentMethod === 'apple'
                        ? 'Apple Pay'
                        : 'Cash on Delivery'}
                    </p>
                    <p className="text-xs text-[#A8A8AE] mt-0.5">
                      {shippingCost === 0 ? 'Complimentary Express Courier' : 'Standard Express ($18)'}
                    </p>
                  </div>
                </div>

                <div className="mt-7 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="rounded-full border border-white/16 px-6 py-3 text-sm font-medium text-white hover:bg-white/[0.06] cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handlePlaceOrder}
                    className="rounded-full bg-[#D9541E] px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#E4632F] transition-colors cursor-pointer"
                  >
                    Place Order · ${grandTotal}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Summary Sidebar */}
          <aside className="lg:col-span-5 rounded-[28px] border border-white/[0.08] bg-[#121215] p-6 sm:p-7 lg:sticky lg:top-28">
            <h2 className="text-lg font-medium text-white">In Your Bag</h2>
            <ul className="mt-5 divide-y divide-white/[0.08] max-h-[300px] overflow-y-auto pr-1">
              {cart.map((item) => (
                <li
                  key={`${item.product.id}-${item.size}-${item.color}`}
                  className="flex items-center gap-3.5 py-3.5 first:pt-0"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    referrerPolicy="no-referrer"
                    className={`h-16 w-12 shrink-0 rounded-t-full rounded-b-md object-cover ${
                      item.product.imageClass || 'object-top'
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-white">{item.product.name}</p>
                    <p className="text-xs text-[#9A9A9F]">
                      {item.size} · {item.color} · Qty {item.quantity}
                    </p>
                  </div>
                  <span className="text-sm font-semibold tabular-nums text-white">
                    ${item.product.price * item.quantity}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-5 space-y-2.5 border-t border-white/[0.08] pt-5 text-sm">
              <div className="flex justify-between">
                <dt className="text-[#9A9A9F]">Subtotal</dt>
                <dd className="tabular-nums text-white">${subtotal}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#9A9A9F]">Shipping</dt>
                <dd className="tabular-nums text-white">
                  {shippingCost === 0 ? 'Complimentary' : `$${shippingCost}`}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#9A9A9F]">Estimated Tax</dt>
                <dd className="tabular-nums text-white">${tax}</dd>
              </div>
              <div className="flex justify-between border-t border-white/[0.08] pt-3.5 text-base font-semibold">
                <dt className="text-white">Total</dt>
                <dd className="tabular-nums text-white">${grandTotal}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </div>
  );
};
