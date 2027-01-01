export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: 'Outdoors & Pool' | 'Night & Terrace' | 'Glass Pavilion' | 'Living Spaces' | 'Interiors';
  orientation: 'landscape' | 'portrait';
}

export interface VideoTourItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  src: string;
  poster: string;
  duration: string;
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
  nightPoolVilla: assetUrl('WhatsApp_Image_2026-12-27_at_8.14.50_PM__1__b2d51419.jpeg'),
  nightPoolPalms: assetUrl('WhatsApp_Image_2026-12-27_at_8.14.50_PM_d95b71ff.jpeg'),
  nightPoolWide: assetUrl('WhatsApp_Image_2026-12-27_at_8.14.49_PM_78011e4f.jpeg'),
  terraceLightsTree: assetUrl('WhatsApp_Image_2027-01-01_at_12.55.20_PM__1__305d0d29.jpeg'),
  terraceLightsAngle: assetUrl('WhatsApp_Image_2027-01-01_at_12.55.20_PM_abc0920a.jpeg'),
};

export const VIDEO_TOURS: VideoTourItem[] = [
  {
    id: 'bedroom-suite-one',
    title: 'Primary Bedroom Suite',
    category: 'Bedrooms',
    caption: 'King bed with chevron linens, floor-to-ceiling grey curtains, warm cove ceiling, bedside pendant lamp, and full-height built-in wardrobes.',
    src: assetUrl('WhatsApp_Video_2027-01-01_at_12.53.53_PM_cd27746b.mp4'),
    poster: assetUrl('poster_bedroom_one.jpg'),
    duration: '0:06',
  },
  {
    id: 'bedroom-suite-two',
    title: 'Guest Bedroom Suite',
    category: 'Bedrooms',
    caption: 'Second serene bedroom featuring an upholstered grey headboard, pendant bedside light, modern wall art, drapes, and generous wardrobe storage.',
    src: assetUrl('WhatsApp_Video_2027-01-01_at_12.53.54_PM_8b1f1f21.mp4'),
    poster: assetUrl('poster_bedroom_two.jpg'),
    duration: '0:07',
  },
  {
    id: 'wooden-floor-room',
    title: 'Timber-Floor AC Suite',
    category: 'Interiors',
    caption: 'Spacious air-conditioned room with warm wood-grain flooring, recessed ceiling lights, full drapes, and tinted sliding glass wardrobes.',
    src: assetUrl('WhatsApp_Video_2027-01-01_at_12.53.53_PM__1__b2625a41.mp4'),
    poster: assetUrl('poster_wooden_suite.jpg'),
    duration: '0:03',
  },
  {
    id: 'grey-lounge-suite',
    title: 'Modern Lounge Area',
    category: 'Living Spaces',
    caption: 'Contemporary sofa and chaise lounge under linear track lighting, warm recessed cove illumination, ceiling fan, and abstract wall art.',
    src: assetUrl('WhatsApp_Video_2027-01-01_at_12.53.54_PM__1__818d1b3e.mp4'),
    poster: assetUrl('poster_grey_lounge.jpg'),
    duration: '0:05',
  },
];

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
    id: 'swimming-pool-garden',
    src: BRAND_ASSETS.poolPerimeter,
    alt: 'Private mosaic swimming pool with stainless steel ladder surrounded by palms, flowering marigolds, and lawn',
    title: 'Private Swimming Pool',
    caption: 'Blue mosaic swimming pool framed by stone decking, flowering marigold borders, palm trees, and open skies.',
    category: 'Outdoors & Pool',
    orientation: 'landscape',
  },
  {
    id: 'night-pool-villa',
    src: BRAND_ASSETS.nightPoolVilla,
    alt: 'Illuminated turquoise swimming pool at night with the glowing glass conservatory pavilion and white villa behind warm landscape uplights',
    title: 'Evening Pool & Villa Glow',
    caption: 'Warm perimeter uplighting and underwater pool illumination transform the grounds after dusk.',
    category: 'Night & Terrace',
    orientation: 'landscape',
  },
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
    id: 'terrace-string-lights-tree',
    src: BRAND_ASSETS.terraceLightsTree,
    alt: 'Open-air tiled courtyard terrace canopy glowing with warm Edison string lights around a lush tree at night',
    title: 'String-Lit Courtyard Terrace',
    caption: 'Overhead Edison bulbs draped across the tiled terrace and green canopy for relaxed evening gatherings.',
    category: 'Night & Terrace',
    orientation: 'portrait',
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
    id: 'night-pool-palms',
    src: BRAND_ASSETS.nightPoolPalms,
    alt: 'Turquoise illuminated swimming pool at night lined by warm-lit palm trees along the walled garden',
    title: 'Palm-Lit Night Pool',
    caption: 'A tranquil evening swim under clear Telangana skies framed by softly lit palms.',
    category: 'Night & Terrace',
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
    id: 'night-pool-wide',
    src: BRAND_ASSETS.nightPoolWide,
    alt: 'Wide night perspective looking along the lit swimming pool toward the glass pavilion and perimeter palms',
    title: 'Poolside Pavilion by Night',
    caption: 'Unobstructed night views spanning the glowing water, manicured lawn, and illuminated conservatory.',
    category: 'Night & Terrace',
    orientation: 'landscape',
  },
  {
    id: 'terrace-string-lights-angle',
    src: BRAND_ASSETS.terraceLightsAngle,
    alt: 'Warm Edison string lights reflecting on dark polished courtyard tiles at DeccanFarmstay at night',
    title: 'Evening Courtyard Reflections',
    caption: 'A serene open-air terrace reflecting warm string lights after sunset.',
    category: 'Night & Terrace',
    orientation: 'portrait',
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

export const NIGHT_SHOWCASE_PHOTOS = [
  {
    src: BRAND_ASSETS.nightPoolVilla,
    alt: 'Illuminated swimming pool and glass conservatory pavilion at night at DeccanFarmstay',
    label: 'Pool & Conservatory After Dusk',
  },
  {
    src: BRAND_ASSETS.terraceLightsTree,
    alt: 'Warm Edison string lights over the tiled courtyard terrace and tree at night',
    label: 'Edison-Lit Courtyard Terrace',
  },
  {
    src: BRAND_ASSETS.nightPoolPalms,
    alt: 'Glowing turquoise swimming pool lined with warm-lit palms inside the perimeter wall',
    label: 'Illuminated Palm Walk',
  },
  {
    src: BRAND_ASSETS.nightPoolWide,
    alt: 'Wide night view of the swimming pool and glowing pavilion under starry skies',
    label: 'Under Clear Telangana Skies',
  },
  {
    src: BRAND_ASSETS.terraceLightsAngle,
    alt: 'Polished courtyard tiles reflecting warm overhead string lights at night',
    label: 'Evening Gathering Deck',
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
    placeholderNote: 'Bedroom walkthrough videos are available below. Exact capacity and booking terms are shared on WhatsApp.',
  },
  {
    id: 'glass-conservatory-suite',
    name: 'The Glass Conservatory',
    subtitle: 'Panoramic Garden Pavilion',
    description:
      'A sunlit glass-walled lounge pavilion finished with a dark wood-slat ceiling, crystal chandelier, comfortable sofas, and uninterrupted views of the lawn and pool.',
    longDescription:
      'Set beside the main villa and surrounded by palm greenery, the conservatory pavilion offers an inviting all-weather vantage point by day and glows warmly beside the illuminated pool at night. Wraparound windows fill the space with natural daylight, while the timber-slat ceiling, chandelier, ceiling fans, and air conditioning keep every hour comfortable.',
    coverImage: BRAND_ASSETS.glassPavilion,
    coverAlt: 'Panoramic glass conservatory pavilion at DeccanFarmstay',
    images: [
      {src: BRAND_ASSETS.glassPavilion, alt: 'Interior of the glass conservatory lounge', label: 'Conservatory Interior'},
      {src: BRAND_ASSETS.nightPoolVilla, alt: 'Glass pavilion glowing beside the illuminated pool at night', label: 'Night View'},
      {src: BRAND_ASSETS.heroExterior, alt: 'Exterior view of the glass pavilion next to the pool', label: 'Poolside Exterior'},
    ],
    confirmedAmenities: [
      '360° glass garden views',
      'Timber-slat ceiling & chandelier',
      'Air conditioning & ceiling fans',
      'Sofas & navy armchairs',
      'Direct garden & pool access',
    ],
    placeholderNote: 'Available for exclusive use as part of your private estate booking.',
  },
  {
    id: 'poolside-retreat',
    name: 'Pool, Lawn & Night Terrace',
    subtitle: 'Day & Evening Sanctuary',
    description:
      'An enclosed green lawn framed by palms, marigold beds, an illuminated blue mosaic swimming pool, and a tiled courtyard terrace draped in warm Edison lights.',
    longDescription:
      'Enclosed by a perimeter wall for quiet privacy, the outdoor grounds shine from sunrise through late evening. Spend warm hours swimming in the mosaic pool or resting beside the shaded patio, then gather under the glowing Edison string lights on the polished courtyard terrace after dark.',
    coverImage: BRAND_ASSETS.nightPoolVilla,
    coverAlt: 'Illuminated private swimming pool and villa at night at DeccanFarmstay',
    images: [
      {src: BRAND_ASSETS.nightPoolVilla, alt: 'Illuminated swimming pool and pavilion at night', label: 'Night Pool'},
      {src: BRAND_ASSETS.poolPerimeter, alt: 'Daytime view of swimming pool and garden perimeter', label: 'Day Pool'},
      {src: BRAND_ASSETS.terraceLightsTree, alt: 'Edison string-lit outdoor terrace courtyard', label: 'Courtyard Lights'},
    ],
    confirmedAmenities: [
      'Illuminated mosaic pool',
      'Edison string-lit terrace',
      'Manicured green lawn',
      'Warm perimeter palm uplighting',
      'Walled private garden',
    ],
    placeholderNote: 'Pool guidelines, check-in timings, and tariff details are confirmed directly on enquiry.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'poolside-relaxation',
    number: '01',
    category: 'Outdoor relaxation',
    title: 'Sunlight by Day, Glow by Night',
    description:
      'Take a refreshing dip in the mosaic pool bordered by palms and marigold flowers, then stay out after sunset as underwater lighting and warm uplights illuminate the entire lawn.',
    image: BRAND_ASSETS.nightPoolPalms,
    alt: 'Illuminated swimming pool lined by warm-lit palms at night',
  },
  {
    id: 'terrace-evenings',
    number: '02',
    category: 'Evening terrace',
    title: 'Edison-Lit Courtyard Evenings',
    description:
      'Gather outdoors across the polished tiled terrace beneath rows of warm string lights wrapped around a lush green canopy — calm, private, and made for long conversations.',
    image: BRAND_ASSETS.terraceLightsTree,
    alt: 'Courtyard terrace illuminated with warm Edison string lights at night',
  },
  {
    id: 'conservatory-evenings',
    number: '03',
    category: 'Nature & greenery',
    title: 'Sunlit Glass-House Gatherings',
    description:
      'Relax inside the panoramic conservatory pavilion with tea or coffee, framed on three sides by palm greenery, lawn, and shimmering pool reflections.',
    image: BRAND_ASSETS.glassPavilion,
    alt: 'Glass pavilion lounge looking out onto palms and swimming pool',
  },
  {
    id: 'family-hall',
    number: '04',
    category: 'Family experiences',
    title: 'Shared Meals & Movie Evenings',
    description:
      'Bring everyone together around the wooden six-seater dining table or sink into the spacious air-conditioned TV lounge for relaxed evenings indoors.',
    image: BRAND_ASSETS.mainLoungeTv,
    alt: 'Air-conditioned main TV lounge with large grey sectional sofa',
  },
];

export const VERIFIED_FACILITIES: FacilityItem[] = [
  {
    id: 'pool',
    title: 'Illuminated Private Pool',
    description: 'Blue mosaic-tiled pool with stone coping, steel ladder, underwater lighting, and warm palm uplighting.',
    iconName: 'waves',
  },
  {
    id: 'conservatory',
    title: 'Glass Conservatory Lounge',
    description: 'Enclosed garden pavilion with wraparound windows, wood-slat ceiling, chandelier, fans, and AC.',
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
    title: 'Lawn & String-Lit Terrace',
    description: 'Maintained walled lawn lined with palms and flowering borders, plus an Edison-lit courtyard terrace.',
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
    title: 'Day-to-night ambiance',
    description: 'Bright sunlit lawns and a glass conservatory by day; underwater pool lighting and Edison terrace bulbs after dusk.',
  },
  {
    number: '03',
    title: 'A real break from city rush',
    description: 'Trade traffic and crowded hotel lobbies for slow mornings on the patio, cool afternoon swims, and quiet evenings.',
  },
  {
    number: '04',
    title: 'Made for families & small groups',
    description: 'From the expansive main hall and dining table to modern bedrooms and the courtyard terrace, everyone has room to unwind.',
  },
  {
    number: '05',
    title: 'Authentic visual transparency',
    description: 'Browse genuine daytime photos, night lighting views, and real walkthrough videos of our indoor spaces before booking.',
  },
];
