export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: 'Outdoors & Pool' | 'Glass Pavilion' | 'Living Spaces' | 'Interiors';
  orientation: 'landscape' | 'portrait';
}

export interface AccommodationSpace {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  longDescription: string;
  coverImage: string;
  coverAlt: string;
  images: {src: string; alt: string; label: string}[];
  confirmedAmenities: string[];
  placeholderNote: string;
}

export interface ExperienceItem {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface FacilityItem {
  id: string;
  title: string;
  description: string;
  iconName: 'waves' | 'sun' | 'tv' | 'utensils' | 'trees' | 'wind';
}

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
}

const rawBaseUrl = import.meta.env?.BASE_URL ?? './';
const baseUrl = rawBaseUrl.endsWith('/') ? rawBaseUrl : `${rawBaseUrl}/`;
const assetUrl = (filename: string) => `${baseUrl}assets/aistudio/${filename}`;

export const BRAND_ASSETS = {
  logo: assetUrl('WhatsApp_Image_2026-12-23_at_1.39.33_PM__1__93232af2.jpeg'),
  heroExterior: assetUrl('WhatsApp_Image_2026-12-23_at_1.39.47_PM_2b10db1f.jpeg'),
  poolPerimeter: assetUrl('WhatsApp_Image_2026-12-23_at_1.43.43_PM_e6733822.jpeg'),
  glassPavilion: assetUrl('WhatsApp_Image_2026-12-23_at_1.39.33_PM_3da82e3e.jpeg'),
  mainLoungeTv: assetUrl('WhatsApp_Image_2026-12-23_at_1.39.34_PM_3dd462ca.jpeg'),
  grandHallWide: assetUrl('WhatsApp_Image_2026-12-23_at_1.39.32_PM_408e17b1.jpeg'),
  seatingNook: assetUrl('WhatsApp_Image_2026-12-23_at_1.39.32_PM__1__762b486b.jpeg'),
  readingCorner: assetUrl('WhatsApp_Image_2026-12-23_at_1.39.29_PM_5aed08bf.jpeg'),
};

export const CONTACT_PLACEHOLDERS = {
  phoneDisplay: '+91 93461 23497',
  phoneHref: 'tel:+919346123497',
  whatsappNumber: '919346123497',
  email: 'decccanfarmstay@gmail.com',
  locationLabel: '6-95/A, Brahmanpalle, Venkatapur, Telangana 502334',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=6-95%2FA%2C%20Brahmanpalle%2C%20Venkatapur%2C%20Telangana%20502334&t=&z=14&ie=UTF8&iwloc=&output=embed',
  googleMapsUrl: 'https://maps.app.goo.gl/RcviLmpAVvjKGCVr9',
  instagramUrl:
    'https://www.instagram.com/deccanfarmstay?jplx=MTg1NDBobWh4N2lvZg%3D%3D&utm_source=qr',
};

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'villa-pool-exterior',
    src: BRAND_ASSETS.heroExterior,
    alt: 'DeccanFarmstay white villa, glass conservatory pavilion, green lawn, and blue tiled swimming pool',
    title: 'Villa & Poolside Lawn',
    caption: 'The main white villa alongside the glass conservatory pavilion overlooking the private swimming pool and manicured lawn.',
    category: 'Outdoors & Pool',
    orientation: 'landscape',
  },
  {
    id: 'swimming-pool-garden',
    src: BRAND_ASSETS.poolPerimeter,
    alt: 'Private mosaic swimming pool with stainless steel ladder surrounded by palms, flowering marigolds, and lawn',
    title: 'Private Swimming Pool',
    caption: 'Blue mosaic swimming pool framed by stone decking, flowering borders, palm trees, and open skies.',
    category: 'Outdoors & Pool',
    orientation: 'landscape',
  },
  {
    id: 'glass-conservatory',
    src: BRAND_ASSETS.glassPavilion,
    alt: 'Glass conservatory lounge with wood-slat ceiling, crystal chandelier, navy armchairs, sofas, and pool views',
    title: 'Glass Conservatory Pavilion',
    caption: 'Floor-to-ceiling windows wrapped around a sunlit lounge with a timber-slat ceiling, chandelier, and views across the pool and lawn.',
    category: 'Glass Pavilion',
    orientation: 'landscape',
  },
  {
    id: 'grand-hall-wide',
    src: BRAND_ASSETS.grandHallWide,
    alt: 'Wide view of the spacious air-conditioned main hall featuring TV lounge, wooden dining table, café chairs, and pantry counter',
    title: 'Grand Living & Dining Hall',
    caption: 'An expansive double-height hall bringing together the lounge seating, six-seater dining table, café corner, and compact pantry counter.',
    category: 'Living Spaces',
    orientation: 'landscape',
  },
  {
    id: 'tv-lounge-pool-view',
    src: BRAND_ASSETS.mainLoungeTv,
    alt: 'Main TV lounge with dark wood feature panel, sectional sofas, speaker, air conditioning, and window overlooking the swimming pool',
    title: 'Pool-View Entertainment Lounge',
    caption: 'Comfortable sectional seating, mounted television, sound speaker, and a wide horizontal window looking straight out onto the pool.',
    category: 'Living Spaces',
    orientation: 'landscape',
  },
  {
    id: 'secondary-seating-nook',
    src: BRAND_ASSETS.seatingNook,
    alt: 'Quiet lounge corner with two grey sofas, matching ottomans, glass coffee table, and soft cove lighting',
    title: 'Evening Seating Nook',
    caption: 'A tucked-away conversation corner with twin sofas, ottomans, Roman blinds, and warm recessed cove lighting.',
    category: 'Interiors',
    orientation: 'portrait',
  },
  {
    id: 'reading-corner',
    src: BRAND_ASSETS.readingCorner,
    alt: 'Pair of deep navy armchairs beneath botanical wall art in a sunlit room',
    title: 'Botanical Reading Corner',
    caption: 'Two cushioned navy armchairs positioned in a quiet sunlit corner beneath botanical artwork.',
    category: 'Interiors',
    orientation: 'portrait',
  },
];

