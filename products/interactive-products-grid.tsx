'use client'

import { Product } from '@/types/product'
import Image from 'next/image'
import Link from 'next/link'
import { ShoppingBag, Sparkles } from 'lucide-react'

export function InteractiveProductsGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <Link
          key={product.id}
          href={`/products/${product.id}`}
          className="bg-white/80 dark:bg-purple-950/40 border border-pink-100 dark:border-purple-900/50 rounded-2xl p-4 shadow-xl backdrop-blur-md flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:border-pink-500/60 cursor-pointer group"
        >
          <div>
            <div className="relative w-full h-48 rounded-xl overflow-hidden bg-pink-50 dark:bg-purple-900/20 mb-4">
              <Image
                src={product.thumbnail}
                alt={product.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="px-3 py-1.5 rounded-full bg-black/70 text-white text-xs font-bold backdrop-blur-md flex items-center gap-1 shadow-lg">
                  <Sparkles className="w-3 h-3 text-amber-400" /> View 3D Details
                </span>
              </div>
            </div>
            <span className="text-xs uppercase tracking-wider font-semibold px-2.5 py-1 rounded-full bg-pink-100 dark:bg-purple-900/60 text-pink-700 dark:text-pink-300">
              {product.category}
            </span>
            <h3 className="font-bold text-lg mt-2 line-clamp-1 group-hover:text-pink-500 transition-colors">{product.title}</h3>
            <p className="text-sm opacity-70 line-clamp-2 mt-1">{product.description}</p>
          </div>

          <div className="mt-4 pt-4 border-t border-pink-100 dark:border-purple-900/30 flex items-center justify-between">
            <span className="text-xl font-black">${product.price}</span>
            <button 
              onClick={(e) => {
                e.preventDefault() // منع الانتقال للصفحة عند الضغط على زر السلة مباشرة
                alert(`Added ${product.title} to cart successfully! 🛒✨`)
              }}
              className="px-4 py-2 rounded-xl bg-[#bd3c70] hover:bg-[#b63369] text-white text-sm font-bold flex items-center gap-1.5 shadow-md transition-transform active:scale-95 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" /> Add to Cart
            </button>
          </div>
        </Link>
      ))}
    </div>
  )
}