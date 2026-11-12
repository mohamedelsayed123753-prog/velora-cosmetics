'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Sparkles, ArrowLeft, ShoppingBag } from 'lucide-react'

const STATIC_PRODUCTS = [
  {
    id: 1,
    title: 'Essence Mascara Lash Princess',
    description: 'The Essence Mascara Lash Princess is a popular mascara known for its volumizing effects.',
    price: 9.99,
    category: 'beauty',
    thumbnail: 'https://cdn.dummyjson.com/products/images/beauty/Essence%20Mascara%20Lash%20Princess/thumbnail.png',
  },
  {
    id: 2,
    title: 'Eyeshadow Palette with Mirror',
    description: 'The Eyeshadow Palette with Mirror offers a versatile range of shades for stunning eye looks.',
    price: 19.99,
    category: 'beauty',
    thumbnail: 'https://cdn.dummyjson.com/products/images/beauty/Eyeshadow%20Palette%20with%20Mirror/thumbnail.png',
  },
  {
    id: 3,
    title: 'Powder Canister',
    description: 'The Powder Canister is a finely milled setting powder designed to set makeup and control shine.',
    price: 14.99,
    category: 'beauty',
    thumbnail: 'https://cdn.dummyjson.com/products/images/beauty/Powder%20Canister/thumbnail.png',
  },
  {
    id: 4,
    title: 'Red Lipstick',
    description: 'The Red Lipstick is a classic and bold lip color with a smooth and creamy application.',
    price: 12.99,
    category: 'beauty',
    thumbnail: 'https://cdn.dummyjson.com/products/images/beauty/Red%20Lipstick/thumbnail.png',
  },
  {
    id: 5,
    title: 'Calm Serenity Skin Balm',
    description: 'Nourishing organic skin care balm for ultimate hydration and glowing texture.',
    price: 24.99,
    category: 'skin-care',
    thumbnail: 'https://cdn.dummyjson.com/products/images/beauty/Powder%20Canister/thumbnail.png',
  },
  {
    id: 6,
    title: 'Hydrating Face Serum',
    description: 'Advanced vitamin C and hyaluronic acid serum for radiant, youthful skin.',
    price: 29.99,
    category: 'skin-care',
    thumbnail: 'https://cdn.dummyjson.com/products/images/beauty/Eyeshadow%20Palette%20with%20Mirror/thumbnail.png',
  }
]

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-[#fff0f4] dark:bg-[#080a2c] text-[#5b1737] dark:text-[#ffd0e6] p-6 md:p-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-pink-200 dark:border-purple-900/40 pb-6 gap-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-black font-serif tracking-tight">
              Pixie Glow Store <Sparkles className="inline w-8 h-8 text-amber-400" />
            </h1>
            <p className="text-lg opacity-80 mt-1">Magical beauty & skin care products for your ultimate glow</p>
          </div>
          <Link
            href="/sign-up"
            className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#bd3c70] to-[#b63369] text-white font-bold shadow-lg hover:opacity-90 transition-all flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Auth
          </Link>
        </div>

        {/* Products Grid */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold font-serif">Explore Collection</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {STATIC_PRODUCTS.map((product) => (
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
                      e.preventDefault()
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
        </div>

      </div>
    </main>
  )
}