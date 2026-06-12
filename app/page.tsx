import Hero from '@/components/Hero';
import ProductCard from '@/components/ProductCard';
import CartDrawer from '@/components/CartDrawer';
import { getFeaturedProducts } from '@/lib/products';
import { Sparkles, Shield, Truck, Leaf } from 'lucide-react';

export default function HomePage() {
  const featured = getFeaturedProducts();

  const values = [
    {
      icon: Shield,
      title: 'Energy Cleansed',
      desc: 'Every piece is purified with sage and charged under moonlight before shipping.',
    },
    {
      icon: Leaf,
      title: 'Ethically Sourced',
      desc: 'We partner directly with Tibetan artisans and fair-trade crystal miners.',
    },
    {
      icon: Truck,
      title: 'Free Global Shipping',
      desc: 'Sacred energy knows no borders. Free delivery on all orders over $35.',
    },
    {
      icon: Sparkles,
      title: 'Intention Infused',
      desc: 'Each knot is tied with a mantra, embedding your jewelry with living blessing.',
    },
  ];

  return (
    <>
      <Hero />

      {/* Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v) => (
              <div key={v.title} className="text-center">
                <div className="w-12 h-12 bg-earth-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-6 h-6 text-tibetan-red" />
                </div>
                <h3 className="font-serif font-bold text-tibetan-dark mb-2">
                  {v.title}
                </h3>
                <p className="text-sm text-earth-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-earth-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-tibetan-red text-sm font-medium uppercase tracking-wider">
              Curated for You
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-tibetan-dark mt-2 mb-4">
              Featured Sacred Pieces
            </h2>
            <p className="text-earth-500 max-w-xl mx-auto">
              Each item in our collection is chosen for its unique vibrational
              properties and artisanal craftsmanship.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="/products/"
              className="inline-flex items-center gap-2 border-2 border-tibetan-dark text-tibetan-dark px-8 py-3 rounded-lg font-medium hover:bg-tibetan-dark hover:text-earth-50 transition-colors"
            >
              View All Products
            </a>
          </div>
        </div>
      </section>

      {/* Story Banner */}
      <section className="py-20 bg-tibetan-dark text-earth-100 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200&h=600&fit=crop"
            alt="Himalayas"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-3xl mx-auto px-4 text-center relative">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
            More Than Jewelry — A Spiritual Tool
          </h2>
          <p className="text-lg text-earth-300 leading-relaxed mb-8">
            For thousands of years, Tibetan monks have used mala beads to count
            mantras during meditation. Each of our pieces carries that same
            sacred intention — a tangible reminder of your spiritual path,
            designed to support your practice and elevate your daily energy.
          </p>
          <a
            href="/about/"
            className="inline-flex items-center gap-2 bg-tibetan-gold text-tibetan-dark px-8 py-3 rounded-lg font-medium hover:bg-tibetan-gold/90 transition-colors"
          >
            Discover Our Story
          </a>
        </div>
      </section>

      <CartDrawer />
    </>
  );
}
