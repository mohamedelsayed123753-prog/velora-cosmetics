import { Product, ProductsResponse } from '@/types/product'

const BASE_URL = 'https://dummyjson.com'

// بيانات احتياطية مضمونة لمنتجات Pixie Glow لتظهر فوراً
const FALLBACK_PRODUCTS: Product[] = [
  {
    id: 1,
    title: 'Essence Mascara Lash Princess',
    description: 'The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects.',
    price: 9.99,
    rating: 4.94,
    stock: 15,
    brand: 'Essence',
    category: 'beauty',
    thumbnail: 'https://cdn.dummyjson.com/products/images/beauty/Essence%20Mascara%20Lash%20Princess/thumbnail.png',
    images: ['https://cdn.dummyjson.com/products/images/beauty/Essence%20Mascara%20Lash%20Princess/1.png']
  },
  {
    id: 2,
    title: 'Eyeshadow Palette with Mirror',
    description: 'The Eyeshadow Palette with Mirror offers a versatile range of shades for creating stunning eye looks.',
    price: 19.99,
    rating: 3.28,
    stock: 44,
    brand: 'Glamour Beauty',
    category: 'beauty',
    thumbnail: 'https://cdn.dummyjson.com/products/images/beauty/Eyeshadow%20Palette%20with%20Mirror/thumbnail.png',
    images: ['https://cdn.dummyjson.com/products/images/beauty/Eyeshadow%20Palette%20with%20Mirror/1.png']
  },
  {
    id: 3,
    title: 'Powder Canister',
    description: 'The Powder Canister is a finely milled setting powder designed to set makeup and control shine.',
    price: 14.99,
    rating: 3.82,
    stock: 59,
    brand: 'Velvet Touch',
    category: 'beauty',
    thumbnail: 'https://cdn.dummyjson.com/products/images/beauty/Powder%20Canister/thumbnail.png',
    images: ['https://cdn.dummyjson.com/products/images/beauty/Powder%20Canister/1.png']
  },
  {
    id: 4,
    title: 'Red Lipstick',
    description: 'The Red Lipstick is a classic and bold lip color with a smooth and creamy application.',
    price: 12.99,
    rating: 2.51,
    stock: 68,
    brand: 'Chic Cosmetics',
    category: 'beauty',
    thumbnail: 'https://cdn.dummyjson.com/products/images/beauty/Red%20Lipstick/thumbnail.png',
    images: ['https://cdn.dummyjson.com/products/images/beauty/Red%20Lipstick/1.png']
  },
  {
    id: 5,
    title: 'Calm Serenity Skin Balm',
    description: 'Nourishing organic skin care balm for ultimate hydration and glowing texture.',
    price: 24.99,
    rating: 4.8,
    stock: 30,
    brand: 'Pixie Glow Organic',
    category: 'skin-care',
    thumbnail: 'https://cdn.dummyjson.com/products/images/beauty/Powder%20Canister/thumbnail.png',
    images: ['https://cdn.dummyjson.com/products/images/beauty/Powder%20Canister/1.png']
  },
  {
    id: 6,
    title: 'Hydrating Face Serum',
    description: 'Advanced vitamin C and hyaluronic acid serum for radiant, youthful skin.',
    price: 29.99,
    rating: 4.9,
    stock: 25,
    brand: 'Glow Lab',
    category: 'skin-care',
    thumbnail: 'https://cdn.dummyjson.com/products/images/beauty/Eyeshadow%20Palette%20with%20Mirror/thumbnail.png',
    images: ['https://cdn.dummyjson.com/products/images/beauty/Eyeshadow%20Palette%20with%20Mirror/1.png']
  }
]

export async function getBeautyProducts(): Promise<Product[]> {
  try {
    const res = await fetch(`${BASE_URL}/products?limit=12`, {
      cache: 'no-store',
    })
    if (!res.ok) throw new Error('Failed to fetch')
    const data: ProductsResponse = await res.json()
    if (data.products && data.products.length > 0) {
      return data.products
    }
    return FALLBACK_PRODUCTS
  } catch (error) {
    console.warn('API error, falling back to local cosmetic data:', error)
    return FALLBACK_PRODUCTS
  }
}

export async function getSkinCareProducts(): Promise<Product[]> {
  try {
    const res = await fetch(`${BASE_URL}/products?limit=6&skip=12`, {
      cache: 'no-store',
    })
    if (!res.ok) throw new Error('Failed to fetch')
    const data: ProductsResponse = await res.json()
    if (data.products && data.products.length > 0) {
      return data.products
    }
    return FALLBACK_PRODUCTS.slice(3, 6)
  } catch (error) {
    return FALLBACK_PRODUCTS.slice(3, 6)
  }
}

export async function getProductById(id: string | number): Promise<Product | null> {
  try {
    const res = await fetch(`${BASE_URL}/products/${id}`, {
      cache: 'no-store',
    })
    if (!res.ok) {
      const found = FALLBACK_PRODUCTS.find((p) => p.id === Number(id))
      return found || null
    }
    const product: Product = await res.json()
    return product
  } catch (error) {
    const found = FALLBACK_PRODUCTS.find((p) => p.id === Number(id))
    if (found) return found
    console.warn('Product API error:', error)
    return null
  }
}