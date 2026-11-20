import realProducts from '@/data/real-products.json';

export interface Product {
  id: string;
  title: string;
  brand: string;
  price: number;
  description: string;
  category: string;
  thumbnail: string;
  images: string[];
  rating: number;
  stock: number;
  colors: string[];
}

export const INITIAL_REAL_PRODUCTS: Product[] = realProducts as Product[];

export async function getAllProducts(): Promise<Product[]> {
  return INITIAL_REAL_PRODUCTS;
}

export async function getProductById(id: string): Promise<Product | undefined> {
  const cleanId = String(id).trim();
  return INITIAL_REAL_PRODUCTS.find((p) => p.id === cleanId);
}