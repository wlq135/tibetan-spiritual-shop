import { Mountain, Heart, Globe, HandHeart } from 'lucide-react';

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <div className="relative bg-tibetan-dark text-earth-100 py-20 md:py-28">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1400&h=600&fit=crop"
            alt="Himalayas"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            Our Sacred Story
          </h1>
          <p className="text-lg md:text-xl text-earth-300 max-w-2xl mx-auto leading-relaxed">
            Bridging ancient Himalayan wisdom with the modern spiritual seeker.
            Every piece we create is a portal to deeper consciousness.
          </p>
        </div>
      </div>

      {/* Mission */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-tibetan-red text-sm font-medium uppercase tracking-wider">
                Our Mission
              </span>
              <h2 className="font-serif text-3xl font-bold text-tibetan-dark mt-2 mb-6">
                Preserving Sacred Craft for Modern Souls
              </h2>
              <div className="space-y-4 text-earth-600 leading-relaxed">
                <p>
                  Sacred Tibet was born from a simple conviction: the ancient
                  spiritual technologies of the Himalayas should be accessible to
                  everyone seeking deeper meaning in their lives.
                </p>
                <p>
                  We work directly with Tibetan artisans, crystal miners, and
                  monastic craftspeople to create jewelry that is not merely
                  decorative, but functional — tools for meditation, energy work,
                  and personal transformation.
                </p>
                <p>
                  Every mala is hand-knotted with intention. Every crystal is
                  cleansed and charged. Every package carries a blessing. This is
                  not commerce as usual — this is sacred commerce.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 mt-8">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=400&h=500&fit=crop"
                    alt="Craftsmanship"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=500&fit=crop"
                    alt="Mala beads"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-earth-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-serif text-3xl font-bold text-tibetan-dark mb-3">
              What We Stand For
            </h2>
            <p className="text-earth-500 max-w-xl mx-auto">
              Four pillars guide every decision we make — from sourcing to
              shipping, from design to blessing.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: HandHeart,
                title: 'Artisan Partnership',
                desc: 'We pay our craftspeople 2-3x fair-trade wages and invest 5% of profits back into their communities. No factories. No mass production. Only human hands and conscious intention.',
              },
              {
                icon: Globe,
                title: 'Ethical Sourcing',
                desc: 'Our crystals come from small-family mines with environmental restoration commitments. Our Dzi beads are sourced from heritage collections, never artificially manufactured.',
              },
              {
                icon: Heart,
                title: 'Energetic Integrity',
                desc: 'Every piece undergoes a three-step energetic preparation: salt cleansing, sage purification, and moonlight charging. We document this process so you know exactly what you are receiving.',
              },
              {
                icon: Mountain,
                title: 'Cultural Respect',
                desc: 'We never claim "authentic monk blessing" or fake provenance. We are transparent about origin, process, and inspiration — honoring the traditions that inspire us without appropriating them.',
              },
            ].map((v) => (
              <div
                key={v.title}
                className="bg-white rounded-2xl p-8 border border-earth-100"
              >
                <div className="w-12 h-12 bg-tibetan-red/10 rounded-xl flex items-center justify-center mb-5">
                  <v.icon className="w-6 h-6 text-tibetan-red" />
                </div>
                <h3 className="font-serif text-xl font-bold text-tibetan-dark mb-3">
                  {v.title}
                </h3>
                <p className="text-earth-600 leading-relaxed text-sm">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-serif text-3xl font-bold text-tibetan-dark mb-3">
              From Mountain to Your Wrist
            </h2>
            <p className="text-earth-500">
              The journey of every Sacred Tibet piece
            </p>
          </div>

          <div className="space-y-12 relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-earth-200 hidden md:block" />

            {[
              {
                step: '01',
                title: 'Ethical Sourcing',
                desc: 'We travel to Tibetan regions, Indian gem markets, and Nepalese artisan villages to find materials with authentic energy and ethical provenance.',
              },
              {
                step: '02',
                title: 'Artisan Crafting',
                desc: 'Master craftspeople hand-knot each mala, carve each bead, and assemble each bracelet using techniques passed down through generations.',
              },
              {
                step: '03',
                title: 'Energy Cleansing',
                desc: 'Every piece is buried in Himalayan salt for 24 hours, smudged with white sage, and charged under the light of the full moon.',
              },
              {
                step: '04',
                title: 'Intention Setting',
                desc: 'Before packaging, a meditation practitioner holds the piece and infuses it with a specific blessing aligned with its energetic properties.',
              },
              {
                step: '05',
                title: 'Sacred Packaging',
                desc: 'Your jewelry arrives in a hand-stamped cotton pouch with a card explaining its story, energy, and suggested practice. No plastic. No waste.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="flex gap-6 md:gap-10 items-start relative"
              >
                <div className="w-16 h-16 bg-tibetan-dark text-tibetan-gold rounded-full flex items-center justify-center font-serif font-bold text-lg shrink-0 z-10">
                  {item.step}
                </div>
                <div className="pt-2">
                  <h3 className="font-serif text-xl font-bold text-tibetan-dark mb-2">
                    {item.title}
                  </h3>
                  <p className="text-earth-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-earth-100">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl font-bold text-tibetan-dark mb-4">
            Ready to Begin Your Journey?
          </h2>
          <p className="text-earth-600 mb-8 leading-relaxed">
            Every spiritual path begins with a single step — or a single bead.
            Explore our collection and find the piece that resonates with your
            soul\'s current frequency.
          </p>
          <a
            href="/products/"
            className="inline-flex items-center gap-2 bg-tibetan-dark text-earth-50 px-8 py-3.5 rounded-lg font-medium hover:bg-tibetan-red transition-colors"
          >
            Explore the Collection
          </a>
        </div>
      </section>
    </>
  );
}
