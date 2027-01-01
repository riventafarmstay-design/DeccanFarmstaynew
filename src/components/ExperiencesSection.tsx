import {EXPERIENCES} from '../data/farmstayData';
import {PropertyImage} from './PropertyImage';

export function ExperiencesSection() {
  const [featured, ...secondary] = EXPERIENCES;

  return (
    <section
      id="experiences"
      className="py-24 sm:py-32 bg-[#FDFCF9] text-[#161412] border-t border-[#E2DDD2]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-medium tracking-[0.2em] text-[#9A7B4F] mb-3 uppercase">
            Estate Experiences
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#161412] leading-[1.08]">
            Moments Shaped by <span className="italic font-normal text-[#9A7B4F]">Stillness</span>
          </h2>
          <p className="mt-4 text-base text-[#5F584E] leading-relaxed">
            Every hour at DeccanFarmstay follows an unhurried rhythm — from sunlit morning swims to
            glass conservatory tea and lantern-lit evenings across the terrace.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Featured Experience */}
          <article className="lg:col-span-7 flex flex-col justify-between group">
            <div className="p-2 border border-[#E2DDD2] bg-[#F5F2EC] lg:flex-1 flex flex-col">
              <div className="relative overflow-hidden aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[420px] bg-[#ECE7DE]">
                <PropertyImage
                  src={featured.image}
                  alt={featured.alt}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>
            </div>
            <div className="mt-6">
              <p className="text-xs font-medium text-[#9A7B4F] tracking-[0.14em] tabular-nums uppercase">
                {featured.number}. {featured.category}
              </p>
              <h3 className="mt-2 font-serif text-3xl font-medium text-[#161412]">
                {featured.title}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-[#5F584E] leading-relaxed max-w-2xl">
                {featured.description}
              </p>
            </div>
          </article>

          {/* Secondary Stacked Experiences */}
          <div className="lg:col-span-5 flex flex-col gap-7">
            {secondary.map((item) => (
              <article
                key={item.id}
                className="group grid grid-cols-1 sm:grid-cols-12 gap-5 items-center pb-7 border-b border-[#E2DDD2] last:pb-0 last:border-b-0"
              >
                <div className="sm:col-span-5 relative overflow-hidden aspect-[4/3] bg-[#ECE7DE] border border-[#E2DDD2]">
                  <PropertyImage
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="sm:col-span-7">
                  <p className="text-xs font-medium text-[#9A7B4F] tracking-[0.14em] tabular-nums uppercase">
                    {item.number}. {item.category}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#161412] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#5F584E] leading-relaxed">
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
