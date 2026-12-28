import {useState} from 'react';
import {ArrowRight, ChevronDown} from 'lucide-react';
import {FAQ_ENTRIES} from '../data/seoContent';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 sm:py-28 bg-[#F8F7F4]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.18em] text-[#8C6D3F] uppercase mb-3">
              Guest Questions
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#1A1A1A] leading-[1.1]">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#5A5A5A] leading-relaxed">
              Quick answers about our location in Brahmanpalle, Venkatapur, verified facilities, and
              direct booking enquiries.
            </p>
            <a
              href="./faq.html"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#1A1A1A] hover:text-[#8C6D3F] transition-colors"
            >
              <span>Full FAQ &amp; Booking Guide</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#E5E1D9] border-t border-b border-[#E5E1D9]">
            {FAQ_ENTRIES.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full py-6 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    <h3 className="font-serif text-2xl font-medium text-[#1A1A1A] leading-snug">
                      {item.question}
                    </h3>
                    <ChevronDown
                      className={`w-5 h-5 text-[#8C6D3F] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-6 pr-8 text-sm sm:text-[15px] text-[#5A5A5A] leading-relaxed">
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
