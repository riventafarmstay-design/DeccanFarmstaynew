import {ArrowRight} from 'lucide-react';
import {BLOG_ARTICLES} from '../data/seoContent';
import {PropertyImage} from './PropertyImage';

export function JournalSection() {
  const featuredArticles = BLOG_ARTICLES.slice(0, 3);

  return (
    <section id="journal" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] text-[#8C6D3F] uppercase mb-3">
              Journal &amp; Travel Guides
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#1A1A1A] leading-[1.1]">
              Stories &amp; Planning Notes
            </h2>
          </div>

          <a
            href="./blog/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1A1A1A] hover:text-[#8C6D3F] transition-colors whitespace-nowrap shrink-0 py-2"
          >
            <span>View All Guides</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {featuredArticles.map((article) => (
            <article
              key={article.slug}
              className="group flex flex-col bg-white rounded-xl overflow-hidden border border-[#E5E1D9] transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/5"
            >
              <a
                href={article.href}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#F1EEE9] block"
              >
                <PropertyImage
                  src={article.image}
                  alt={article.alt}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </a>
              <div className="flex flex-col flex-1 p-6">
                <p className="text-xs text-[#8C6D3F] font-medium mb-2">
                  {article.category} · {article.readTime}
                </p>
                <h3 className="font-serif text-2xl font-medium text-[#1A1A1A] leading-snug">
                  <a href={article.href} className="hover:text-[#8C6D3F] transition-colors">
                    {article.title}
                  </a>
                </h3>
                <p className="mt-3 text-sm text-[#5A5A5A] leading-relaxed">{article.excerpt}</p>
                <a
                  href={article.href}
                  className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#1A1A1A] hover:text-[#8C6D3F] transition-colors"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Extra links to remaining SEO articles */}
        <div className="mt-10 pt-8 border-t border-[#E5E1D9] flex flex-wrap items-center justify-between gap-4 text-sm text-[#5A5A5A]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {BLOG_ARTICLES.slice(3).map((article) => (
              <a
                key={article.slug}
                href={article.href}
                className="text-[#1A1A1A] hover:text-[#8C6D3F] underline underline-offset-4 transition-colors"
              >
                {article.title}
              </a>
            ))}
          </div>
          <a
            href="./directions-venkatapur.html"
            className="font-medium text-[#8C6D3F] hover:text-[#1A1A1A] transition-colors whitespace-nowrap shrink-0"
          >
            Directions Guide →
          </a>
        </div>
      </div>
    </section>
  );
}
