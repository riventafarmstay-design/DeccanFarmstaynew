import {useState} from 'react';
import {ArrowRight, ChevronDown} from 'lucide-react';
import {FAQ_ENTRIES} from '../data/seoContent';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-24 sm:py-32 bg-[#F5F2EC] text-[#161412] border-t border-[#E2DDD2]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.2em] text-[#9A7B4F] mb-3 uppercase">
              Guest Questions
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#161412] leading-[1.08]">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#5F584E] leading-relaxed">
              Clear answers about our location in Brahmanpalle, Venkatapur near Toopran and
              Hyderabad, verified amenities, and direct reservation enquiries.
            </p>
            <a
              href="./faq.html"
              className="mt-6 inline-flex items-center gap-2 text-[13px] font-medium tracking-[0.04em] text-[#161412] hover:text-[#9A7B4F] transition-colors"
            >
              <span>Full FAQ &amp; Booking Guide</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#E2DDD2] border-t border-b border-[#E2DDD2]">
            {FAQ_ENTRIES.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full py-6 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A7B4F]"
                  >
                    <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#161412] leading-snug">
                      {item.question}
                    </h3>
                    <ChevronDown
                      className={`w-5 h-5 text-[#9A7B4F] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-6 pr-8 text-sm sm:text-[15px] text-[#5F584E] leading-relaxed">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
