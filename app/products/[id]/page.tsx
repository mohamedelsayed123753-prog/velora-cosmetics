import Link from 'next/link'
import { ArrowLeft, ShoppingBag, Star } from 'lucide-react'
import { ProductViewer3D } from '@/components/3d/product-viewer-3d'

const STATIC_PRODUCTS: Record<string, any> = {
  '1': {
    id: 1,
    title: 'Essence Mascara Lash Princess',
    description: 'The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects.',
    price: 9.99,
    rating: 4.94,
    stock: 15,
    brand: 'Essence',
    category: 'beauty',
    thumbnail: 'https://cdn.dummyjson.com/products/images/beauty/Essence%20Mascara%20Lash%20Princess/thumbnail.png',
  },
  '2': {
    id: 2,
    title: 'Eyeshadow Palette with Mirror',
    description: 'The Eyeshadow Palette with Mirror offers a versatile range of shades for stunning eye looks.',
    price: 19.99,
    rating: 3.28,
    stock: 44,
    brand: 'Glamour Beauty',
    category: 'beauty',
    thumbnail: 'https://cdn.dummyjson.com/products/images/beauty/Eyeshadow%20Palette%20with%20Mirror/thumbnail.png',
  },
  '3': {
    id: 3,
    title: 'Powder Canister',
    description: 'The Powder Canister is a finely milled setting powder designed to set makeup and control shine.',
    price: 14.99,
    rating: 3.82,
    stock: 59,
    brand: 'Velvet Touch',
    category: 'beauty',
    thumbnail: 'https://cdn.dummyjson.com/products/images/beauty/Powder%20Canister/thumbnail.png',
  },
  '4': {
    id: 4,
    title: 'Red Lipstick',
    description: 'The Red Lipstick is a classic and bold lip color with a smooth and creamy application.',
    price: 12.99,
    rating: 2.51,
    stock: 68,
    brand: 'Chic Cosmetics',
    category: 'beauty',
    thumbnail: 'https://cdn.dummyjson.com/products/images/beauty/Red%20Lipstick/thumbnail.png',
  },
  '5': {
    id: 5,
    title: 'Calm Serenity Skin Balm',
    description: 'Nourishing organic skin care balm for ultimate hydration and glowing texture.',
    price: 24.99,
    rating: 4.8,
    stock: 30,
    brand: 'Pixie Glow Organic',
    category: 'skin-care',
    thumbnail: 'https://cdn.dummyjson.com/products/images/beauty/Powder%20Canister/thumbnail.png',
  },
  '6': {
    id: 6,
    title: 'Hydrating Face Serum',
    description: 'Advanced vitamin C and hyaluronic acid serum for radiant, youthful skin.',
    price: 29.99,
    rating: 4.9,
    stock: 25,
    brand: 'Glow Lab',
    category: 'skin-care',
    thumbnail: 'https://cdn.dummyjson.com/products/images/beauty/Eyeshadow%20Palette%20with%20Mirror/thumbnail.png',
  }
}

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function ProductDetailsPage({ params }: PageProps) {
  const { id } = await params
  const product = STATIC_PRODUCTS[id] || STATIC_PRODUCTS['1']

  return (
    <main className="min-h-screen bg-[#fff0f4] dark:bg-[#080a2c] text-[#5b1737] dark:text-[#ffd0e6] p-6 md:p-12 transition-colors duration-300">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Top Navigation Bar */}
        <div className="flex justify-between items-center border-b border-pink-200 dark:border-purple-900/40 pb-4">
          <Link
            href="/products"
            className="px-4 py-2 rounded-full bg-white/70 dark:bg-purple-950/60 border border-pink-200 dark:border-purple-900 text-sm font-bold shadow-md hover:opacity-90 transition-all flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Store
          </Link>
          <span className="text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-pink-100 dark:bg-purple-900/60 text-pink-700 dark:text-pink-300 font-bold">
            {product.category}
          </span>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* 3D Viewer Section */}
          <div className="lg:col-span-7">
            <ProductViewer3D initialProduct={product} />
          </div>

          {/* Product Info & Actions */}
          <div className="lg:col-span-5 bg-white/80 dark:bg-purple-950/40 border border-pink-100 dark:border-purple-900/50 rounded-3xl p-6 md:p-8 shadow-2xl backdrop-blur-md space-y-6">
            <div>
              <div className="flex items-center gap-1 text-amber-400 mb-2">
                <Star className="w-4 h-4 fill-amber-400" />
                <span className="text-sm font-bold text-gray-700 dark:text-gray-300">{product.rating} / 5.0 Rating</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-black font-serif tracking-tight">{product.title}</h1>
              <p className="text-2xl font-black text-pink-600 dark:text-pink-400 mt-3">${product.price}</p>
            </div>

            <p className="text-base opacity-80 leading-relaxed border-t border-b border-pink-100 dark:border-purple-900/30 py-4">
              {product.description}
            </p>

            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="opacity-70">Stock Availability:</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">{product.stock} units in stock</span>
              </div>
              {product.brand && (
                <div className="flex justify-between text-sm">
                  <span className="opacity-70">Brand:</span>
                  <span className="font-bold">{product.brand}</span>
                </div>
              )}
            </div>

            <button 
              onClick={() => alert(`Added ${product.title} to cart successfully! 🛒✨`)}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#bd3c70] to-[#b63369] text-white font-black text-lg shadow-xl hover:opacity-95 transition-transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5" /> Add to Cart — ${product.price}
            </button>
          </div>

        </div>

      </div>
    </main>
  )
}