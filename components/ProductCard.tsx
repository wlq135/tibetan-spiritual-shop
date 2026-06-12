'use client';

import Link from 'next/link';
import { useCart } from './CartContext';
import { ShoppingBag, Star } from 'lucide-react';
import type { Product } from '@/lib/products';

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-earth-100">
      {/* Image */}
      <Link href={`/products/${product.id}/`} className="relative block aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 bg-tibetan-red text-white text-xs font-bold px-3 py-1 rounded-full">
            {product.badge}
          </span>
        )}
        {product.originalPrice && (
          <span className="absolute top-3 right-3 bg-tibetan-gold text-tibetan-dark text-xs font-bold px-3 py-1 rounded-full">
            -{Math.round((1 - product.price / product.originalPrice) * 100)}%
          </span>
        )}

        {/* Quick add overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button
            onClick={(e) => {
              e.preventDefault();
              addItem({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
              });
            }}
            className="w-full bg-white/95 backdrop-blur text-tibetan-dark font-medium py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-tibetan-red hover:text-white transition-colors shadow-lg"
          >
            <ShoppingBag className="w-4 h-4" />
            Add to Bag
          </button>
        </div>
      </Link>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center gap-1 mb-2">
          <Star className="w-3.5 h-3.5 fill-tibetan-gold text-tibetan-gold" />
          <span className="text-xs text-earth-500">{product.energy}</span>
        </div>

        <Link href={`/products/${product.id}/`}>
          <h3 className="font-serif text-lg font-bold text-tibetan-dark mb-1 group-hover:text-tibetan-red transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-earth-500 mb-3 line-clamp-2">{product.tagline}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-tibetan-dark">
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-earth-400 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
          <span className="text-xs text-earth-400 uppercase tracking-wider">
            {product.category}
          </span>
        </div>
      </div>
    </div>
  );
}
