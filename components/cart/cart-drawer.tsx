'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  Truck,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { useCart } from '@/store/cart-context';

export function CartDrawer() {
  const {
    items,
    isCartOpen,
    totalItems,
    subtotal,
    freeShippingThreshold,
    closeCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const [orderCompleted, setOrderCompleted] = useState(false);

  // قفل سكرول الصفحة وإغلاق الدرج بزر Escape
  useEffect(() => {
    if (!isCartOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isCartOpen, closeCart]);

  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const shippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const shippingFee = subtotal === 0 || remainingForFreeShipping === 0 ? 0 : 7.5;
  const grandTotal = subtotal + shippingFee;

  const handleCheckout = () => {
    setOrderCompleted(true);
    setTimeout(() => {
      clearCart();
      setOrderCompleted(false);
      closeCart();
    }, 2200);
  };

  return (
    <div
      className={`fixed inset-0 z-50 transition-all duration-300 ${
        isCartOpen
          ? 'pointer-events-auto visible'
          : 'pointer-events-none invisible'
      }`}
    >
      {/* خلفية التعتيم */}
      <div
        onClick={closeCart}
        className={`absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-300 ${
          isCartOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* الدرج الجانبي */}
      <aside
        className={`absolute top-0 right-0 h-dvh w-full max-w-md bg-[#fff8fa] dark:bg-[#0c0f38] text-[#5b1737] dark:text-[#ffd0e6] shadow-2xl border-l border-pink-200/70 dark:border-purple-900/60 flex flex-col transition-transform duration-300 ease-out ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* رأس السلة */}
        <div className="px-6 py-5 border-b border-pink-200/70 dark:border-purple-900/60 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#bd3c70]" />
            <h2 className="text-xl font-serif font-bold">
              Your Beauty Bag ({totalItems})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close bag"
            className="p-2 rounded-full hover:bg-pink-100 dark:hover:bg-purple-900/60 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* شريط التقدم للشحن المجاني */}
        {items.length > 0 && (
          <div className="px-6 py-3.5 bg-pink-100/60 dark:bg-purple-950/50 border-b border-pink-200/50 dark:border-purple-900/40 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold">
              <Truck className="w-4 h-4 text-[#bd3c70] shrink-0" />
              {remainingForFreeShipping > 0 ? (
                <span>
                  Add{' '}
                  <strong className="text-[#bd3c70] dark:text-pink-300">
                    ${remainingForFreeShipping.toFixed(2)}
                  </strong>{' '}
                  more for complimentary express shipping
                </span>
              ) : (
                <span className="text-emerald-700 dark:text-emerald-400">
                  ✨ You unlocked complimentary luxury shipping!
                </span>
              )}
            </div>
            <div className="w-full h-1.5 rounded-full bg-pink-200/80 dark:bg-purple-900 overflow-hidden">
              <div
                className="h-full rounded-full bg-linear-to-r from-[#bd3c70] to-[#f472b6] transition-all duration-500"
                style={{ width: `${shippingProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* محتوى المنتجات */}
        <div data-lenis-prevent className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 sm:py-5 space-y-3.5">
          {orderCompleted ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
              <CheckCircle2 className="w-16 h-16 text-emerald-500 animate-bounce" />
              <h3 className="text-2xl font-serif font-bold">Order Confirmed!</h3>
              <p className="text-sm opacity-75 max-w-xs">
                Thank you for shopping with Pixie Glow. Preparing your luxury
                package now ✨
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
              <div className="w-20 h-20 rounded-full bg-pink-100 dark:bg-purple-950/80 flex items-center justify-center">
                <Sparkles className="w-9 h-9 text-[#bd3c70]" />
              </div>
              <h3 className="text-xl font-serif font-bold">
                Your bag is empty
              </h3>
              <p className="text-sm opacity-70 max-w-xs">
                Explore our 1,091 authentic luxury products and add your
                favorites here.
              </p>
              <Link
                href="/products"
                onClick={closeCart}
                className="px-6 py-2.5 rounded-full bg-linear-to-r from-[#bd3c70] to-[#b63369] text-white text-sm font-bold shadow-md hover:opacity-90 transition"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex gap-4 p-3.5 rounded-2xl bg-white dark:bg-purple-950/40 border border-pink-100 dark:border-purple-900/50 shadow-sm"
              >
                <Link
                  href={`/products/${product.id}`}
                  onClick={closeCart}
                  className="w-20 h-20 rounded-xl bg-white p-1.5 border border-pink-100 shrink-0 flex items-center justify-center overflow-hidden"
                >
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="w-full h-full object-contain"
                  />
                </Link>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-pink-600 dark:text-pink-400">
                        {product.brand}
                      </p>
                      <Link
                        href={`/products/${product.id}`}
                        onClick={closeCart}
                        className="text-sm font-bold line-clamp-1 hover:text-[#bd3c70] transition"
                      >
                        {product.title}
                      </Link>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(product.id)}
                      aria-label="Remove item"
                      className="p-1.5 rounded-lg text-gray-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-2 bg-pink-50 dark:bg-purple-900/50 rounded-full px-2 py-1 border border-pink-200/70 dark:border-purple-800">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-white dark:hover:bg-purple-800 transition cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-black min-w-5 text-center">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-white dark:hover:bg-purple-800 transition cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="text-sm font-black">
                      ${(product.price * quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* ملخص الحساب وزر إتمام الطلب */}
        {items.length > 0 && !orderCompleted && (
          <div className="p-6 border-t border-pink-200/70 dark:border-purple-900/60 bg-white/90 dark:bg-[#090c2e] space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between opacity-75">
                <span>Subtotal</span>
                <span className="font-bold">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between opacity-75">
                <span>Shipping</span>
                <span className="font-bold">
                  {shippingFee === 0 ? 'FREE' : `$${shippingFee.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-base font-black pt-2 border-t border-pink-100 dark:border-purple-900/50">
                <span>Total</span>
                <span className="text-[#bd3c70] dark:text-pink-400">
                  ${grandTotal.toFixed(2)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full py-3.5 rounded-2xl bg-linear-to-r from-[#bd3c70] to-[#b63369] text-white font-bold text-sm shadow-lg shadow-pink-900/20 hover:opacity-95 active:scale-[0.99] transition cursor-pointer"
            >
              Checkout Now — ${grandTotal.toFixed(2)}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

export default CartDrawer;