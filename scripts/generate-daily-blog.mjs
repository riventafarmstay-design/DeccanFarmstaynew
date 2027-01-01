import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const POSTS_PATH = path.join(ROOT, 'public/blog/posts.json');
const TOPICS_PATH = path.join(ROOT, 'scripts/seo-topics.json');
const BLOG_DIR = path.join(ROOT, 'public/blog');
const BLOG_INDEX_PATH = path.join(BLOG_DIR, 'index.html');
const SITEMAP_PATH = path.join(ROOT, 'public/sitemap.xml');

const SITE_URL = 'https://www.deccanstays.com';
const DRY_RUN = process.argv.includes('--dry-run');

const VERIFIED_FACTS = `
- Property name: DeccanFarmstay
- Address: 6-95/A, Brahmanpalle, Venkatapur, Telangana 502334, India (near Toopran / Tupran, Medak district, North of Hyderabad)
- Phone & WhatsApp: +91 93461 23497 (https://wa.me/919346123497)
- Email: decccanfarmstay@gmail.com
- Google Maps link: https://maps.app.goo.gl/RcviLmpAVvjKGCVr9
- Instagram: https://www.instagram.com/deccanfarmstay?jplx=MTg1NDBobWh4N2lvZg%3D%3D&utm_source=qr
- Verified outdoor features: Private blue mosaic-tiled swimming pool with stone decking and stainless steel ladder, walled white perimeter for privacy, manicured green lawn, marigold flowering borders, palm trees, shaded outdoor patio table and chairs off the villa doors.
- Verified indoor features: Panoramic glass conservatory lounge pavilion with floor-to-ceiling windows, timber-slat ceiling, crystal chandelier, fans, split AC, sofas and navy armchairs; spacious double-height air-conditioned main hall with sectional sofas, warm recessed cove lighting, mounted flat-screen TV on dark wood panel, dedicated floor speaker, pool-view horizontal window, wooden six-seater dining table, woven café corner, compact pantry counter fitted with sink; quiet twin-sofa seating nook; sunlit reading corner with deep navy armchairs under botanical artwork.
- CRITICAL RULES: NEVER invent prices, tariffs, discounts, bedroom counts, bed types, guest capacity limits, exact travel distances/drive times in minutes or km, star ratings, guest reviews, food catering menus, Wi-Fi speeds, bonfire/barbecue setups, or unconfirmed amenities. Always state that bedroom configurations, group capacity, check-in timings, and rates are confirmed directly on WhatsApp (+91 93461 23497).
`.trim();

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatDisplayDate(date) {
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  });
}

function formatIsoDate(date) {
  const ist = new Date(date.getTime() + 5.5 * 60 * 60 * 1000);
  return ist.toISOString().slice(0, 10);
}

function sanitizeGeneratedHtml(raw) {
  return String(raw ?? '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/\son[a-z]+\s*=\s*"[^"]*"/gi, '')
    .replace(/\son[a-z]+\s*=\s*'[^']*'/gi, '')
    .trim();
}

async function generateWithGemini(topic, publishedDate) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const prompt = `
Write a luxury, trustworthy, SEO-optimised travel guide article for DeccanFarmstay targeting the primary keyword: "${topic.keyword}".

Title: "${topic.title}"
Category: "${topic.category}"
Angle: "${topic.angle}"
Publish Date: "${publishedDate}"

Strict verified property facts (use ONLY these facts — do not fabricate anything else):
${VERIFIED_FACTS}

Return ONLY valid JSON with these exact keys (no markdown fences):
{
  "metaTitle": "50-62 chars branded SEO title",
  "metaDescription": "130-158 chars natural summary with call to action",
  "excerpt": "1 concise engaging sentence for the blog index card (120-165 chars)",
  "readTime": "4 min read",
  "bodyHtml": "Clean semantic HTML fragment using only <p>, <h2>, <ul>, <li>, <strong>, and <a> (internal links like ../directions-venkatapur.html or ../faq.html or ./farmhouse-in-toopran-private-pool.html). About 450-650 words. Do NOT include <h1>, hero image, or CTA box — the page template wraps those."
}
`.trim();

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({
      contents: [{parts: [{text: prompt}]}],
      generationConfig: {
        temperature: 0.7,
        responseMimeType: 'application/json',
      },
    }),
  });

  if (!res.ok) {
    console.warn(`Gemini API returned HTTP ${res.status}; falling back to curated template.`);
    return null;
  }

  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) return null;

  const cleaned = text.replace(/^```json\s*/i, '').replace(/\s*```$/, '').trim();
  const parsed = JSON.parse(cleaned);
  if (!parsed?.metaTitle || !parsed?.metaDescription || !parsed?.bodyHtml) {
    return null;
  }

  return {
    metaTitle: String(parsed.metaTitle).slice(0, 70),
    metaDescription: String(parsed.metaDescription).slice(0, 165),
    excerpt: String(parsed.excerpt || parsed.metaDescription).slice(0, 180),
    readTime: String(parsed.readTime || '4 min read'),
    bodyHtml: sanitizeGeneratedHtml(parsed.bodyHtml),
  };
}

