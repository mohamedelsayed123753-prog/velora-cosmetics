'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { Sparkles, ShoppingBag, Search, Heart } from 'lucide-react';
import {
  INITIAL_REAL_PRODUCTS,
  getAllProducts,
  type Product,
} from '@/lib/products';
import { useCart } from '@/store/cart-context';
import {
  FadeInUp,
  StaggerGrid,
  StaggerCard,
} from '@/components/ui/cinematic-motion';

const CATEGORIES = [
  { label: 'All Collection', value: 'all' },
  { label: 'Fragrances', value: 'fragrances' },
  { label: 'Skin Care', value: 'skin-care' },
  { label: 'Lipstick', value: 'lipstick' },
  { label: 'Mascara', value: 'mascara' },
  { label: 'Eyeshadow', value: 'eyeshadow' },
  { label: 'Blush & Powder', value: 'blush' },
  { label: 'Foundation', value: 'foundation' },
  { label: 'Eyeliner', value: 'eyeliner' },
  { label: 'Nail Polish', value: 'nail_polish' },
];

export default function ProductsPage() {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const [products, setProducts] = useState<Product[]>(INITIAL_REAL_PRODUCTS);
  const [hiddenIds, setHiddenIds] = useState<Record<string, boolean>>({});
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(24);

  useEffect(() => {
    let mounted = true;
    getAllProducts().then((allData) => {
      if (mounted && allData.length > INITIAL_REAL_PRODUCTS.length) {
        setProducts(allData);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (hiddenIds[product.id]) return false;

      const matchesCategory =
        selectedCategory === 'all' || product.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        product.title.toLowerCase().includes(q) ||
        product.brand.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [products, hiddenIds, selectedCategory, searchQuery]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / itemsPerPage)
  );

  const currentProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, currentPage, itemsPerPage]);

  return (
    <main className="min-h-screen bg-[#fff0f4] dark:bg-[#080a2c] text-[#5b1737] dark:text-[#ffd0e6] px-3.5 py-6 sm:px-6 md:px-10 lg:py-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
        {/* العنوان الرئيسي */}
        <FadeInUp immediate className="border-b border-pink-200 dark:border-purple-900/40 pb-5">
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black font-serif tracking-tight flex items-center gap-2 flex-wrap">
            <span>Pixie Glow Store</span>
            <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-amber-400 shrink-0" />
          </h1>
          <p className="text-sm sm:text-base md:text-lg opacity-80 mt-1">
            Authentic luxury fragrances, cosmetics & skin care collection
          </p>
        </FadeInUp>

        {/* شريط البحث والأقسام (سحب أفقي ناعم على الموبايل) */}
        <div className="flex flex-col lg:flex-row gap-3.5 items-stretch lg:items-center justify-between bg-white/80 dark:bg-purple-950/40 backdrop-blur-md p-3.5 sm:p-4 rounded-2xl border border-pink-100 dark:border-purple-900/50 shadow-md">
          <div className="flex flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar gap-2 pb-0.5 sm:pb-0 -mx-1 px-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.value);
                  setCurrentPage(1);
                }}
                className={`shrink-0 whitespace-nowrap px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  selectedCategory === cat.value
                    ? 'bg-linear-to-r from-[#bd3c70] to-[#b63369] text-white shadow-md'
                    : 'bg-pink-100/80 dark:bg-purple-900/40 text-[#5b1737] dark:text-[#ffd0e6] hover:bg-pink-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 opacity-50" />
            <input
              type="text"
              placeholder="Search Rare Beauty, Kylie, Rhode..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-pink-200 dark:border-purple-800 bg-white dark:bg-[#0c0f3d] text-sm focus:outline-none focus:ring-2 focus:ring-[#bd3c70]"
            />
          </div>
        </div>

        {/* شريط العداد وعدد المنتجات في الصفحة */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-lg sm:text-2xl font-bold font-serif">
            Authentic Collection ({filteredProducts.length} Products)
          </h2>

          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold">
            <span className="opacity-75">Show:</span>
            {[24, 48, 96].map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => {
                  setItemsPerPage(size);
                  setCurrentPage(1);
                }}
                className={`px-3 py-1 rounded-lg border cursor-pointer transition ${
                  itemsPerPage === size
                    ? 'bg-[#bd3c70] text-white border-[#bd3c70]'
                    : 'bg-white/70 dark:bg-purple-950/50 border-pink-200 dark:border-purple-800'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* شبكة المنتجات المتجاوبة بالكامل */}
        <StaggerGrid
          keyId={`${selectedCategory}-${currentPage}-${searchQuery}`}
          className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-6"
        >
          {currentProducts.map((product) => {
            const saved = isInWishlist(product.id);

            return (
              <StaggerCard key={product.id} className="h-full">
                <Link
                  href={`/products/${product.id}`}
                  className="h-full bg-white/85 dark:bg-purple-950/40 border border-pink-100 dark:border-purple-900/50 rounded-2xl p-3 sm:p-4 shadow-lg backdrop-blur-md flex flex-col justify-between transition-colors duration-300 hover:border-pink-500/60 cursor-pointer group"
                >
                  <div>
                    <div className="relative w-full aspect-square sm:aspect-auto sm:h-52 rounded-xl overflow-hidden bg-white dark:bg-purple-900/20 mb-3 sm:mb-4 flex items-center justify-center p-3">
                      <img
                        src={product.thumbnail}
                        alt={product.title}
                        loading="lazy"
                        onError={() => {
                          setHiddenIds((prev) => ({
                            ...prev,
                            [product.id]: true,
                          }));
                        }}
                        className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
                      />

                      <button
                        type="button"
                        aria-label="Toggle wishlist"
                        onClick={(e) => {
                          e.preventDefault();
                          toggleWishlist(product);
                        }}
                        className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 dark:bg-purple-950/80 border border-pink-100 dark:border-purple-800 flex items-center justify-center shadow-sm hover:scale-110 transition cursor-pointer z-10"
                      >
                        <Heart
                          className={`w-4 h-4 ${
                            saved
                              ? 'fill-[#bd3c70] text-[#bd3c70]'
                              : 'text-[#5b1737] dark:text-pink-200'
                          }`}
                        />
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-1.5 flex-wrap">
                      <span className="text-[10px] sm:text-xs uppercase tracking-wider font-semibold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-pink-100 dark:bg-purple-900/60 text-pink-700 dark:text-pink-300">
                        {product.category.replace('_', ' ')}
                      </span>
                      <span className="text-[10px] sm:text-xs font-bold opacity-60 truncate max-w-[55%]">
                        {product.brand}
                      </span>
                    </div>

                    <h3 className="font-bold text-sm sm:text-lg mt-2 line-clamp-1 group-hover:text-pink-500 transition-colors">
                      {product.title}
                    </h3>
                    <p className="hidden sm:line-clamp-2 text-sm opacity-70 mt-1">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-pink-100 dark:border-purple-900/30 flex items-center justify-between gap-2">
                    <span className="text-base sm:text-xl font-black">
                      ${product.price.toFixed(2)}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        addToCart(product, true);
                      }}
                      className="px-3 sm:px-4 py-2 rounded-xl bg-[#bd3c70] hover:bg-[#b63369] text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-md transition-transform active:scale-95 cursor-pointer shrink-0"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      <span>Add</span>
                      <span className="hidden sm:inline">to Bag</span>
                    </button>
                  </div>
                </Link>
              </StaggerCard>
            );
          })}
        </StaggerGrid>

        {/* التنقل بين الصفحات */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 sm:gap-4 pt-6">
            <button
              type="button"
              onClick={() => {
                setCurrentPage((p) => Math.max(1, p - 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              disabled={currentPage === 1}
              className="px-4 sm:px-5 py-2.5 rounded-full bg-white dark:bg-purple-950/60 border border-pink-200 dark:border-purple-800 font-bold text-xs sm:text-sm disabled:opacity-40 hover:bg-pink-50 transition cursor-pointer"
            >
              ← Prev
            </button>

            <span className="text-xs sm:text-sm font-black px-2 sm:px-4">
              {currentPage} / {totalPages}
            </span>

            <button
              type="button"
              onClick={() => {
                setCurrentPage((p) => Math.min(totalPages, p + 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              disabled={currentPage === totalPages}
              className="px-4 sm:px-5 py-2.5 rounded-full bg-linear-to-r from-[#bd3c70] to-[#b63369] text-white font-bold text-xs sm:text-sm disabled:opacity-40 hover:opacity-90 transition shadow-md cursor-pointer"
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </main>
  );
}