import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/components/CartContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Sacred Tibet — Healing Energy Jewelry',
  description: 'Handcrafted Tibetan spiritual jewelry infused with ancient energy blessings. Mala beads, healing crystals, and sacred amulets for your spiritual journey.',
  keywords: 'tibetan jewelry, mala beads, healing crystals, spiritual bracelet, energy jewelry, chakra stones',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
