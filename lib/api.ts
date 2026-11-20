// تعريف شكل بيانات المنتج الموحد للمتجر كله
export interface Product {
  id: string;
  title: string;
  brand: string;
  price: number;
  description: string;
  category: string;
  thumbnail: string;
  rating: number;
  stock: number;
  colors: string[];
}

// أشهر البراندات العالمية اللي هنفلتر بيها عشان نضمن جودة الصور والبيانات
const ALLOWED_BRANDS = [
  'dior',
  'nyx',
  'maybelline',
  "l'oreal",
  'smashbox',
  'covergirl',
  'revlon',
];

// دالة جلب وتنقية كل المنتجات (مصدر البيانات الوحيد)
export async function getAllProducts(): Promise<Product[]> {
  try {
    const res = await fetch(
      'https://makeup-api.herokuapp.com/api/v1/products.json',
      {
        // حفظ النسخة في كاش السيرفر لمدة 24 ساعة لسرعة فائقة
        next: { revalidate: 86400 },
      }
    );

    if (!res.ok) {
      throw new Error('Failed to fetch from Makeup API');
    }

    const rawData = await res.json();

    const cleanProducts: Product[] = rawData
      .filter((item: any) => {
        const brand = (item.brand || '').toLowerCase().trim();
        const price = Number(item.price);
        const hasValidImage =
          typeof item.image_link === 'string' &&
          item.image_link.startsWith('http');

        return (
          ALLOWED_BRANDS.includes(brand) &&
          price > 0 &&
          Boolean(item.name) &&
          Boolean(item.product_type) &&
          hasValidImage
        );
      })
      // نكتفي بأول 150 منتج نضيف عشان سرعة التصفح والرامات
      .slice(0, 150)
      .map((item: any) => ({
        id: String(item.id),
        title: item.name.trim(),
        brand: item.brand
          ? item.brand.charAt(0).toUpperCase() + item.brand.slice(1)
          : 'Pixie Glow',
        price: Number(Number(item.price).toFixed(2)),
        description: item.description
          ? item.description.replace(/<[^>]*>?/gm, '').trim()
          : 'Luxury high-pigment cosmetic formula designed for long-lasting radiance.',
        category: item.product_type.toLowerCase().trim(),
        // تحويل أي رابط صورة غير آمن إلى https
        thumbnail: item.image_link.replace(/^http:\/\//i, 'https://'),
        rating: item.rating ? Number(item.rating) : 4.8,
        stock: 25,
        // استخراج درجات الألوان الحقيقية (Hex) لاستخدامها في عارض الـ 3D
        colors: Array.isArray(item.product_colors)
          ? item.product_colors
              .map((c: any) => c.hex_value)
              .filter(Boolean)
          : [],
      }));

    return cleanProducts;
  } catch (error) {
    console.error('Error fetching Makeup API:', error);
    return [];
  }
}

// دالة جلب منتج واحد بالـ ID (تقرأ من نفس القائمة الموحدة)
export async function getProductById(id: string): Promise<Product | undefined> {
  const products = await getAllProducts();
  return products.find((product) => product.id === String(id));
}