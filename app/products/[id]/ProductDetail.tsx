'use client';

import Link from 'next/link';
import { useCart } from '@/components/CartContext';
import CartDrawer from '@/components/CartDrawer';
import { products } from '@/lib/products';
import type { Product } from '@/lib/products';
import {
  ArrowLeft,
  ShoppingBag,
  Star,
  Check,
  Shield,
  Truck,
  Sparkles,
} from 'lucide-react';

export default function ProductDetail({ product }: { product: Product }) {
  const { addItem } = useCart();

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-earth-500 mb-8">
          <Link href="/" className="hover:text-tibetan-red">
            Home
          </Link>
          <span>/</span>
          <Link href="/products/" className="hover:text-tibetan-red">
            Shop
          </Link>
          <span>/</span>
          <span className="text-tibetan-dark font-medium">{product.name}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Image */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden bg-earth-100">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {product.badge && (
              <span className="absolute top-4 left-4 bg-tibetan-red text-white text-sm font-bold px-4 py-1.5 rounded-full">
                {product.badge}
              </span>
            )}
          </div>

          {/* Info */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Star className="w-4 h-4 fill-tibetan-gold text-tibetan-gold" />
              <span className="text-sm text-earth-500">{product.energy}</span>
            </div>

            <h1 className="font-serif text-3xl md:text-4xl font-bold text-tibetan-dark mb-2">
              {product.name}
            </h1>
            <p className="text-lg text-earth-500 mb-6">{product.tagline}</p>

            <div className="flex items-baseline gap-3 mb-8">
              <span className="text-3xl font-bold text-tibetan-dark">
                ${product.price}
              </span>
              {product.originalPrice && (
                <span className="text-xl text-earth-400 line-through">
                  ${product.originalPrice}
                </span>
              )}
              {product.originalPrice && (
                <span className="text-sm bg-tibetan-gold/10 text-tibetan-gold font-medium px-3 py-1 rounded-full">
                  Save ${product.originalPrice - product.price}
                </span>
              )}
            </div>

            {/* Quick benefits */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="text-center p-3 bg-earth-50 rounded-xl">
                <Shield className="w-5 h-5 text-tibetan-red mx-auto mb-1" />
                <span className="text-xs text-earth-600">Energy Cleansed</span>
              </div>
              <div className="text-center p-3 bg-earth-50 rounded-xl">
                <Truck className="w-5 h-5 text-tibetan-red mx-auto mb-1" />
                <span className="text-xs text-earth-600">Free Shipping</span>
              </div>
              <div className="text-center p-3 bg-earth-50 rounded-xl">
                <Sparkles className="w-5 h-5 text-tibetan-red mx-auto mb-1" />
                <span className="text-xs text-earth-600">Blessed</span>
              </div>
            </div>

            {/* Add to cart */}
            <button
              onClick={() =>
                addItem({
                  id: product.id,
                  name: product.name,
                  price: product.price,
                  image: product.image,
                })
              }
              className="w-full bg-tibetan-dark text-earth-50 py-4 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-tibetan-red transition-colors mb-4"
            >
              <ShoppingBag className="w-5 h-5" />
              Add to Bag — ${product.price}
            </button>

            {product.inStock ? (
              <p className="text-center text-sm text-green-600 flex items-center justify-center gap-1">
                <Check className="w-4 h-4" />
                In stock — ships within 24 hours
              </p>
            ) : (
              <p className="text-center text-sm text-earth-500">Out of stock</p>
            )}

            {/* Details tabs */}
            <div className="mt-10 space-y-6">
              <div>
                <h3 className="font-serif font-bold text-tibetan-dark mb-2">
                  The Story
                </h3>
                <p className="text-earth-600 leading-relaxed text-sm">
                  {product.story}
                </p>
              </div>

              <div>
                <h3 className="font-serif font-bold text-tibetan-dark mb-2">
                  Description
                </h3>
                <p className="text-earth-600 leading-relaxed text-sm">
                  {product.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="font-serif font-bold text-tibetan-dark mb-2">
                    Materials
                  </h3>
                  <ul className="space-y-1">
                    {product.materials.map((m) => (
                      <li
                        key={m}
                        className="text-sm text-earth-600 flex items-center gap-1.5"
                      >
                        <Check className="w-3.5 h-3.5 text-tibetan-gold" />
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-serif font-bold text-tibetan-dark mb-2">
                    Details
                  </h3>
                  <div className="space-y-2 text-sm text-earth-600">
                    <p>
                      <span className="text-earth-400">Size:</span> {product.size}
                    </p>
                    {product.chakra && (
                      <p>
                        <span className="text-earth-400">Chakra:</span>{' '}
                        {product.chakra}
                      </p>
                    )}
                    <p>
                      <span className="text-earth-400">Category:</span>{' '}
                      {product.category}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="border-t border-earth-200 pt-12">
            <h2 className="font-serif text-2xl font-bold text-tibetan-dark mb-6">
              You May Also Feel Drawn To
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((p) => (
                <div
                  key={p.id}
                  className="bg-white rounded-xl overflow-hidden border border-earth-100 hover:shadow-lg transition-shadow"
                >
                  <Link
                    href={`/products/${p.id}/`}
                    className="block aspect-square overflow-hidden"
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform"
                    />
                  </Link>
                  <div className="p-4">
                    <Link href={`/products/${p.id}/`}>
                      <h3 className="font-serif font-bold text-tibetan-dark hover:text-tibetan-red transition-colors">
                        {p.name}
                      </h3>
                    </Link>
                    <p className="text-tibetan-red font-bold mt-1">${p.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <CartDrawer />
    </>
  );
}
