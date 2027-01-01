import {WHY_CHOOSE_ITEMS} from '../data/farmstayData';

export function WhyChooseSection() {
  return (
    <section className="py-24 sm:py-32 bg-[#F5F2EC] text-[#161412] border-t border-[#E2DDD2]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.2em] text-[#9A7B4F] mb-3 uppercase">
              Why DeccanFarmstay
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#161412] leading-[1.08]">
              Designed for Quiet <span className="italic font-normal text-[#9A7B4F]">Luxury</span>
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[#5F584E] leading-relaxed">
              Countryside warmth, generous indoor volume, illuminated evening lawns, and private
              outdoor greenery — reserved exclusively for your group from arrival to departure.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#E2DDD2] border-t border-b border-[#E2DDD2]">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.number}
                className="py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
              >
                <span className="sm:col-span-2 font-serif text-2xl text-[#9A7B4F] tabular-nums">
                  {item.number}.
                </span>
                <h3 className="sm:col-span-4 font-serif text-2xl font-medium text-[#161412] leading-snug">
                  {item.title}
                </h3>
                <p className="sm:col-span-6 text-sm sm:text-[15px] text-[#5F584E] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
