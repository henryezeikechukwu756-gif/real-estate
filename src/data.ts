import { Property, GalleryItem, Testimonial, FaqItem } from './types';

export const PROPERTIES: Property[] = [
  {
    id: 'prop-1',
    title: 'The Amber Oasis Manor',
    price: 1500000,
    location: 'Beverly Hills, California',
    bedrooms: 4,
    bathrooms: 2,
    area: 3250,
    type: 'Villa',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'A masterpiece of modern design, this luxurious villa features a spacious layout, state-of-the-art chef\'s kitchen, and a magnificent outdoor living area. Floor-to-ceiling windows bathe the home in warm California sunlight, highlighting the exquisite marble finishes and soaring ceilings. This is the main featured residence from our elite collection.',
    featured: true
  },
  {
    id: 'prop-2',
    title: 'Lumina Skyline Penthouse',
    price: 3200000,
    location: 'Manhattan, New York',
    bedrooms: 3,
    bathrooms: 3,
    area: 2800,
    type: 'Penthouse',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Perched high above Manhattan, this triplex penthouse offers panoramic skyline views. Equipped with standard-defining luxury automation, dynamic climate control, and a private wraparound terrace perfect for entertaining the city\'s elite.',
    featured: true
  },
  {
    id: 'prop-3',
    title: 'The Obsidian Waterfront Villa',
    price: 2400000,
    location: 'Miami, Florida',
    bedrooms: 5,
    bathrooms: 4.5,
    area: 4500,
    type: 'Villa',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Immerse yourself in pure coastal opulence. This waterfront estate merges indoor elegance with tropical outdoor living, boasting an infinity edge pool, private dock, and stunning modern lines that define Miami architectural mastery.',
    featured: true
  },
  {
    id: 'prop-4',
    title: 'The Grandview Estate',
    price: 8900000,
    location: 'Los Angeles, California',
    bedrooms: 7,
    bathrooms: 8,
    area: 10200,
    type: 'Mansion',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'An architectural marvel carved into the hillside of LA, providing unmatched 360-degree canyon and city lights views. Features multiple private wings, a full-size wellness spa, private cinema, and climate-controlled gallery garage.',
    featured: false
  },
  {
    id: 'prop-5',
    title: 'Apex Urban Apartment',
    price: 850000,
    location: 'Chicago, Illinois',
    bedrooms: 2,
    bathrooms: 2,
    area: 1400,
    type: 'Apartment',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'A stylish and sleek industrial-chic flat situated in the heart of Chicago. Characterized by high concrete ceilings, exposed brickwork, black iron accents, and floor-to-ceiling modern steel framed windows.',
    featured: false
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Architectural Symmetry',
    category: 'Exterior',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    description: 'Sunset perspective emphasizing clean modern geometry and premium glass facades.'
  },
  {
    id: 'gal-2',
    title: 'Epicurean Kitchen',
    category: 'Interior',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
    description: 'Gourmet kitchen fitted with custom dark oak cabinetry, marble surfaces, and high-end brass fixtures.'
  },
  {
    id: 'gal-3',
    title: 'Infinity Edge Lounge',
    category: 'Outdoor',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
    description: 'Bespoke poolside terrace designed for pure luxury relaxation under California palms.'
  },
  {
    id: 'gal-4',
    title: 'Master Oasis Suite',
    category: 'Interior',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
    description: 'Plush master bedroom styled with organic textures, soft indirect lighting, and custom wool carpeting.'
  },
  {
    id: 'gal-5',
    title: 'Sculpted Spa Bath',
    category: 'Interior',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
    description: 'Rejuvenating bathroom centered around a monolithic freestanding stone tub and dual rainfall showers.'
  },
  {
    id: 'gal-6',
    title: 'Twilight Facade',
    category: 'Exterior',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
    description: 'Beautiful warm landscape lights radiating modern warmth across concrete architectural tiers.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Alexandra Vance',
    role: 'Managing Partner',
    company: 'Vance Capital',
    content: 'Our acquisition of the Obsidian Waterfront Villa was entirely seamless. The team conducted themselves with absolute discretion and professional efficiency. Truly a bespoke real estate experience that respects your time and demands excellence.',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80',
    rating: 5
  },
  {
    id: 'test-2',
    name: 'Marcus Thorne',
    role: 'Principal Architect',
    company: 'Thorne & Partners',
    content: 'As an architect, I am incredibly discerning when it comes to structural finishes and spatial planning. Their collection of properties represents the pinnacle of modern architecture and luxury design. Every home is a literal work of art.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
    rating: 5
  },
  {
    id: 'test-3',
    name: 'Elizabeth Sterling',
    role: 'Art Collector & Philanthropist',
    content: 'Finding a property that supports both grand-scale entertaining and quiet privacy is rare. Real Estate curated three perfect options within days. Their agents have unmatched market intelligence and localized authority.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
    rating: 5
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How do I arrange a private, off-market property viewing?',
    answer: 'To ensure complete privacy and security, viewings for our luxury properties are scheduled exclusively by appointment. You can initiate a booking via our Contact form, WhatsApp, or by calling our elite client concierge directly at 00 123 456 789. We require verification of intent and matching credentials for ultra-high-net-worth properties.'
  },
  {
    id: 'faq-2',
    question: 'Do you offer international buyer representation and translation services?',
    answer: 'Yes, we represent a vast portfolio of international clients. Our agents speak multiple languages (including Mandarin, Spanish, Arabic, and French) and we work alongside elite legal counsel to handle cross-border tax compliance, wire transfers, and localized closing regulations.'
  },
  {
    id: 'faq-3',
    question: 'What is your process for listing and marketing a luxury estate?',
    answer: 'We deploy a highly customized marketing suite for every listing. This includes ultra-high-definition cinematographic drone tours, professional editorial photography, custom branding, off-market networking with private databases, and targeted digital exposure reaching qualified luxury buyers globally.'
  },
  {
    id: 'faq-4',
    question: 'Are there options for financing luxury homes through your agency?',
    answer: 'While many transactions occur via cash capital transfers, we maintain exclusive partnerships with premier private banks and specialized mortgage brokers who offer bespoke, high-value asset lending solutions tailored to complex wealth portfolios.'
  }
];
