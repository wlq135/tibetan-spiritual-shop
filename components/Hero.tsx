'use client';

import Link from 'next/link';
import { ArrowRight, Mountain } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-earth-100">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-tibetan-gold/10 text-tibetan-gold px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <Mountain className="w-4 h-4" />
              From the Himalayas to your soul
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-tibetan-dark leading-tight mb-6">
              Jewelry Infused with{' '}
              <span className="text-tibetan-red">Ancient Energy</span>
            </h1>
            <p className="text-earth-600 text-lg md:text-xl leading-relaxed mb-8 max-w-lg mx-auto md:mx-0">
              Handcrafted Tibetan mala beads and healing crystals, blessed with
              intention and delivered to your doorstep. Elevate your spiritual
              practice.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link
                href="/products/"
                className="inline-flex items-center justify-center gap-2 bg-tibetan-dark text-earth-50 px-8 py-3.5 rounded-lg font-medium hover:bg-tibetan-red transition-colors"
              >
                Explore Collection
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/about/"
                className="inline-flex items-center justify-center gap-2 border-2 border-earth-400 text-earth-700 px-8 py-3.5 rounded-lg font-medium hover:border-tibetan-red hover:text-tibetan-red transition-colors"
              >
                Our Story
              </Link>
            </div>

            {/* Trust badges */}
            <div className="mt-10 flex items-center gap-6 justify-center md:justify-start text-sm text-earth-500">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 bg-green-500 rounded-full" />
                Free worldwide shipping
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 bg-green-500 rounded-full" />
                Energy cleansed & blessed
              </span>
            </div>
          </div>

          {/* Image grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 mt-8">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=500&fit=crop"
                    alt="Tibetan mala beads"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="aspect-square rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop"
                    alt="Amethyst crystal"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
              <div className="space-y-4">
                <div className="aspect-square rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=400&h=400&fit=crop"
                    alt="Crystal healing"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=400&h=500&fit=crop"
                    alt="Rose quartz"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>

            {/* Floating card */}
            <div className="absolute -bottom-4 -left-4 md:-left-8 bg-white rounded-xl shadow-lg p-4 max-w-[200px]">
              <div className="flex items-center gap-3 mb-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full bg-earth-200 border-2 border-white flex items-center justify-center text-xs font-bold text-earth-600"
                    >
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <span className="text-sm font-bold text-tibetan-dark">2,400+</span>
              </div>
              <p className="text-xs text-earth-500">
                Souls awakened through our sacred jewelry
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
