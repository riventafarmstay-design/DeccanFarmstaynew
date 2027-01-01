import {NIGHT_SHOWCASE_PHOTOS} from '../data/farmstayData';
import {PropertyImage} from './PropertyImage';

export function NightShowcaseSection() {
  const [heroNight, terraceMain, poolPalms, poolWide, terraceAngle] = NIGHT_SHOWCASE_PHOTOS;

  return (
    <section id="evenings" className="py-24 sm:py-32 bg-[#0E0D0C] text-[#FDFCF9]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-8 border-b border-white/12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[#D5BA8C] mb-3">
              After Dusk
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#FDFCF9] leading-[1.1]">
              The Estate by <span className="italic text-[#D5BA8C] font-normal">Night</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#BDB6AA] max-w-md leading-relaxed">
            When evening settles over Venkatapur, underwater pool illumination, warm palm uplights,
            and Edison string lights transform the courtyard into a quiet private sanctuary.
          </p>
        </div>

        {/* Asymmetric editorial spread using all 5 newly uploaded night photographs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <figure className="lg:col-span-8 flex flex-col">
            <div className="relative overflow-hidden aspect-[16/10] bg-[#181614]">
              <PropertyImage
                src={heroNight.src}
                alt={heroNight.alt}
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
            <figcaption className="mt-3 text-xs text-[#BDB6AA] tracking-wide">
              {heroNight.label}
            </figcaption>
          </figure>

          <figure className="lg:col-span-4 flex flex-col">
            <div className="relative overflow-hidden aspect-[3/4] lg:aspect-auto lg:flex-1 bg-[#181614]">
              <PropertyImage
                src={terraceMain.src}
                alt={terraceMain.alt}
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
            <figcaption className="mt-3 text-xs text-[#BDB6AA] tracking-wide">
              {terraceMain.label}
            </figcaption>
          </figure>

          <figure className="lg:col-span-4 flex flex-col">
            <div className="relative overflow-hidden aspect-[4/3] bg-[#181614]">
              <PropertyImage
                src={poolPalms.src}
                alt={poolPalms.alt}
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
            <figcaption className="mt-3 text-xs text-[#BDB6AA] tracking-wide">
              {poolPalms.label}
            </figcaption>
          </figure>

          <figure className="lg:col-span-4 flex flex-col">
            <div className="relative overflow-hidden aspect-[4/3] bg-[#181614]">
              <PropertyImage
                src={poolWide.src}
                alt={poolWide.alt}
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
            <figcaption className="mt-3 text-xs text-[#BDB6AA] tracking-wide">
              {poolWide.label}
            </figcaption>
          </figure>

          <figure className="lg:col-span-4 flex flex-col">
            <div className="relative overflow-hidden aspect-[4/3] bg-[#181614]">
              <PropertyImage
                src={terraceAngle.src}
                alt={terraceAngle.alt}
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
            <figcaption className="mt-3 text-xs text-[#BDB6AA] tracking-wide">
              {terraceAngle.label}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
