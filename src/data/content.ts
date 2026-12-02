import { Article, Category, HeroSlide, LookbookFrame, Testimonial } from '../types';

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    title: 'Oatmeal Tailoring',
    subtitle: 'Menswear Capsule 01',
    priceLabel: 'Capsule from $210',
    image: '/src/assets/images/chicx_men_tailoring_1796156300748.jpg',
    imageClass: 'object-top',
    productSlug: 'oatmeal-architectural-overcoat',
  },
  {
    id: 'slide-2',
    title: 'Terracotta Form',
    subtitle: 'Sculpted Suiting',
    priceLabel: 'Capsule from $240',
    image: '/src/assets/images/chicx_women_terracotta_1796156302960.jpg',
    imageClass: 'object-top',
    productSlug: 'terracotta-sculpted-blazer',
  },
  {
    id: 'slide-3',
    title: 'Obsidian & Sienna',
    subtitle: 'Spring Editorial',
    priceLabel: 'Price for all $400/mo',
    image: '/src/assets/images/chicx_hero_center_1796156299725.jpg',
    imageClass: 'object-top',
    productSlug: 'obsidian-wool-trench-coat',
  },
  {
    id: 'slide-4',
    title: 'Streetwear Archive',
    subtitle: 'Leather & Technical',
    priceLabel: 'Capsule from $175',
    image: '/src/assets/images/chicx_streetwear_outerwear_1796156302623.jpg',
    imageClass: 'object-top',
    productSlug: 'distressed-leather-flight-bomber',
  },
  {
    id: 'slide-5',
    title: 'Monolith Objects',
    subtitle: 'Bags & Footwear',
    priceLabel: 'Objects from $195',
    image: '/src/assets/images/chicx_accessories_editorial_1796156302751.jpg',
    imageClass: 'object-center',
    productSlug: 'monolith-top-handle-tote',
  },
];

export const BRAND_PARTNERS = [
  'CHICX ATELIER',
  'KURO STUDIO',
  'VAELOR MILANO',
  'SOLSTICE LAB',
  'NOIR FORM',
  'ATELIER SORA',
  'MONOLITH PARIS',
  'VERONA OPTICS',
];

export const FEATURED_CATEGORIES: Array<{
  name: Category;
  count: string;
  tagline: string;
  image: string;
  imageClass?: string;
}> = [
  {
    name: 'Men',
    count: '8 Pieces',
    tagline: 'Architectural coats & relaxed tailoring',
    image: '/src/assets/images/chicx_men_tailoring_1796156300748.jpg',
    imageClass: 'object-top',
  },
  {
    name: 'Women',
    count: '6 Pieces',
    tagline: 'Sculpted blazers & fluid silhouettes',
    image: '/src/assets/images/chicx_women_terracotta_1796156302960.jpg',
    imageClass: 'object-top',
  },
  {
    name: 'Accessories',
    count: '5 Pieces',
    tagline: 'Box calfskin bags, eyewear & silver',
    image: '/src/assets/images/chicx_accessories_editorial_1796156302751.jpg',
    imageClass: 'object-center',
  },
  {
    name: 'Footwear',
    count: '5 Pieces',
    tagline: 'Lug-sole boots & bone suede trainers',
    image: '/src/assets/images/chicx_footwear_editorial_1796156304184.jpg',
    imageClass: 'object-center',
  },
];

