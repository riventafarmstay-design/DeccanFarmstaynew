import {BRAND_ASSETS} from '../data/farmstayData';
import {PropertyImage} from './PropertyImage';

export function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32 bg-[#FDFCF9] text-[#161412]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="mb-8 inline-block bg-[#FAF7F0] p-3 border border-[#E2DDD2] max-w-[180px]">
              <PropertyImage
                src={BRAND_ASSETS.logo}
                alt="Official DeccanFarmstay emblem featuring hills, sunrise, villa, and leaves"
                className="w-full h-auto object-contain mix-blend-multiply"
                fallbackLabel="DeccanFarmstay"
              />
            </div>

            <p className="text-xs font-medium tracking-[0.2em] text-[#9A7B4F] mb-3.5">
              The Estate
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#161412] leading-[1.12] tracking-[-0.015em]">
              Space, Light, and Unhurried <span className="italic font-normal">Calm</span>.
            </h2>

            <div className="mt-6 space-y-5 text-[15.5px] sm:text-base text-[#5F584E] leading-[1.8] max-w-[58ch]">
              <p>
                Set inside a quiet walled lawn in Brahmanpalle, Venkatapur — serving guests seeking
                a private farmhouse near Hyderabad and Toopran — DeccanFarmstay offers a serene
                alternative to crowded resorts.
              </p>
              <p>
                Move effortlessly from morning tea off the villa patio to sunny swims in the blue
                mosaic pool, afternoons inside the panoramic glass conservatory, and warm evenings
                under the Edison-lit courtyard terrace.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-[#E2DDD2] flex flex-wrap gap-x-10 gap-y-5">
              <div>
                <p className="font-serif text-xl text-[#161412]">Walled Privacy</p>
                <p className="mt-1 text-xs text-[#5F584E]">Exclusively for your group</p>
              </div>
              <div>
                <p className="font-serif text-xl text-[#161412]">Day &amp; Night</p>
                <p className="mt-1 text-xs text-[#5F584E]">Illuminated pool &amp; terrace</p>
              </div>
              <div>
                <p className="font-serif text-xl text-[#161412]">Direct Hosting</p>
                <p className="mt-1 text-xs text-[#5F584E]">Quick WhatsApp booking</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="relative overflow-hidden aspect-[4/3] lg:aspect-[5/4] bg-[#ECE7DE]">
              <PropertyImage
                src={BRAND_ASSETS.heroExterior}
                alt="DeccanFarmstay white villa, glass conservatory pavilion, green lawn, and blue tiled swimming pool"
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
            <p className="mt-3.5 text-xs text-[#5F584E] tracking-wide">
              The main villa, glass conservatory pavilion, and manicured lawn at DeccanFarmstay.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