export const ACCOMMODATION_SPACES: AccommodationSpace[] = [
  {
    id: 'main-villa-hall',
    name: 'Main Villa Living & Lounge',
    subtitle: 'Air-Conditioned Great Hall',
    description:
      'A spacious, high-ceilinged gathering hall featuring plush sectional sofas, a wooden dining table, compact pantry counter, and direct views of the pool and garden.',
    longDescription:
      'Designed for unhurried family weekends and small group retreats, the main villa hall combines generous floor space with split air conditioning, recessed warm cove lighting, a mounted flat-screen television with sound speaker, a six-seater wooden dining table, a woven café corner, and a practical pantry counter with sink. A wide picture window opens the seating area directly to the swimming pool and palm-lined lawn outside.',
    coverImage: BRAND_ASSETS.grandHallWide,
    coverAlt: 'Expansive air-conditioned main hall at DeccanFarmstay',
    images: [
      {src: BRAND_ASSETS.grandHallWide, alt: 'Wide view of the main living and dining hall', label: 'Great Hall'},
      {src: BRAND_ASSETS.mainLoungeTv, alt: 'Pool-view TV lounge area', label: 'TV Lounge'},
      {src: BRAND_ASSETS.seatingNook, alt: 'Quiet twin-sofa seating nook', label: 'Seating Corner'},
      {src: BRAND_ASSETS.readingCorner, alt: 'Navy armchairs reading nook', label: 'Reading Corner'},
    ],
    confirmedAmenities: [
      'Air conditioning',
      'Flat-screen TV & speaker',
      'Wooden 6-seater dining table',
      'Pantry counter with sink',
      'Sectional sofas & café seating',
      'Recessed warm lighting',
    ],
    placeholderNote: 'Individual bedroom suite names, bed counts, and room photographs will be added once confirmed.',
  },
  {
    id: 'glass-conservatory-suite',
    name: 'The Glass Conservatory',
    subtitle: 'Panoramic Garden Pavilion',
    description:
      'A sunlit glass-walled lounge pavilion finished with a dark wood-slat ceiling, crystal chandelier, comfortable sofas, and uninterrupted views of the lawn and pool.',
    longDescription:
      'Set beside the main villa and surrounded by palm greenery, the conservatory pavilion offers an inviting all-weather vantage point. Wraparound windows fill the space with natural daylight, while the timber-slat ceiling, warm linear lighting, ceiling fans, chandelier, and air conditioning keep afternoons comfortable from sunrise through dusk.',
    coverImage: BRAND_ASSETS.glassPavilion,
    coverAlt: 'Panoramic glass conservatory pavilion at DeccanFarmstay',
    images: [
      {src: BRAND_ASSETS.glassPavilion, alt: 'Interior of the glass conservatory lounge', label: 'Conservatory Interior'},
      {src: BRAND_ASSETS.heroExterior, alt: 'Exterior view of the glass pavilion next to the pool', label: 'Poolside Exterior'},
    ],
    confirmedAmenities: [
      '360° glass garden views',
      'Timber-slat ceiling & chandelier',
      'Air conditioning & ceiling fans',
      'Sofas & navy armchairs',
      'Direct garden & pool access',
    ],
    placeholderNote: 'Final space title and seating capacity placeholder — confirm details when ready.',
  },
  {
    id: 'poolside-retreat',
    name: 'Poolside Lawn & Patio',
    subtitle: 'Private Outdoor Sanctuary',
    description:
      'Step out onto the manicured green lawn framed by flowering borders, palm trees, stone decking, and a private blue mosaic swimming pool.',
    longDescription:
      'Enclosed by a white perimeter wall for quiet privacy, the outdoor grounds center around the swimming pool and soft green lawn. A shaded patio table with chairs sits right beside the villa sliding glass doors for morning tea or quiet evening conversations as the sky shifts over the trees.',
    coverImage: BRAND_ASSETS.poolPerimeter,
    coverAlt: 'Private swimming pool and flowering garden lawn at DeccanFarmstay',
    images: [
      {src: BRAND_ASSETS.poolPerimeter, alt: 'Full view of swimming pool and garden perimeter', label: 'Swimming Pool'},
      {src: BRAND_ASSETS.heroExterior, alt: 'Villa exterior, outdoor patio table, and lawn', label: 'Villa & Lawn'},
    ],
    confirmedAmenities: [
      'Private mosaic swimming pool',
      'Stone deck & stainless ladder',
      'Manicured green lawn',
      'Outdoor patio table & chairs',
      'Walled private garden perimeter',
    ],
    placeholderNote: 'Pool dimensions, depth guidelines, and booking packages will be confirmed directly on enquiry.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'poolside-relaxation',
    number: '01',
    category: 'Outdoor relaxation',
    title: 'Unhurried Poolside Days',
    description:
      'Take a refreshing dip in the blue mosaic pool, rest along the stone deck, and let the quiet pace of open skies and flowering garden borders set the rhythm of your afternoon.',
    image: BRAND_ASSETS.poolPerimeter,
    alt: 'Blue mosaic swimming pool bordered by flowers and palm trees',
  },
  {
    id: 'conservatory-evenings',
    number: '02',
    category: 'Nature & greenery',
    title: 'Sunlit Glass-House Gatherings',
    description:
      'Gather inside the panoramic conservatory pavilion with a cup of chai or coffee, surrounded on three sides by views of the lawn, palms, and shimmering water.',
    image: BRAND_ASSETS.glassPavilion,
    alt: 'Glass pavilion lounge looking out onto palms and swimming pool',
  },
  {
    id: 'family-hall',
    number: '03',
    category: 'Family experiences',
    title: 'Shared Meals & Movie Evenings',
    description:
      'Bring everyone together around the wooden dining table or sink into the spacious air-conditioned TV lounge for relaxed conversations, board games, and evenings indoors.',
    image: BRAND_ASSETS.mainLoungeTv,
    alt: 'Air-conditioned main TV lounge with large grey sectional sofa',
  },
  {
    id: 'quiet-corners',
    number: '04',
    category: 'Rest & rejuvenation',
    title: 'Quiet Corners to Slow Down',
    description:
      'Step away from screens into a sunlit corner armchair with a book, or sit out by the villa doors on the lawn patio for gentle mornings before the day warms up.',
    image: BRAND_ASSETS.readingCorner,
    alt: 'Two deep navy armchairs in a quiet sunlit corner',
  },
];

