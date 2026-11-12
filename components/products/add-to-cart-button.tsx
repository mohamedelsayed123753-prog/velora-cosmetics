'use client'

import { ShoppingBag } from 'lucide-react'

interface AddToCartButtonProps {
  title: string
  price: number
}

export function AddToCartButton({ title, price }: AddToCartButtonProps) {
  return (
    <button
      onClick={() => alert(`Added ${title} to cart successfully! 🛒✨`)}
      className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#bd3c70] to-[#b63369] text-white font-black text-lg shadow-xl hover:opacity-95 transition-transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
    >
      <ShoppingBag className="w-5 h-5" /> Add to Cart — ${price}
    </button>
  )
}
