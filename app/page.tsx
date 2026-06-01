import { useEffect, useState } from 'react';

const SHOPIFY_STORE_DOMAIN = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN;
const SHOPIFY_STOREFRONT_ACCESS_TOKEN = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN;

interface Product {
  id: string;
  title: string;
  description: string;
  price: string;
  image: string;
}

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch('/api/shopify-products');
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        const data = await response.json();
        setProducts(data.products);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  return (
    <main className="max-w-5xl mx-auto px-8 py-16 bg-[#FAFAF7] min-h-screen font-sans text-[#1A1A1A]">
      <h1 className="text-5xl font-serif mb-12">bb125378T13 Curated Products</h1>
      {loading && <p>Loading products...</p>}
      {error && <p className="text-red-600">Error: {error}</p>}
      <ul className="space-y-12">
        {products.map(({ id, title, description, price, image }) => (
          <li key={id} className="flex flex-col md:flex-row md:space-x-10">
            <img src={image} alt={title} width={250} height={250} className="object-cover flex-shrink-0" />
            <div className="mt-4 md:mt-0">
              <h2 className="text-3xl font-serif">{title}</h2>
              <p className="mt-4 text-lg leading-relaxed max-w-xl">{description}</p>
              <p className="mt-6 text-xl font-semibold" style={{ color: '#C9A96E' }}>${price}</p>
            </div>
          </li>
        ))}
      </ul>
      <hr className="border-t border-gray-300 mt-16" />
      <footer className="mt-10 text-sm text-gray-600">© 2026 bb125378T13</footer>
    </main>
  );
}

export const metadata = {
  title: 'bb125378T13 Shop',
  description: 'Curated Shopify storefront integration with 3 products',
};
