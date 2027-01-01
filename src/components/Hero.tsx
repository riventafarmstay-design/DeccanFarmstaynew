import {ArrowDownRight} from 'lucide-react';
import {BRAND_ASSETS} from '../data/farmstayData';
import {PropertyImage} from './PropertyImage';

const ESTATE_HIGHLIGHTS = [
  {title: 'Private Pool', detail: 'Day & illuminated night views'},
  {title: 'Glass Conservatory', detail: 'Panoramic garden pavilion'},
  {title: 'Edison-Lit Terrace', detail: 'Open-air evening courtyard'},
  {title: 'AC Suites & Hall', detail: 'Walkthrough videos below'},
];

export function Hero() {
  return (
    <>
      <section
        id="home"
        className="relative h-[86vh] min-h-[580px] sm:h-[90vh] w-full flex items-end overflow-hidden bg-[#161412]"
      >
        {/* Crisp, unscaled, brightly rendered banner photograph */}
        <PropertyImage
          src={BRAND_ASSETS.poolPerimeter}
          alt="DeccanFarmstay private blue mosaic swimming pool bordered by marigold flowers, palms, lawn, and open sky"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Minimal bottom-only gradient so the swimming pool, flowers, and sky remain crystal clear */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-black/68 via-black/22 to-transparent"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pb-10 sm:pb-16">
          <div className="max-w-2xl">
            <p className="animate-hero-fade text-xs sm:text-[13px] font-medium tracking-[0.2em] text-white/95 mb-3">
              Brahmanpalle · Venkatapur · Hyderabad &amp; Toopran
            </p>

            <h1 className="animate-hero-fade font-serif text-white text-[clamp(2.4rem,5.2vw,4.35rem)] font-medium leading-[1.06] tracking-[-0.015em] drop-shadow-sm">
              Quiet Luxury in the <span className="italic font-normal">Deccan</span>
            </h1>

            <p className="animate-hero-fade-delay-1 mt-4 max-w-lg text-[15.5px] sm:text-[17px] text-white/92 leading-relaxed">
              A private walled farmhouse retreat featuring a mosaic swimming pool, glass
              conservatory, illuminated courtyard terrace, and serene air-conditioned interiors.
            </p>

            <div className="animate-hero-fade-delay-2 mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#booking"
                className="inline-flex items-center justify-center px-7 py-3.5 text-[13px] font-medium tracking-[0.05em] rounded-[2px] bg-[#FDFCF9] text-[#161412] hover:bg-[#F5F2EC] transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[46px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Reserve Your Stay
              </a>
              <a
                href="#video-tours"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[13px] font-medium tracking-[0.05em] rounded-[2px] border border-white/75 text-white bg-black/20 backdrop-blur-[2px] hover:bg-white/15 transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[46px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Watch Room Tours</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Clean porcelain highlights strip BELOW the banner image — zero obstruction */}
      <div className="bg-[#FDFCF9] border-b border-[#E2DDD2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {ESTATE_HIGHLIGHTS.map((item) => (
            <div key={item.title} className="min-w-0">
              <p className="font-serif text-lg sm:text-xl text-[#161412] font-medium leading-tight">
                {item.title}
              </p>
              <p className="mt-1 text-xs text-[#5F584E] tracking-wide">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
