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
    slug: 'weekend-getaway-near-hyderabad',
    href: './blog/weekend-getaway-near-hyderabad.html',
    category: 'Travel Guide',
    readTime: '4 min read',
    publishedDate: 'December 28, 2026',
    title: 'Planning a Peaceful Weekend Farmstay Getaway Near Hyderabad',
    excerpt:
      'Trade crowded city schedules for open skies, poolside mornings, and quiet countryside calm in Venkatapur, Telangana.',
    image: BRAND_ASSETS.poolPerimeter,
    alt: 'Private swimming pool surrounded by flowering borders and green lawn at DeccanFarmstay',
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
    image: BRAND_ASSETS.heroExterior,
    alt: 'Main white villa, glass conservatory pavilion, lawn, and pool at DeccanFarmstay',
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
      'DeccanFarmstay is located at 6-95/A, Brahmanpalle, Venkatapur, Telangana 502334. You can view the exact live pin using our Google Maps link in the Contact section or on our Directions guide page.',
  },
  {
    question: 'How do I check availability and book directly?',
    answer:
      'Send your preferred check-in and check-out dates along with your guest count using the Booking Enquiry form, or message us directly on WhatsApp or call +91 93461 23497. You can also email decccanfarmstay@gmail.com.',
  },
  {
    question: 'Does DeccanFarmstay have a private swimming pool?',
    answer:
      'Yes. The property features a private blue mosaic-tiled swimming pool with stone decking and a stainless steel ladder set inside a walled, landscaped green lawn.',
  },
  {
    question: 'What indoor spaces are available for guests?',
    answer:
      'Guests can enjoy the panoramic glass conservatory pavilion (with wraparound lawn views, chandelier, timber-slat ceiling, fans, and AC) as well as the expansive air-conditioned main hall with sectional sofas, TV and floor speaker, wooden six-seater dining table, café nook, and pantry counter with sink.',
  },
  {
    question: 'Is the property suitable for families and small groups?',
    answer:
      'Yes. With a private walled garden, outdoor patio seating, dining area, and large indoor gathering hall, DeccanFarmstay is well suited for family weekends, reunions, and quiet group escapes.',
  },
  {
    question: 'How are bedroom options, guest capacity, and rates shared?',
    answer:
      'Exact accommodation details, bedroom configurations, group capacity, and current availability terms are confirmed directly when you reach out with your stay dates on WhatsApp (+91 93461 23497).',
  },
];
