export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  tags: string[];
  energy: string;
  chakra?: string;
  description: string;
  story: string;
  materials: string[];
  size: string;
  inStock: boolean;
  featured?: boolean;
  badge?: string;
}

export const products: Product[] = [
  {
    id: 'nine-eye-dzi-protection',
    name: 'Nine-Eye Dzi Protection Mala',
    tagline: 'Ancient shield of Tibetan wisdom',
    price: 48,
    originalPrice: 68,
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=600&fit=crop',
    category: 'Mala Beads',
    tags: ['bestseller', 'protection', 'dzi'],
    energy: 'Protection · Clarity · Fortune',
    chakra: 'Root & Crown',
    description: 'Hand-knotted with 108 authentic agate beads and a centerpiece Nine-Eye Dzi — the most revered talisman in Tibetan culture. Each bead carries the intention of protection and spiritual clarity.',
    story: 'The Nine-Eye Dzi is believed to gather the blessings of nine celestial guardians. Monks have worn this pattern for millennia to ward off negative energies and attract auspicious circumstances. Your mala is assembled during a waxing moon to amplify its protective field.',
    materials: ['Natural Tibetan agate', 'Nine-Eye Dzi bead', 'Waxed cord', 'Brass guru bead'],
    size: '6mm beads, 38cm loop (adjustable wrist wrap)',
    inStock: true,
    featured: true,
    badge: 'Bestseller',
  },
  {
    id: 'amethyst-serenity',
    name: 'Amethyst Serenity Bracelet',
    tagline: 'Calm your mind, awaken your intuition',
    price: 36,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=600&fit=crop',
    category: 'Crystal Healing',
    tags: ['calm', 'intuition', 'amethyst'],
    energy: 'Tranquility · Intuition · Spiritual Connection',
    chakra: 'Third Eye & Crown',
    description: 'Premium grade Amethyst beads with a handcrafted silver-tone lotus charm. Known as the "Stone of Meditation," Amethyst creates a bubble of tranquility around your energy field.',
    story: 'Sourced from the same high-altitude veins once reserved for Tibetan monasteries. Each bracelet is cleansed with sage smoke and charged under a full moon before packaging. Wear it during meditation or stressful moments to restore inner peace.',
    materials: ['Grade-A Amethyst', 'Silver-plated lotus charm', 'Elastic cord', 'Silk pouch'],
    size: '8mm beads, fits wrist 15-18cm',
    inStock: true,
    featured: true,
    badge: 'New',
  },
  {
    id: 'tiger-eye-courage',
    name: "Tiger's Eye Courage Stack",
    tagline: 'Grounded strength for bold action',
    price: 42,
    originalPrice: 55,
    image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&h=600&fit=crop',
    category: 'Crystal Healing',
    tags: ['confidence', 'grounding', 'tiger-eye'],
    energy: 'Confidence · Grounding · Willpower',
    chakra: 'Solar Plexus',
    description: 'A bold trio-stack featuring Tiger\'s Eye, Black Onyx, and Hematite. This combination creates an energetic anchor, keeping you centered and confident during challenging decisions.',
    story: 'Warriors of old carried Tiger\'s Eye into battle for its ability to sharpen focus and dissolve fear. Our Courage Stack channels that same primal energy into your daily life — boardrooms, creative pursuits, or personal breakthroughs.',
    materials: ["Tiger's Eye", 'Black Onyx', 'Hematite', 'Stainless steel spacers'],
    size: '8mm beads, set of 3 bracelets, fits wrist 16-19cm',
    inStock: true,
    featured: false,
  },
  {
    id: 'rose-quartz-love',
    name: 'Rose Quartz Heart Chakra Mala',
    tagline: 'Open your heart to infinite love',
    price: 39,
    image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=600&h=600&fit=crop',
    category: 'Mala Beads',
    tags: ['love', 'heart-chakra', 'rose-quartz'],
    energy: 'Love · Compassion · Emotional Healing',
    chakra: 'Heart',
    description: '108 hand-knotted Rose Quartz beads with a carved rose quartz heart guru bead. The soft pink vibration gently dissolves emotional walls and invites unconditional love.',
    story: 'Rose Quartz has been called the "Crystal of Unconditional Love" since ancient Egypt. Our Heart Chakra Mala is hand-knotted by artisans who chant the Metta (Loving-Kindness) sutra with each knot, infusing every bead with compassionate energy.',
    materials: ['Madagascar Rose Quartz', 'Carved heart guru bead', 'Silk tassel', 'Nylon cord'],
    size: '6mm beads, 42cm drop length',
    inStock: true,
    featured: true,
  },
  {
    id: 'obsidian-shield',
    name: 'Black Obsidian Energy Shield',
    tagline: 'Powerful psychic protection on your wrist',
    price: 32,
    image: 'https://images.unsplash.com/photo-1615655406736-b37c4fabf923?w=600&h=600&fit=crop',
    category: 'Crystal Healing',
    tags: ['protection', 'grounding', 'obsidian'],
    energy: 'Protection · Grounding · Truth Revealing',
    chakra: 'Root',
    description: 'Volcanic glass forged from Earth\'s core — Black Obsidian is the ultimate energy vacuum. Absorbs negativity from your aura and environment like a spiritual air purifier.',
    story: 'Aztec warriors polished Obsidian into mirrors to see through deception. Modern energy workers use it to clear electromagnetic pollution and psychic clutter. Each bracelet is buried in Himalayan salt for 24 hours before shipping to neutralize any residual energies.',
    materials: ['Mexican Black Obsidian', 'Lava stone accents', 'Strong elastic cord'],
    size: '10mm beads, fits wrist 15-19cm',
    inStock: true,
    featured: false,
  },
  {
    id: 'seven-chakra-balance',
    name: 'Seven Chakra Balance Set',
    tagline: 'Align your entire energy system',
    price: 58,
    originalPrice: 78,
    image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=600&h=600&fit=crop',
    category: 'Healing Sets',
    tags: ['chakra', 'balance', 'set'],
    energy: 'Balance · Alignment · Vitality',
    chakra: 'All Seven',
    description: 'A curated set of seven crystal bracelets, each attuned to one of your major chakras. Wear individually based on daily needs, or stack all seven for complete energetic harmony.',
    story: 'Based on the ancient Ayurvedic and Tibetan chakra systems. Each stone was selected for its specific vibrational frequency: Red Jasper (Root), Carnelian (Sacral), Citrine (Solar Plexus), Green Aventurine (Heart), Aquamarine (Throat), Lapis Lazuli (Third Eye), Amethyst (Crown).',
    materials: ['7 natural crystals', 'Elastic cord', 'Velvet storage box', 'Chakra guide card'],
    size: '8mm beads per bracelet, fits wrist 15-18cm',
    inStock: true,
    featured: true,
    badge: 'Popular',
  },
  {
    id: 'lapis-lazuli-wisdom',
    name: 'Lapis Lazuli Wisdom Mala',
    tagline: 'Tap into ancient knowledge and truth',
    price: 44,
    image: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=600&h=600&fit=crop',
    category: 'Mala Beads',
    tags: ['wisdom', 'truth', 'lapis'],
    energy: 'Wisdom · Truth · Communication',
    chakra: 'Third Eye & Throat',
    description: 'Deep blue Lapis Lazuli with golden pyrite flecks — the same stone used in King Tut\'s death mask. Enhances intellectual ability, stimulates the desire for knowledge, and aids the process of learning.',
    story: 'Tibetan Buddhists believe Lapis Lazuli brings inner peace and frees the mind from negative thought patterns. Our Wisdom Mala is traditionally hand-knotted with 108 beads, the sacred number representing the 108 human desires to overcome on the path to enlightenment.',
    materials: ['Afghan Lapis Lazuli', 'Gold-plated accents', 'Hand-knotted silk cord', 'Tibetan tassel'],
    size: '6mm beads, 40cm loop',
    inStock: true,
    featured: false,
  },
  {
    id: 'moonstone-intuition',
    name: 'Moonstone Goddess Bracelet',
    tagline: 'Feminine energy and new beginnings',
    price: 38,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=600&fit=crop',
    category: 'Crystal Healing',
    tags: ['feminine', 'intuition', 'moonstone'],
    energy: 'Intuition · New Beginnings · Feminine Power',
    chakra: 'Crown & Third Eye',
    description: 'Iridescent Rainbow Moonstone captures the mystical glow of moonlight. Known as the "Traveler\'s Stone" and the ultimate fertility crystal, it connects you to lunar cycles and inner goddess energy.',
    story: 'In India, Moonstone is considered sacred and believed to bring good fortune. It is often placed on the forehead during meditation to open the "inner eye." Each bracelet is charged under the light of the full moon to amplify its intuitive properties.',
    materials: ['Rainbow Moonstone', 'Sterling silver beads', 'Adjustable chain'],
    size: '6mm beads, 16-20cm adjustable',
    inStock: true,
    featured: false,
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export const categories = ['All', 'Mala Beads', 'Crystal Healing', 'Healing Sets'];