export const LOOKBOOK_FRAMES: LookbookFrame[] = [
  {
    id: 'look-01',
    title: 'Study 01: Obsidian Over Sienna',
    season: 'Spring / Autumn Editorial',
    location: 'Studio 04, Milan',
    image: '/src/assets/images/chicx_hero_center_1796156299725.jpg',
    imageClass: 'object-top',
    aspect: 'tall',
    productIds: ['chx-001', 'chx-008', 'chx-005'],
  },
  {
    id: 'look-02',
    title: 'Study 02: Terracotta Structure',
    season: 'Spring Collection',
    location: 'Le Marais, Paris',
    image: '/src/assets/images/chicx_women_terracotta_1796156302960.jpg',
    imageClass: 'object-top',
    aspect: 'tall',
    productIds: ['chx-002', 'chx-012', 'chx-016', 'chx-024'],
  },
  {
    id: 'look-03',
    title: 'Study 03: Stone & Melton',
    season: 'Menswear Tailoring',
    location: 'SoHo Loft, New York',
    image: '/src/assets/images/chicx_men_tailoring_1796156300748.jpg',
    imageClass: 'object-top',
    aspect: 'tall',
    productIds: ['chx-003', 'chx-015', 'chx-013'],
  },
  {
    id: 'look-04',
    title: 'Study 04: Concrete Kinetic',
    season: 'Urban Outerwear',
    location: 'Aoyama, Tokyo',
    image: '/src/assets/images/chicx_streetwear_outerwear_1796156302623.jpg',
    imageClass: 'object-top',
    aspect: 'tall',
    productIds: ['chx-004', 'chx-014', 'chx-011', 'chx-017'],
  },
  {
    id: 'look-05',
    title: 'Study 05: Travertine Objects',
    season: 'Accessories Archive',
    location: 'Milan Showroom',
    image: '/src/assets/images/chicx_accessories_editorial_1796156302751.jpg',
    imageClass: 'object-center',
    aspect: 'square',
    productIds: ['chx-005', 'chx-009', 'chx-010'],
  },
  {
    id: 'look-06',
    title: 'Study 06: Plinth & Tread',
    season: 'Footwear Monograph',
    location: 'Porto Workshop',
    image: '/src/assets/images/chicx_footwear_editorial_1796156304184.jpg',
    imageClass: 'object-center',
    aspect: 'square',
    productIds: ['chx-006', 'chx-007', 'chx-023'],
  },
];

