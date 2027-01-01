import {BRAND_ASSETS} from './farmstayData';

export interface BlogArticleSummary {
  slug: string;
  href: string;
  category: string;
  readTime: string;
  publishedDate: string;
  title: string;
  excerpt: string;
  image: string;
  alt: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export const BLOG_ARTICLES: BlogArticleSummary[] = [
  {
    slug: 'farmhouse-in-hyderabad-private-pool-retreat',
    href: './blog/farmhouse-in-hyderabad-private-pool-retreat.html',
    category: 'Hyderabad Getaways',
    readTime: '4 min read',
    publishedDate: 'January 1, 2027',
    title: 'Farmhouse in Hyderabad with a Private Pool: A Quiet Retreat North of the City',
    excerpt:
      'Looking for a quiet farmhouse in Hyderabad with a private pool? Discover DeccanFarmstay in Brahmanpalle, Venkatapur near Toopran with a glass conservatory and walled lawn.',
    image: BRAND_ASSETS.poolPerimeter,
    alt: 'Private mosaic swimming pool bordered by marigold beds and palm trees at DeccanFarmstay',
  },
  {
    slug: 'farmhouse-in-hyderabad-with-night-pool-and-terrace',
    href: './blog/farmhouse-in-hyderabad-with-night-pool-and-terrace.html',
    category: 'Design & Spaces',
    readTime: '4 min read',
    publishedDate: 'January 1, 2027',
    title: 'Farmhouse in Hyderabad After Dusk: Illuminated Private Pool & Edison-Lit Terrace',
    excerpt:
      'Step outside after sunset to experience underwater pool lighting, glowing perimeter palms, and an open-air courtyard terrace draped with warm Edison bulbs.',
    image: BRAND_ASSETS.nightPoolVilla,
    alt: 'Illuminated turquoise swimming pool and glowing glass conservatory pavilion at night',
  },
  {
    slug: 'best-luxury-farmhouse-in-hyderabad-for-families',
    href: './blog/best-luxury-farmhouse-in-hyderabad-for-families.html',
    category: 'Group Stays',
    readTime: '4 min read',
    publishedDate: 'January 1, 2027',
    title: 'Luxury Farmhouse in Hyderabad for Families: Space, Privacy & Real Walkthrough Tours',
    excerpt:
      'See why multi-generational families love the walled lawn, spacious AC dining hall, and real bedroom walkthrough videos at DeccanFarmstay.',
    image: BRAND_ASSETS.heroExterior,
    alt: 'Minimalist white villa, glass conservatory pavilion, green lawn, and pool at DeccanFarmstay',
  },
  {
    slug: 'farmhouse-in-hyderabad-for-weekend-stay',
    href: './blog/farmhouse-in-hyderabad-for-weekend-stay.html',
    category: 'Hyderabad Getaways',
    readTime: '4 min read',
    publishedDate: 'January 1, 2027',
    title: 'Planning a Slow Weekend Stay at a Private Farmhouse in Hyderabad',
    excerpt:
      'Pace your escape between sunlit pool mornings, glass conservatory tea, AC lounge comfort, and warm Edison-lit evenings under open Telangana skies.',
    image: BRAND_ASSETS.mainLoungeTv,
    alt: 'Main air-conditioned TV lounge overlooking the swimming pool at DeccanFarmstay',
  },
  {
    slug: 'farmhouse-in-toopran-private-pool',
    href: './blog/farmhouse-in-toopran-private-pool.html',
    category: 'Toopran & Local',
    readTime: '4 min read',
    publishedDate: 'December 31, 2026',
    title: 'Private Pool Farmhouse in Toopran & Venkatapur: What Makes DeccanFarmstay Stand Out',
    excerpt:
      'Looking for a private farmhouse in Toopran with a swimming pool and walled lawn? Explore DeccanFarmstay in Brahmanpalle, Venkatapur (502334).',
    image: BRAND_ASSETS.poolPerimeter,
    alt: 'Private blue mosaic swimming pool bordered by marigold flowers and palm trees at DeccanFarmstay near Toopran',
  },
  {
    slug: 'farmhouse-near-me-telangana-guide',
    href: './blog/farmhouse-near-me-telangana-guide.html',
    category: 'Toopran & Local',
    readTime: '4 min read',
    publishedDate: 'December 31, 2026',
    title: 'Searching for a Farmhouse Near Me? How to Choose a Private Pool Stay in Telangana',
    excerpt:
      'A practical checklist for travellers searching farmhouse near me around Toopran, Venkatapur, Medak, and North Hyderabad.',
    image: BRAND_ASSETS.heroExterior,
    alt: 'DeccanFarmstay white villa, glass conservatory pavilion, manicured lawn, and swimming pool',
  },
  {
    slug: 'luxury-private-villa-near-toopran-hyderabad',
    href: './blog/luxury-private-villa-near-toopran-hyderabad.html',
    category: 'Property Spotlight',
    readTime: '4 min read',
    publishedDate: 'December 31, 2026',
    title: 'Luxury Private Villa Near Toopran & Hyderabad for Quiet Family Escapes',
    excerpt:
      'Step inside the panoramic glass conservatory, air-conditioned great hall, dining corner, and tranquil poolside grounds of DeccanFarmstay.',
    image: BRAND_ASSETS.glassPavilion,
    alt: 'Sunlit glass conservatory lounge with timber-slat ceiling and crystal chandelier overlooking the pool',
  },
  {
    slug: 'weekend-getaway-near-hyderabad',
    href: './blog/weekend-getaway-near-hyderabad.html',
    category: 'Travel Guide',
    readTime: '4 min read',
    publishedDate: 'December 28, 2026',
    title: 'Planning a Peaceful Weekend Farmstay Getaway Near Hyderabad',
    excerpt:
      'Trade crowded city schedules for open skies, poolside mornings, and quiet countryside calm in Venkatapur, Telangana.',
    image: BRAND_ASSETS.mainLoungeTv,
    alt: 'Pool-view air-conditioned entertainment lounge inside DeccanFarmstay',
  },
  {
    slug: 'private-pool-farmstay-venkatapur',
    href: './blog/private-pool-farmstay-venkatapur.html',
    category: 'Property Spotlight',
    readTime: '4 min read',
    publishedDate: 'December 28, 2026',
    title: 'What to Expect at a Private Pool Farmstay in Venkatapur & Brahmanpalle',
    excerpt:
      'A closer look at the actual outdoor pool, manicured lawn, flowering perimeter, and walled privacy at DeccanFarmstay (502334).',
    image: BRAND_ASSETS.poolPerimeter,
    alt: 'Private swimming pool and flowering lawn at DeccanFarmstay Venkatapur',
  },
  {
    slug: 'family-group-retreat-guide-telangana',
    href: './blog/family-group-retreat-guide-telangana.html',
    category: 'Group Stays',
    readTime: '5 min read',
    publishedDate: 'December 28, 2026',
    title: 'How to Plan a Family Gathering or Group Retreat at DeccanFarmstay',
    excerpt:
      'Make the most of the spacious air-conditioned hall, wooden dining table, pantry counter, and poolside lawn when travelling together.',
    image: BRAND_ASSETS.grandHallWide,
    alt: 'Spacious air-conditioned great hall with dining table, TV lounge, and pantry counter',
  },
  {
    slug: 'glass-conservatory-living-deccan-farmstay',
    href: './blog/glass-conservatory-living-deccan-farmstay.html',
    category: 'Design & Spaces',
    readTime: '3 min read',
    publishedDate: 'December 28, 2026',
    title: 'Inside Our Panoramic Glass Conservatory & Reading Corners',
    excerpt:
      'Discover how floor-to-ceiling windows, timber-slat ceilings, and sunlit seating nooks bring the garden inside all day.',
    image: BRAND_ASSETS.glassPavilion,
    alt: 'Panoramic glass conservatory lounge overlooking the swimming pool and lawn',
  },
  {
    slug: 'what-to-pack-for-a-farmstay-telangana',
    href: './blog/what-to-pack-for-a-farmstay-telangana.html',
    category: 'Guest Tips',
    readTime: '3 min read',
    publishedDate: 'December 28, 2026',
    title: 'What to Pack for a Countryside Farmstay Stay in Telangana',
    excerpt:
      'A simple, practical checklist covering poolside swimwear, sun protection, indoor comfort, and evening essentials.',
    image: BRAND_ASSETS.readingCorner,
    alt: 'Sunlit reading corner with deep navy armchairs inside DeccanFarmstay',
  },
];

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    question: 'Where is DeccanFarmstay located?',
    answer:
      'DeccanFarmstay is located at 6-95/A, Brahmanpalle, Venkatapur, Telangana 502334, serving guests searching for a private farmhouse in Hyderabad’s northern getaway belt near Toopran and Medak. Open the live Google Maps pin anytime from the Contact section or Directions guide.',
  },
  {
    question: 'How do I check availability and book directly?',
    answer:
      'Send your preferred check-in and check-out dates along with your guest count using the Booking Enquiry form, or message us directly on WhatsApp or call +91 93461 23497. You can also email decccanfarmstay@gmail.com.',
  },
  {
    question: 'Does DeccanFarmstay have a private swimming pool?',
    answer:
      'Yes. The property features a private mosaic-tiled swimming pool with stone decking, a stainless steel ladder, and warm underwater and perimeter lighting for evening swims inside a walled, landscaped green lawn.',
  },
  {
    question: 'What indoor and outdoor spaces are available for guests?',
    answer:
      'Guests can enjoy the panoramic glass conservatory pavilion (with wraparound lawn views, chandelier, timber-slat ceiling, fans, and AC), an open-air tiled courtyard terrace strung with warm Edison bulbs, and the expansive air-conditioned main hall with sectional sofas, TV and floor speaker, wooden six-seater dining table, café nook, and pantry counter with sink.',
  },
  {
    question: 'Can I preview the bedroom suites before booking?',
    answer:
      'Yes. Our Suites & Tours section features real portrait walkthrough videos of the bedroom suites and modern lounge area so you can see the finishes firsthand before enquiring.',
  },
  {
    question: 'How are bedroom options, guest capacity, and rates shared?',
    answer:
      'Exact accommodation details, bedroom configurations, group capacity, and current availability terms are confirmed directly when you reach out with your stay dates on WhatsApp (+91 93461 23497).',
  },
];