function generateFallbackArticle(topic) {
  const kw = escapeHtml(topic.keyword);
  const metaTitle = `${topic.title.slice(0, 44).trim()} – DeccanFarmstay`;
  const metaDescription = `${topic.title}. Explore DeccanFarmstay in Brahmanpalle, Venkatapur (502334) near Toopran — private pool, glass conservatory, and AC great hall.`;
  const excerpt = `A practical guide for guests searching ${topic.keyword} around Toopran, Venkatapur, and Telangana — featuring verified DeccanFarmstay spaces.`;

  const bodyHtml = `
      <p>
        Guests searching for a <strong>${kw}</strong> often want the same promise: genuine
        countryside calm, clean private facilities, and honest photographs that reflect what awaits
        upon arrival. Located at <strong>6-95/A, Brahmanpalle, Venkatapur, Telangana 502334</strong>,
        DeccanFarmstay offers a walled estate near Toopran designed for families and small groups.
      </p>

      <h2>What Awaits Inside the Estate</h2>
      <p>
        ${escapeHtml(topic.angle)} Rather than crowding guests into shared resort spaces, the
        grounds remain exclusively yours — combining manicured greenery, open skies, and cool
        air-conditioned living zones under one roof.
      </p>

      <ul>
        <li><strong>Private mosaic swimming pool:</strong> Blue mosaic-tiled pool with stone coping and a stainless steel ladder set inside a walled green lawn framed by palms and flowering marigold beds.</li>
        <li><strong>Glass conservatory pavilion:</strong> Floor-to-ceiling windows wrapping around a sunlit lounge with a dark timber-slat ceiling, crystal chandelier, fans, split AC, and garden views.</li>
        <li><strong>Spacious AC great hall:</strong> Double-height living space featuring sectional sofas, recessed cove lighting, flat-screen TV on a timber panel, dedicated floor speaker, six-seater wooden dining table, café corner, and pantry counter with sink.</li>
        <li><strong>Quiet reading corners:</strong> Tucked-away twin-sofa seating nook and sunlit navy armchairs beneath botanical wall art for slower afternoons.</li>
      </ul>

      <h2>Planning Your Visit Smoothly</h2>
      <p>
        Because travel times vary depending on your starting neighbourhood around Toopran, Medak,
        or North Hyderabad, we recommend checking live navigation directly through our
        <a href="../directions-venkatapur.html" style="text-decoration: underline;">Directions &amp; Map Guide</a>
        before leaving. You can also browse common guest answers on our
        <a href="../faq.html" style="text-decoration: underline;">FAQ page</a> or read our guide to a
        <a href="./farmhouse-in-toopran-private-pool.html" style="text-decoration: underline;">private pool farmhouse in Toopran</a>.
      </p>

      <h2>Direct Enquiry &amp; Confirmation</h2>
      <p>
        Exact bedroom configurations, maximum group capacity, check-in timings, and availability
        terms are confirmed directly when you enquire with your dates on WhatsApp at
        <strong>+91 93461 23497</strong> or email <strong>decccanfarmstay@gmail.com</strong>.
      </p>
  `.trim();

  return {metaTitle, metaDescription, excerpt, readTime: '4 min read', bodyHtml};
}