export const BLOG_ARTICLES: Article[] = [
  {
    id: 'art-01',
    slug: 'architecture-of-quiet-outerwear',
    title: 'The Architecture of Quiet Outerwear: Why Proportion Leads Every Silhouette',
    excerpt:
      'Inside our Milan pattern studio where dropped shoulders, brushed melton weights, and raw terracotta accents redefine seasonal layering.',
    category: 'Editorial',
    date: 'October 14, 2026',
    readTime: '6 min read',
    author: 'Elena Vance',
    authorRole: 'Creative Director, CHICX',
    image: '/src/assets/images/chicx_hero_center_1796156299725.jpg',
    imageClass: 'object-top',
    featured: true,
    pullQuote:
      'A garment should frame movement before anyone notices a logo. When proportion is resolved, restraint feels unmistakable.',
    paragraphs: [
      'When we began sketching the Spring capsule, we stripped away every decorative zipper, contrast stitch, and ornamental hardware detail from the board. What remained were three structural questions: how a lapel turns at the collarbone, how wool breaks over a heavy boot, and how a single flash of burnt sienna warms an otherwise monochromatic wardrobe.',
      'Traditional tailoring often forces stiffness in the name of polish. Conversely, contemporary streetwear can lose longevity when volume lacks internal structure. Our pattern makers bridge both worlds by pairing soft unlined raglan sleeves with canvas-supported shoulders that hold their architectural line after ten hours of city wear.',
      'Every coat in the Obsidian and Oatmeal series undergoes three separate steam-molding passes before leaving the workshop. The result is outerwear that hangs like sculpture on a hanger yet moves effortlessly the moment you step outside.',
    ],
  },
  {
    id: 'art-02',
    slug: 'terracotta-in-a-monochrome-wardrobe',
    title: 'How One Warm Pigment Transforms an All-Dark Capsule Wardrobe',
    excerpt:
      'Color theory from the CHICX dye house: pairing oxidized burnt orange with slate, taupe, and deep charcoal without visual fatigue.',
    category: 'Style Guide',
    date: 'October 02, 2026',
    readTime: '4 min read',
    author: 'Marcus Thorne',
    authorRole: 'Senior Fashion Editor',
    image: '/src/assets/images/chicx_women_terracotta_1796156302960.jpg',
    imageClass: 'object-top',
    pullQuote:
      'Burnt orange works in a dark wardrobe precisely because it borrows its undertone from earth and clay rather than neon.',
    paragraphs: [
      'Most minimalist wardrobes default safely to black, grey, and bone. While disciplined, purely achromatic dressing can feel stark under winter daylight. Introducing a single mineral-rooted accent—specifically burnt terracotta—immediately restores warmth and photographic depth.',
      'The secret lies in anchoring that pigment against matte, light-absorbing surfaces. Paired with our Fluid Noir wool trousers and brushed onyx leather boots, a terracotta double-breasted blazer commands attention without ever feeling loud.',
      'For a subtler entry point, layer a ribbed sienna merino turtleneck beneath a dark charcoal trench. Only a narrow vertical column of warmth shows at the neckline, acting as a natural focal point.',
    ],
  },
  {
    id: 'art-03',
    slug: 'inside-porto-footwear-atelier',
    title: 'Lasts, Lug Soles & Patience: Inside Our Porto Footwear Atelier',
    excerpt:
      'Tracing the 48 hand-finished operations behind our Brutalist Chelsea Boot and water-repellent Bone Suede Trainer.',
    category: 'Craftsmanship',
    date: 'September 21, 2026',
    readTime: '5 min read',
    author: 'Sofia Lindqvist',
    authorRole: 'Head of Materials',
    image: '/src/assets/images/chicx_footwear_editorial_1796156304184.jpg',
    imageClass: 'object-center',
    pullQuote:
      'True durability in footwear is invisible on day one and undeniable in year five.',
    paragraphs: [
      'Forty minutes north of Porto, a third-generation family workshop shapes every Solstice Lab shoe on custom aluminum lasts milled exclusively for CHICX. Unlike cemented mass-market soles, our storm-welted boots are built to be resoled repeatedly as the upper leather develops character.',
      'For the Bone Suede Trainer, we tested fourteen different European tanneries before selecting a tightly napped calf suede treated at the drum-dyeing stage for natural water resistance—meaning rain beads off without plastic surface coatings.',
      'Every pair rests on its last for forty-eight hours prior to finishing so the arch and toe box hold their clean geometric silhouette season after season.',
    ],
  },
  {
    id: 'art-04',
    slug: 'patina-and-vegetable-tanned-leather',
    title: 'Living Material: Designing Leather Jackets Made to Age With You',
    excerpt:
      'Why Kuro Studio rejects synthetic coatings in favor of hand-rubbed full-grain calfskin that records every mile.',
    category: 'Materials',
    date: 'September 09, 2026',
    readTime: '5 min read',
    author: 'Kenji Sato',
    authorRole: 'Guest Contributor',
    image: '/src/assets/images/chicx_streetwear_outerwear_1796156302623.jpg',
    imageClass: 'object-top',
    pullQuote:
      'A great flight bomber should look slightly more yours at the end of every autumn than the day you unboxed it.',
    paragraphs: [
      'Conventional chrome-tanned leather jackets often feel uniform and plasticized because heavy acrylic pigments seal off the hide. In contrast, vegetable-tanned full-grain calfskin breathes, softens around the elbows within weeks, and reveals subtle warm undertones along high-friction seams.',
      'Our Washed Calfskin Flight Bomber starts life in oak-bark tanning drums before artisans lightly distress the seams by hand. Paired with a heavyweight 540gsm oatmeal hoodie and pleated technical trousers, it anchors the modern uniform.',
    ],
  },
  {
    id: 'art-05',
    slug: 'sculptural-objects-on-travertine',
    title: 'Everyday Sculpture: The New Minimalist Language of Bags & Silver',
    excerpt:
      'How architectural geometry and raw travertine textures inspired Noir Form’s latest accessories monograph.',
    category: 'Design',
    date: 'August 28, 2026',
    readTime: '4 min read',
    author: 'Claire Moreau',
    authorRole: 'Accessories Lead',
    image: '/src/assets/images/chicx_accessories_editorial_1796156302751.jpg',
    imageClass: 'object-center',
    pullQuote:
      'Good accessories behave like desktop architecture: tactile in the hand, serene when resting on a table.',
    paragraphs: [
      'When designing the Monolith Top-Handle Bag, we drew directly from brutalist concrete arches and mid-century industrial vessels. By eliminating exterior metallic logos and relying solely on crisp folded calfskin planes and a padded circular arch handle, the silhouette becomes its own signature.',
      'Alongside the bag, our Hammered Brushed Silver Cuff and Mazzucchelli tortoise eyewear complete a restrained trio of daily objects engineered to pair effortlessly across both menswear and womenswear.',
    ],
  },
  {
    id: 'art-06',
    slug: 'five-piece-transitional-uniform',
    title: 'Building a Five-Piece Transitional Wardrobe for City Travel',
    excerpt:
      'Pack lighter without sacrificing editorial presence: five interlocking pieces that yield twelve distinct looks.',
    category: 'Style Guide',
    date: 'August 15, 2026',
    readTime: '3 min read',
    author: 'Elena Vance',
    authorRole: 'Creative Director, CHICX',
    image: '/src/assets/images/chicx_men_tailoring_1796156300748.jpg',
    imageClass: 'object-top',
    pullQuote:
      'Packing well is an exercise in tonal discipline—when every texture belongs to the same family, every pairing works.',
    paragraphs: [
      'Start with one statement overcoat in oatmeal or charcoal, add a fine-gauge merino knit, one relaxed flannel trouser, one crisp bomber for casual transit, and a weather-ready Chelsea boot. Because every piece shares muted stone, charcoal, and warm earth undertones, you can move from morning studio meetings to late-night dinners with zero friction.',
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Amara Okafor',
    role: 'Architectural Designer',
    city: 'London',
    rating: 5,
    quote:
      'The Terracotta Sculpted Blazer holds its shoulder line better than tailoring I have paid three times as much for. Wore it straight out of my suitcase in Paris without a single crease.',
    purchasedItem: 'Terracotta Sculpted Double Blazer',
    avatar: '/src/assets/images/chicx_women_terracotta_1796156302960.jpg',
    avatarClass: 'object-top',
  },
  {
    id: 'test-2',
    name: 'Julian Mercier',
    role: 'Art Director, Studio Nord',
    city: 'New York',
    rating: 5,
    quote:
      'Finally a dark-aesthetic label that focuses on fabric weight instead of loud graphics. The Oatmeal Overcoat and Graphite Flannel Trousers have become my entire autumn rotation.',
    purchasedItem: 'Oatmeal Architectural Overcoat',
    avatar: '/src/assets/images/chicx_men_tailoring_1796156300748.jpg',
    avatarClass: 'object-top',
  },
  {
    id: 'test-3',
    name: 'Sora Takahashi',
    role: 'Independent Stylist',
    city: 'Tokyo',
    rating: 5,
    quote:
      'The Washed Calfskin Flight Bomber has an incredible hand-feel right out of the box—zero stiffness and the proportions hit right at the waist over pleated trousers.',
    purchasedItem: 'Washed Calfskin Flight Bomber',
    avatar: '/src/assets/images/chicx_streetwear_outerwear_1796156302623.jpg',
    avatarClass: 'object-top',
  },
  {
    id: 'test-4',
    name: 'Nadia Benali',
    role: 'Gallery Curator',
    city: 'Berlin',
    rating: 5,
    quote:
      'Ordered the Obsidian Trench and Monolith Top-Handle Bag for exhibition week. Packaging was museum-grade, delivery arrived in 48 hours, and the fit is genuinely tailored.',
    purchasedItem: 'Obsidian Double-Breasted Trench',
    avatar: '/src/assets/images/chicx_hero_center_1796156299725.jpg',
    avatarClass: 'object-top',
  },
];
