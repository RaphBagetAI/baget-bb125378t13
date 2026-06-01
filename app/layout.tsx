import './globals.css';

export const metadata = {
  title: 'bb125378T13 Shop',
  description: 'Curated Shopify storefront integration with 3 products',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