export const VERIFIED_FACILITIES: FacilityItem[] = [
  {
    id: 'pool',
    title: 'Private Swimming Pool',
    description: 'Clean blue mosaic-tiled pool with stone coping and stainless steel entry ladder inside the walled lawn.',
    iconName: 'waves',
  },
  {
    id: 'conservatory',
    title: 'Glass Conservatory Lounge',
    description: 'Enclosed garden pavilion with wraparound windows, wood-slat ceiling, chandelier, fans, and comfortable seating.',
    iconName: 'sun',
  },
  {
    id: 'living-hall',
    title: 'Spacious Main Living Hall',
    description: 'Double-height indoor hall with multiple seating zones, warm cove lighting, and split air conditioning.',
    iconName: 'wind',
  },
  {
    id: 'entertainment',
    title: 'TV & Sound Lounge',
    description: 'Mounted flat-screen television on a dark timber feature wall accompanied by a dedicated floor speaker.',
    iconName: 'tv',
  },
  {
    id: 'dining-pantry',
    title: 'Dining Area & Pantry Counter',
    description: 'Wooden six-seater dining table, four-chair café nook, and a compact pantry counter fitted with a sink.',
    iconName: 'utensils',
  },
  {
    id: 'garden-lawn',
    title: 'Landscaped Lawn & Patio',
    description: 'Maintained green lawn lined with palms and flowering borders, plus outdoor patio seating right off the villa.',
    iconName: 'trees',
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: '01',
    title: 'Peaceful countryside setting',
    description: 'Enclosed by garden greenery and open skies, giving your group genuine privacy and calm from arrival to departure.',
  },
  {
    number: '02',
    title: 'Nature-inspired living spaces',
    description: 'Thoughtfully positioned windows and the glass conservatory keep the lawn, palms, and pool part of every moment indoors.',
  },
  {
    number: '03',
    title: 'A real break from city rush',
    description: 'Trade traffic and crowded hotel lobbies for slow mornings on the patio, cool afternoons by the water, and quiet evenings.',
  },
  {
    number: '04',
    title: 'Made for families & small groups',
    description: 'From the expansive main hall and dining table to the garden pavilion, everyone has space to gather together or unwind apart.',
  },
  {
    number: '05',
    title: 'Simple relaxation & rejuvenation',
    description: 'Whether you spend the day swimming, reading in a sunlit corner, or sharing dinner indoors, the pace is entirely yours.',
  },
];
