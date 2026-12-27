import {BRAND_ASSETS} from '../data/farmstayData';
import {PropertyImage} from './PropertyImage';

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Copy + Official Crest Logo */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="mb-8 inline-block rounded-xl bg-[#FAF8F2] p-3 border border-[#E5E1D9] max-w-[205px]">
              <PropertyImage
                src={BRAND_ASSETS.logo}
                alt="Official DeccanFarmstay emblem featuring hills, sunrise, villa, and leaves"
                className="w-full h-auto object-contain mix-blend-multiply"
                fallbackLabel="DeccanFarmstay"
              />
            </div>

            <p className="text-xs font-medium tracking-[0.18em] text-[#8C6D3F] uppercase mb-3">
              About DeccanFarmstay
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#1A1A1A] leading-[1.12] tracking-[-0.01em]">
              A Little Escape. A Lot of Nature.
            </h2>

            <div className="mt-6 space-y-5 text-base sm:text-[17px] text-[#5A5A5A] leading-[1.7] max-w-[60ch]">
              <p>
                DeccanFarmstay is a peaceful countryside destination crafted for unhurried days,
                open skies, and meaningful time together. Tucked within a walled green lawn framed
                by palms and flowering borders, it offers a refreshing alternative to crowded city
                hotels.
              </p>
              <p>
                Spend your morning beside the blue mosaic pool, unwind in the sunlit glass
                conservatory, and gather in the expansive air-conditioned living hall as evening
                settles in. Whether you are visiting with family or a close group of friends, every
                space invites you to slow down and enjoy the moment.
              </p>
            </div>

            <div className="mt-9 pt-7 border-t border-[#E5E1D9] grid grid-cols-2 sm:grid-cols-3 gap-6">
              <div>
                <p className="font-serif text-2xl font-medium text-[#1A1A1A]">Private Pool</p>
                <p className="mt-1 text-xs text-[#5A5A5A]">Mosaic-tiled with stone deck</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-medium text-[#1A1A1A]">Glass Pavilion</p>
                <p className="mt-1 text-xs text-[#5A5A5A]">Panoramic lawn &amp; pool views</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-serif text-2xl font-medium text-[#1A1A1A]">Grand Hall</p>
                <p className="mt-1 text-xs text-[#5A5A5A]">AC lounge, dining &amp; pantry</p>
              </div>
            </div>
          </div>

          {/* Villa & Glass Pavilion Poolside Exterior */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="relative overflow-hidden rounded-xl aspect-[4/3] lg:aspect-[5/4] bg-[#F1EEE9]">
              <PropertyImage
                src={BRAND_ASSETS.heroExterior}
                alt="DeccanFarmstay white villa, glass conservatory pavilion, green lawn, and blue tiled swimming pool"
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
            <p className="mt-3 text-xs text-[#5A5A5A] tracking-wide">
              The main villa, glass conservatory pavilion, and poolside lawn at DeccanFarmstay.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
