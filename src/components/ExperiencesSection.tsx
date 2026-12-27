import {EXPERIENCES} from '../data/farmstayData';
import {PropertyImage} from './PropertyImage';

export function ExperiencesSection() {
  const [featured, ...secondary] = EXPERIENCES;

  return (
    <section id="experiences" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-medium tracking-[0.18em] text-[#8C6D3F] uppercase mb-3">
            Farm Experiences
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#1A1A1A] leading-[1.1]">
            More Than Just a Stay
          </h2>
          <p className="mt-4 text-base text-[#5A5A5A] leading-relaxed">
            Every moment at DeccanFarmstay unfolds gently — from cool morning swims to sunlit
            afternoon conversations and relaxed family evenings indoors.
          </p>
        </div>

        {/* Asymmetric Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Featured Experience */}
          <article className="lg:col-span-7 flex flex-col justify-between group">
            <div className="relative rounded-xl overflow-hidden aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[420px] bg-[#F1EEE9]">
              <PropertyImage
                src={featured.image}
                alt={featured.alt}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <div className="mt-5">
              <p className="text-xs font-medium text-[#8C6D3F] tracking-wide">
                {featured.number}. {featured.category}
              </p>
              <h3 className="mt-1.5 font-serif text-3xl font-medium text-[#1A1A1A]">
                {featured.title}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-[#5A5A5A] leading-relaxed max-w-2xl">
                {featured.description}
              </p>
            </div>
          </article>

          {/* Secondary Stacked Experiences */}
          <div className="lg:col-span-5 flex flex-col gap-7">
            {secondary.map((item) => (
              <article
                key={item.id}
                className="group grid grid-cols-1 sm:grid-cols-12 gap-5 items-center pb-7 border-b border-[#E5E1D9] last:pb-0 last:border-b-0"
              >
                <div className="sm:col-span-5 relative rounded-lg overflow-hidden aspect-[4/3] bg-[#F1EEE9]">
                  <PropertyImage
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="sm:col-span-7">
                  <p className="text-xs font-medium text-[#8C6D3F] tracking-wide">
                    {item.number}. {item.category}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-medium text-[#1A1A1A] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#5A5A5A] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
