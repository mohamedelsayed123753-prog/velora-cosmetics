'use client';

import { ShoppingBag, Heart } from 'lucide-react';
import type { Product } from '@/lib/products';
import { useCart } from '@/store/cart-context';

export function AddToCartButton({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const saved = isInWishlist(product.id);

  return (
    <div className="flex items-center gap-3 w-full">
      <button
        type="button"
        onClick={() => addToCart(product, true)}
        className="flex-1 py-3.5 sm:py-4 px-4 sm:px-6 rounded-2xl bg-linear-to-r from-[#bd3c70] to-[#b63369] text-white font-bold text-sm sm:text-base whitespace-nowrap text-base shadow-lg shadow-pink-900/20 hover:opacity-95 active:scale-[0.98] transition flex items-center justify-center gap-2 cursor-pointer"
      >
        <ShoppingBag className="w-5 h-5" />
        Add to Bag — ${product.price.toFixed(2)}
      </button>

      <button
        type="button"
        onClick={() => toggleWishlist(product)}
        aria-label="Toggle wishlist"
        className={`p-4 rounded-2xl border-2 transition active:scale-95 cursor-pointer ${
          saved
            ? 'bg-pink-100 dark:bg-pink-950/60 border-[#bd3c70] text-[#bd3c70]'
            : 'bg-white dark:bg-purple-950/50 border-pink-200 dark:border-purple-800 text-[#5b1737] dark:text-pink-200 hover:border-[#bd3c70]'
        }`}
      >
        <Heart className={`w-5 h-5 ${saved ? 'fill-[#bd3c70]' : ''}`} />
      </button>
    </div>
  );
}

export default AddToCartButton;