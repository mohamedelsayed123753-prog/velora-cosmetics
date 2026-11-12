import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Star } from 'lucide-react'
import { ProductViewer3D } from '@/components/3d/product-viewer-3d'
import { AddToCartButton } from '@/components/products/add-to-cart-button'
import { getProductById } from '@/lib/api'

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function ProductDetailsPage({ params }: PageProps) {
  const { id } = await params
  const product = await getProductById(id)
  if (!product) notFound()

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
            <ProductViewer3D product={product} />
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

            <AddToCartButton title={product.title} price={product.price} />
          </div>

        </div>

      </div>
    </main>
  )
}