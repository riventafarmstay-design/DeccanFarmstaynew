import {useEffect, useMemo, useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {BLOG_ARTICLES, type BlogArticleSummary} from '../data/seoContent';
import {PropertyImage} from './PropertyImage';

interface PostManifestEntry {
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

const rawBaseUrl = import.meta.env?.BASE_URL ?? './';
const baseUrl = rawBaseUrl.endsWith('/') ? rawBaseUrl : `${rawBaseUrl}/`;

function normalizePostUrl(path: string): string {
  if (/^(https?:|\/)/.test(path)) return path;
  const cleaned = path.replace(/^\.\//, '');
  return `${baseUrl}${cleaned}`;
}

export function JournalSection() {
  const [articles, setArticles] = useState<BlogArticleSummary[]>(BLOG_ARTICLES);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  useEffect(() => {
    let active = true;
    fetch(`${baseUrl}blog/posts.json`, {cache: 'no-store'})
      .then((res) => (res.ok ? res.json() : null))
      .then((data: {posts?: PostManifestEntry[]} | null) => {
        if (!active || !data?.posts || !Array.isArray(data.posts) || data.posts.length === 0) {
          return;
        }
        const normalized: BlogArticleSummary[] = data.posts.map((post) => ({
          ...post,
          href: normalizePostUrl(post.href),
          image: normalizePostUrl(post.image),
        }));
        setArticles(normalized);
      })
      .catch(() => {
        // Keep bundled fallback articles seamlessly
      });
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(articles.map((item) => item.category)));
    return ['All', ...unique.slice(0, 4)];
  }, [articles]);

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'All') return articles;
    return articles.filter((item) => item.category === selectedCategory);
  }, [articles, selectedCategory]);

  const [leadArticle, ...restArticles] = filteredArticles;
  const gridArticles = restArticles.slice(0, 3);

  return (
    <section
      id="journal"
      className="py-24 sm:py-32 bg-[#FDFCF9] text-[#161412] border-t border-[#E2DDD2]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-8 border-b border-[#E2DDD2]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[#9A7B4F] mb-3 uppercase">
              The Journal
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#161412] leading-[1.08]">
              Countryside Guides &amp; Stories
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5F584E] leading-relaxed">
              Travel guides covering private pool farmhouses in Hyderabad, Toopran, Venkatapur,
              and Brahmanpalle — updated automatically every day.
            </p>
          </div>

          <a
            href={`${baseUrl}blog/`}
            className="inline-flex items-center gap-2 text-[13px] font-medium tracking-[0.04em] text-[#161412] hover:text-[#9A7B4F] transition-colors whitespace-nowrap shrink-0 py-2"
          >
            <span>All {articles.length} Guides</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter journal guides"
          className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-10"
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 text-xs sm:text-[13px] font-medium rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
                  isActive
                    ? 'bg-[#161412] text-[#FDFCF9]'
                    : 'bg-transparent text-[#5F584E] border border-[#E2DDD2] hover:border-[#9A7B4F] hover:text-[#161412]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Featured Lead Story */}
        {leadArticle && (
          <article className="group grid grid-cols-1 lg:grid-cols-12 bg-white border border-[#E2DDD2] mb-10 overflow-hidden transition-colors duration-300 hover:border-[#9A7B4F] items-stretch">
            <a
              href={leadArticle.href}
              className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] bg-[#ECE7DE] overflow-hidden block"
            >
              <PropertyImage
                src={leadArticle.image}
                alt={leadArticle.alt}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </a>
            <div className="lg:col-span-5 flex flex-col justify-center p-7 sm:p-10">
              <p className="text-xs font-medium text-[#9A7B4F] tracking-[0.08em]">
                {leadArticle.category} · {leadArticle.publishedDate} · {leadArticle.readTime}
              </p>
              <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-medium text-[#161412] leading-[1.2]">
                <a href={leadArticle.href} className="hover:text-[#9A7B4F] transition-colors">
                  {leadArticle.title}
                </a>
              </h3>
              <p className="mt-4 text-sm sm:text-[15px] text-[#5F584E] leading-relaxed">
                {leadArticle.excerpt}
              </p>
              <a
                href={leadArticle.href}
                className="mt-7 inline-flex items-center gap-2 text-[13px] font-medium tracking-[0.04em] text-[#161412] hover:text-[#9A7B4F] transition-colors"
              >
                <span>Read Featured Guide</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        )}

        {/* Secondary Articles Grid */}
        {gridArticles.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {gridArticles.map((article) => (
              <article
                key={article.slug}
                className="group flex flex-col bg-white border border-[#E2DDD2] overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:border-[#9A7B4F]"
              >
                <a
                  href={article.href}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#ECE7DE] block"
                >
                  <PropertyImage
                    src={article.image}
                    alt={article.alt}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </a>
                <div className="flex flex-col flex-1 p-6">
                  <p className="text-xs text-[#9A7B4F] font-medium">
                    {article.category} · {article.readTime}
                  </p>
                  <h3 className="mt-2 font-serif text-xl sm:text-2xl font-medium text-[#161412] leading-snug">
                    <a href={article.href} className="hover:text-[#9A7B4F] transition-colors">
                      {article.title}
                    </a>
                  </h3>
                  <p className="mt-3 text-sm text-[#5F584E] leading-relaxed">{article.excerpt}</p>
                  <a
                    href={article.href}
                    className="mt-auto pt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#161412] hover:text-[#9A7B4F] transition-colors"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Quick Local SEO Links Bar */}
        <div className="mt-10 pt-8 border-t border-[#E2DDD2] flex flex-wrap items-center justify-between gap-4 text-sm text-[#5F584E]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href={`${baseUrl}blog/farmhouse-in-hyderabad-private-pool-retreat.html`}
              className="text-[#161412] hover:text-[#9A7B4F] underline underline-offset-4 transition-colors"
            >
              Farmhouse in Hyderabad
            </a>
            <a
              href={`${baseUrl}blog/farmhouse-in-hyderabad-with-night-pool-and-terrace.html`}
              className="text-[#161412] hover:text-[#9A7B4F] underline underline-offset-4 transition-colors"
            >
              Night Pool &amp; Terrace
            </a>
            <a
              href={`${baseUrl}blog/farmhouse-in-toopran-private-pool.html`}
              className="text-[#161412] hover:text-[#9A7B4F] underline underline-offset-4 transition-colors"
            >
              Farmhouse in Toopran
            </a>
            <a
              href={`${baseUrl}blog/farmhouse-near-me-telangana-guide.html`}
              className="text-[#161412] hover:text-[#9A7B4F] underline underline-offset-4 transition-colors"
            >
              Farmhouse Near Me
            </a>
          </div>
          <a
            href={`${baseUrl}directions-venkatapur.html`}
            className="font-medium text-[#9A7B4F] hover:text-[#161412] transition-colors whitespace-nowrap shrink-0"
          >
            Directions Guide →
          </a>
        </div>
      </div>
    </section>
  );
}