function buildArticleHtml({slug, topic, content, publishedDate, isoDate, relatedPosts}) {
  const canonical = `${SITE_URL}/blog/${slug}.html`;
  const imageAbs = `${SITE_URL}/assets/aistudio/${topic.image}`;
  const relatedCards = relatedPosts
    .slice(0, 3)
    .map(
      (post) => `          <a class="card" href="./${escapeHtml(post.slug)}.html">
            <img src="${escapeHtml(post.image.replace(/^\.\//, '../'))}" alt="${escapeHtml(post.alt)}" loading="lazy" />
            <div class="card-content">
              <h3 class="card-title">${escapeHtml(post.title)}</h3>
              <span class="card-link">Read Guide →</span>
            </div>
          </a>`
    )
    .join('\n');

  const jsonLd = JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: topic.title,
      description: content.metaDescription,
      image: imageAbs,
      datePublished: isoDate,
      dateModified: isoDate,
      author: {'@type': 'Organization', name: 'DeccanFarmstay'},
      publisher: {'@type': 'Organization', name: 'DeccanFarmstay'},
      mainEntityOfPage: canonical,
    },
    null,
    8
  );

  const breadcrumbLd = JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/`},
        {'@type': 'ListItem', position: 2, name: 'Journal', item: `${SITE_URL}/blog/`},
        {'@type': 'ListItem', position: 3, name: topic.title, item: canonical},
      ],
    },
    null,
    8
  );

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(content.metaTitle)}</title>
    <meta name="description" content="${escapeHtml(content.metaDescription)}" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="${canonical}" />
    <link rel="icon" href="../favicon.ico" sizes="any" />
    <link rel="icon" type="image/png" sizes="32x32" href="../favicon-32x32.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="../apple-touch-icon.png" />
    <link rel="manifest" href="../site.webmanifest" />
    <meta property="og:site_name" content="DeccanFarmstay" />
    <meta property="og:type" content="article" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:title" content="${escapeHtml(topic.title)}" />
    <meta property="og:description" content="${escapeHtml(content.metaDescription)}" />
    <meta property="og:image" content="${imageAbs}" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">
${jsonLd}
    </script>
    <script type="application/ld+json">
${breadcrumbLd}
    </script>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,500;0,6..96,600;1,6..96,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />
    <link rel="stylesheet" href="../seo.css" />
  </head>
  <body>
    <header class="site-header">
      <div class="header-inner">
        <a href="../" class="brand">DeccanFarmstay</a>
        <nav class="nav-links" aria-label="Primary">
          <a href="../">Home</a>
          <a href="../#stay">Stay</a>
          <a href="../#gallery">Gallery</a>
          <a href="./">Journal</a>
          <a href="../faq.html">FAQ</a>
          <a href="../directions-venkatapur.html">Directions</a>
        </nav>
        <a href="../#booking" class="btn btn-primary">Reserve</a>
      </div>
    </header>

    <main class="article-container article-body">
      <div class="breadcrumb"><a href="../">Home</a> / <a href="./">Journal</a> / ${escapeHtml(topic.category)}</div>
      <p class="kicker">${escapeHtml(topic.category)}</p>
      <h1>${escapeHtml(topic.title)}</h1>
      <p class="meta">Published ${escapeHtml(publishedDate)} · ${escapeHtml(content.readTime)} · DeccanFarmstay Editorial</p>

      <figure class="hero-figure">
        <img
          src="../assets/aistudio/${escapeHtml(topic.image)}"
          alt="${escapeHtml(topic.alt)}"
        />
        <figcaption>Actual photography from DeccanFarmstay at 6-95/A, Brahmanpalle, Venkatapur, Telangana 502334.</figcaption>
      </figure>

      ${content.bodyHtml}

      <div class="cta-box">
        <h3>Reserve Your Private Farmhouse Stay</h3>
        <p>Enquire directly with your dates and group size for room details and availability.</p>
        <div class="cta-actions">
          <a href="https://wa.me/919346123497" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            WhatsApp +91 93461 23497
          </a>
          <a href="../#booking" class="btn btn-outline">Send Enquiry</a>
        </div>
      </div>
    </main>

    <section class="related-section">
      <div class="container">
        <p class="kicker">Keep Reading</p>
        <h2 style="margin-top: 0;">More from DeccanFarmstay</h2>
        <div class="related-grid">
${relatedCards}
        </div>
      </div>
    </section>

    <footer class="site-footer">
      <div class="footer-inner">
        <div>
          <strong style="font-family: var(--serif); font-size: 22px; color: #FAF8F4;">DeccanFarmstay</strong>
          <p style="margin: 8px 0 0;">6-95/A, Brahmanpalle, Venkatapur, Telangana 502334</p>
        </div>
        <div class="footer-links">
          <a href="../">Home</a>
          <a href="./">Journal</a>
          <a href="../faq.html">FAQ</a>
          <a href="../directions-venkatapur.html">Directions</a>
          <a href="../sitemap.xml">Sitemap</a>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} DeccanFarmstay. All rights reserved.</span>
        <span>+91 93461 23497 · decccanfarmstay@gmail.com</span>
      </div>
    </footer>
  </body>
</html>
`;
}

