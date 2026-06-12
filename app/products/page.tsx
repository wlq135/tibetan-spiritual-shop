'use client';

import { useState } from 'react';
import ProductCard from '@/components/ProductCard';
import CartDrawer from '@/components/CartDrawer';
import { products, categories } from '@/lib/products';
import { SlidersHorizontal } from 'lucide-react';

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Header */}
      <div className="bg-earth-100 border-b border-earth-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-tibetan-dark mb-3">
            Sacred Collection
          </h1>
          <p className="text-earth-600 max-w-xl">
            Explore our curated selection of Tibetan mala beads, healing
            crystals, and spiritual tools — each piece cleansed, blessed, and
            ready to support your journey.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <SlidersHorizontal className="w-4 h-4 text-earth-500 mr-1" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? 'bg-tibetan-dark text-earth-50'
                  : 'bg-white text-earth-600 border border-earth-200 hover:border-tibetan-red hover:text-tibetan-red'
              }`}
            >
              {cat}
            </button>
          ))}
          <span className="ml-auto text-sm text-earth-500">
            {filtered.length} piece{filtered.length !== 1 ? 's' : ''}
          </span>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-earth-500">No products found in this category.</p>
          </div>
        )}
      </div>

      <CartDrawer />
    </>
  );
}
