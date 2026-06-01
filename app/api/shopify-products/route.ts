import { NextResponse } from 'next/server';

const SHOPIFY_STORE_DOMAIN = process.env.SHOPIFY_STORE_DOMAIN;
const SHOPIFY_ADMIN_ACCESS_TOKEN = process.env.SHOPIFY_ADMIN_ACCESS_TOKEN;

// Helper to create 3 products programmatically if not exists
async function createProducts() {
  const productsToCreate = [
    {
      title: 'Elegant Leather Wallet',
      description: 'Handcrafted leather wallet with multiple compartments and RFID protection.',
      price: '49.99',
      image:
        'https://cdn.shopify.com/s/files/1/0533/2089/files/Leather-Wallet-Luxury-Product.jpg?v=1612123456',
    },
    {
      title: 'Minimalist Stainless Steel Watch',
      description: 'Sleek, water-resistant stainless steel watch with a minimalist design.',
      price: '129.99',
      image:
        'https://cdn.shopify.com/s/files/1/0533/2089/files/Watch-Stainless-Steel-Modern.jpg?v=1612123456',
    },
    {
      title: 'Premium Bamboo Sunglasses',
      description: 'Eco-friendly bamboo sunglasses with polarized lenses for superior protection.',
      price: '79.99',
      image:
        'https://cdn.shopify.com/s/files/1/0533/2089/files/Bamboo-Sunglasses-Eco.jpg?v=1612123456',
    },
  ];

  // Fetch existing products to check for duplicates by title
  const fetchProductsRes = await fetch(`https://${SHOPIFY_STORE_DOMAIN}/admin/api/2026-04/products.json`, {
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Access-Token': SHOPIFY_ADMIN_ACCESS_TOKEN,
    },
  });

  const existingProducts = await fetchProductsRes.json();
  const existingTitles = existingProducts.products.map((p: any) => p.title);

  for (const product of productsToCreate) {
    if (!existingTitles.includes(product.title)) {
      // Create product
      const createRes = await fetch(`https://${SHOPIFY_STORE_DOMAIN}/admin/api/2026-04/products.json`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Access-Token': SHOPIFY_ADMIN_ACCESS_TOKEN,
        },
        body: JSON.stringify({
          product: {
            title: product.title,
            body_html: product.description,
            variants: [{ price: product.price }],
            images: [{ src: product.image }],
          },
        }),
      });

      if (!createRes.ok) {
        console.error('Failed to create product:', product.title);
      }
    }
  }
}

export async function GET() {
  try {
    await createProducts();

    // Fetch products again after creation
    const response = await fetch(`https://${SHOPIFY_STORE_DOMAIN}/admin/api/2026-04/products.json`, {
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Access-Token': SHOPIFY_ADMIN_ACCESS_TOKEN,
      },
    });

    if (!response.ok) {
      return NextResponse.json({ error: 'Failed to fetch products from Shopify' }, { status: 500 });
    }

    const data = await response.json();

    // Map products to client format
    const products = data.products.map((p: any) => ({
      id: p.id,
      title: p.title,
      description: p.body_html.replace(/<[^>]+>/g, ''),
      price: p.variants[0].price,
      image: p.images[0]?.src || '',
    }));

    return NextResponse.json({ products });
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
