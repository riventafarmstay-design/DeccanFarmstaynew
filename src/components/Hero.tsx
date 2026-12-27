import {ArrowDownRight} from 'lucide-react';
import {BRAND_ASSETS} from '../data/farmstayData';
import {PropertyImage} from './PropertyImage';

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] sm:min-h-screen w-full flex items-end overflow-hidden bg-[#141414]"
    >
      {/* Hero photograph: private swimming pool & flowering garden */}
      <PropertyImage
        src={BRAND_ASSETS.poolPerimeter}
        alt="DeccanFarmstay private blue mosaic swimming pool bordered by marigold flowers, palms, lawn, and open sky"
        loading="eager"
        className="absolute inset-0 w-full h-full object-cover object-center animate-slow-zoom"
      />

      {/* Refined obsidian gradient scrim for crisp StayVista-style editorial legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/15"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/15 to-transparent"
      />

      {/* Hero Editorial Copy */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pt-32 pb-16 sm:pb-24">
        <div className="max-w-3xl">
          <p className="animate-hero-fade text-xs sm:text-sm font-medium tracking-[0.2em] text-[#DFC79E] mb-4 uppercase">
            Private Villa &amp; Farmstay · Venkatapur, Telangana
          </p>

          <h1 className="animate-hero-fade font-serif text-white text-[clamp(2.75rem,6vw,4.9rem)] font-medium leading-[1.06] tracking-[-0.01em]">
            Escape the Ordinary. Experience the Deccan.
          </h1>

          <p className="animate-hero-fade-delay-1 mt-5 max-w-xl text-base sm:text-lg text-white/90 leading-relaxed">
            Reconnect with nature, slow down and discover the beauty of countryside living at
            DeccanFarmstay.
          </p>

          <div className="animate-hero-fade-delay-2 mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#booking"
              className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-medium rounded-md bg-white text-[#1A1A1A] hover:bg-[#F8F7F4] shadow-sm transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[46px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Book Your Stay
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium rounded-md border border-white/60 text-white bg-black/25 backdrop-blur-sm hover:bg-white/15 transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[46px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Explore Our Farmstay</span>
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
