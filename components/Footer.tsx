import Link from 'next/link';
import { Sparkles, Mail, MapPin, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-tibetan-dark text-earth-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-tibetan-gold" />
              <span className="font-serif text-lg font-bold text-earth-50">
                Sacred Tibet
              </span>
            </Link>
            <p className="text-sm text-earth-400 leading-relaxed mb-4">
              Handcrafted spiritual jewelry infused with Himalayan energy. Every
              piece tells a story of ancient wisdom.
            </p>
            <div className="flex items-center gap-2 text-xs text-earth-500">
              <MapPin className="w-3.5 h-3.5" />
              Blessed in the Himalayas, shipped worldwide
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-serif font-bold text-earth-50 mb-4">Shop</h4>
            <ul className="space-y-2.5 text-sm">
              {['Mala Beads', 'Crystal Healing', 'Healing Sets', 'New Arrivals', 'Bestsellers'].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href="/products/"
                      className="text-earth-400 hover:text-tibetan-gold transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-serif font-bold text-earth-50 mb-4">Support</h4>
            <ul className="space-y-2.5 text-sm">
              {['Shipping Info', 'Energy Cleansing Guide', 'Size Guide', 'FAQ', 'Contact Us'].map(
                (item) => (
                  <li key={item}>
                    <span className="text-earth-400 hover:text-tibetan-gold transition-colors cursor-pointer">
                      {item}
                    </span>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif font-bold text-earth-50 mb-4">
              Join the Circle
            </h4>
            <p className="text-sm text-earth-400 mb-4">
              Receive moon phase updates, energy tips, and exclusive blessings.
            </p>
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-earth-500" />
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full bg-earth-800 border border-earth-700 rounded-lg pl-10 pr-4 py-2.5 text-sm text-earth-100 placeholder:text-earth-500 focus:outline-none focus:border-tibetan-gold"
                />
              </div>
              <button className="bg-tibetan-gold text-tibetan-dark font-medium px-4 py-2.5 rounded-lg text-sm hover:bg-tibetan-gold/90 transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-earth-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-earth-500">
          <p>© 2025 Sacred Tibet. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-tibetan-red fill-tibetan-red" /> and sacred intention
          </p>
        </div>
      </div>
    </footer>
  );
}