function renderIndexCards(posts) {
  return posts
    .map((post, idx) => {
      const href = `./${post.slug}.html`;
      const img = post.image.replace(/^\.\//, '../');
      return `        <a class="card" href="${escapeHtml(href)}">
          <img
            src="${escapeHtml(img)}"
            alt="${escapeHtml(post.alt)}"
            loading="${idx === 0 ? 'eager' : 'lazy'}"
          />
          <div class="card-content">
            <p class="kicker">${escapeHtml(post.category)} · ${escapeHtml(post.readTime)}</p>
            <h2 class="card-title">${escapeHtml(post.title)}</h2>
            <p class="card-excerpt">
              ${escapeHtml(post.excerpt)}
            </p>
            <span class="card-link">Read Guide →</span>
          </div>
        </a>`;
    })
    .join('\n\n');
}

function updateSitemap(slug, isoDate) {
  const loc = `${SITE_URL}/blog/${slug}.html`;
  let xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
  if (xml.includes(`<loc>${loc}</loc>`)) return xml;

  const entry = `  <url>
    <loc>${loc}</loc>
    <lastmod>${isoDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>\n`;

  xml = xml.replace('</urlset>', `${entry}</urlset>`);
  return xml;
}

async function main() {
  const manifest = JSON.parse(fs.readFileSync(POSTS_PATH, 'utf8'));
  const topics = JSON.parse(fs.readFileSync(TOPICS_PATH, 'utf8'));
  const existingSlugs = new Set(manifest.posts.map((p) => p.slug));

  const now = new Date();
  const isoDate = formatIsoDate(now);
  const publishedDate = formatDisplayDate(now);

  // Pick next unpublished topic; if all are published, cycle with a fresh dated slug
  let selectedTopic = topics.find((t) => !existingSlugs.has(t.slug));
  let finalSlug = selectedTopic?.slug;

  if (!selectedTopic) {
    const cycleIndex = manifest.posts.length % topics.length;
    selectedTopic = {...topics[cycleIndex]};
    finalSlug = `${selectedTopic.slug}-${isoDate}`;
    selectedTopic.title = `${selectedTopic.title} (${publishedDate})`;
  }

  let content = null;
  try {
    content = await generateWithGemini(selectedTopic, publishedDate);
  } catch (err) {
    console.warn('Gemini generation error, using curated fallback:', err.message);
  }
  if (!content) {
    content = generateFallbackArticle(selectedTopic);
  }

  const newPostEntry = {
    slug: finalSlug,
    href: `./blog/${finalSlug}.html`,
    category: selectedTopic.category,
    readTime: content.readTime,
    publishedDate,
    isoDate,
    keyword: selectedTopic.keyword,
    title: selectedTopic.title,
    excerpt: content.excerpt,
    image: `./assets/aistudio/${selectedTopic.image}`,
    alt: selectedTopic.alt,
  };

  const articleHtml = buildArticleHtml({
    slug: finalSlug,
    topic: selectedTopic,
    content,
    publishedDate,
    isoDate,
    relatedPosts: manifest.posts,
  });

  const updatedPosts = [newPostEntry, ...manifest.posts];

  if (DRY_RUN) {
    console.log('[DRY RUN] Would publish:', {
      slug: finalSlug,
      keyword: selectedTopic.keyword,
      title: selectedTopic.title,
      publishedDate,
      usedGemini: Boolean(process.env.GEMINI_API_KEY),
      articleBytes: articleHtml.length,
      totalPostsAfter: updatedPosts.length,
    });
    return;
  }

  // 1. Write article HTML
  const articlePath = path.join(BLOG_DIR, `${finalSlug}.html`);
  fs.writeFileSync(articlePath, articleHtml, 'utf8');

  // 2. Update posts.json
  fs.writeFileSync(POSTS_PATH, JSON.stringify({posts: updatedPosts}, null, 2) + '\n', 'utf8');

  // 3. Update public/blog/index.html between markers
  const indexHtml = fs.readFileSync(BLOG_INDEX_PATH, 'utf8');
  const startMarker = '<!-- BLOG_CARDS_START -->';
  const endMarker = '<!-- BLOG_CARDS_END -->';
  const startIdx = indexHtml.indexOf(startMarker);
  const endIdx = indexHtml.indexOf(endMarker);
  if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) {
    throw new Error('Missing BLOG_CARDS_START / BLOG_CARDS_END markers in public/blog/index.html');
  }
  const updatedIndex =
    indexHtml.slice(0, startIdx + startMarker.length) +
    '\n' +
    renderIndexCards(updatedPosts) +
    '\n        ' +
    indexHtml.slice(endIdx);
  fs.writeFileSync(BLOG_INDEX_PATH, updatedIndex, 'utf8');

  // 4. Update public/sitemap.xml
  const updatedSitemap = updateSitemap(finalSlug, isoDate);
  fs.writeFileSync(SITEMAP_PATH, updatedSitemap, 'utf8');

  console.log(`Published daily blog: public/blog/${finalSlug}.html (${selectedTopic.keyword})`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
