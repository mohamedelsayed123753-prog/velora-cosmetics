import { create } from 'zustand'
import { Product } from '@/types/product'

interface ProductStore {
  selectedProduct: Product | null
  setSelectedProduct: (product: Product | null) => void
}

export const useProductStore = create<ProductStore>((set) => ({
  selectedProduct: null, // مبدئياً مفيش منتج مختار
  setSelectedProduct: (product) => set({ selectedProduct: product }),
}))