import Link from 'next/link';
import { getProductById } from '@/lib/products';
import ProductViewer3D from '@/components/3d/product-viewer-3d';
import AddToCartButton from '@/components/products/add-to-cart-button';
import { FadeInUp } from '@/components/ui/cinematic-motion';

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProductById(decodeURIComponent(id));

  if (!product) {
    return (
      <main className="min-h-[calc(100dvh-4.5rem)] bg-[#fdf2f6] dark:bg-[#080a2c] flex items-center justify-center p-4 sm:p-6">
        <FadeInUp
          immediate
          className="max-w-md w-full bg-white dark:bg-purple-950/50 rounded-3xl p-6 sm:p-8 text-center shadow-xl border border-pink-100 dark:border-purple-900/50 space-y-5"
        >
          <h1 className="text-xl sm:text-2xl font-serif font-bold text-[#5b1737] dark:text-white">
            Product Not Found
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-pink-200/70">
            This product link is outdated or no longer in our catalog. Browse
            our latest authentic collection instead.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-linear-to-r from-[#bd3c70] to-[#b63369] text-white text-sm font-bold shadow-md hover:opacity-90 transition"
          >
            ← Back to Store
          </Link>
        </FadeInUp>
      </main>
    );
  }

  return (
    <main className="min-h-[calc(100dvh-4.5rem)] bg-[#fdf2f6] dark:bg-[#080a2c] py-5 sm:py-8 px-3.5 sm:px-8 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        {/* شريط الرجوع العلوي */}
        <FadeInUp
          immediate
          className="flex items-center justify-between gap-3 pb-4 mb-5 sm:mb-7 border-b border-pink-200/60 dark:border-purple-900/40"
        >
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-purple-950/70 text-xs sm:text-sm font-semibold text-pink-950 dark:text-pink-100 shadow-sm hover:bg-pink-50 dark:hover:bg-purple-900/70 transition shrink-0"
          >
            ← Back to Store
          </Link>
          <span className="px-3 py-1 rounded-full bg-pink-100 dark:bg-purple-900/60 text-pink-800 dark:text-pink-200 text-[10px] sm:text-xs font-bold uppercase tracking-widest truncate">
            {product.category.replace('_', ' ')}
          </span>
        </FadeInUp>

        {/* الشبكة الرئيسية: عارض المنتج وتفاصيله */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-9 items-center">
          <FadeInUp delay={0.04} immediate className="w-full">
            <ProductViewer3D
              category={product.category}
              title={product.title}
              thumbnail={product.thumbnail}
              images={product.images}
              colors={product.colors}
            />
          </FadeInUp>

          <FadeInUp
            delay={0.12}
            immediate
            className="w-full bg-white dark:bg-purple-950/40 rounded-3xl p-5 sm:p-7 lg:p-8 shadow-xl shadow-pink-950/5 border border-pink-100 dark:border-purple-900/50 space-y-4 sm:space-y-5"
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-500">
              <span>★ {product.rating.toFixed(1)} / 5.0 Rating</span>
            </div>

            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-widest text-pink-600 dark:text-pink-400">
                {product.brand}
              </p>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-gray-900 dark:text-white leading-tight">
                {product.title}
              </h1>
              <p className="text-2xl sm:text-3xl font-bold text-pink-600 dark:text-pink-400 pt-0.5">
                ${product.price.toFixed(2)}
              </p>
            </div>

            <p className="text-gray-600 dark:text-pink-100/80 leading-relaxed text-xs sm:text-sm border-y border-pink-100 dark:border-purple-900/40 py-3.5 sm:py-4">
              {product.description}
            </p>

            <div className="space-y-2.5 text-xs sm:text-sm">
              <div className="flex justify-between gap-2">
                <span className="text-gray-500 dark:text-pink-200/60">
                  Stock Availability:
                </span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                  {product.stock} units in stock
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-gray-500 dark:text-pink-200/60">
                  Brand:
                </span>
                <span className="font-semibold text-pink-950 dark:text-white text-right">
                  {product.brand}
                </span>
              </div>
            </div>

            <div className="pt-1">
              <AddToCartButton product={product} />
            </div>
          </FadeInUp>
        </div>
      </div>
    </main>
  );
}