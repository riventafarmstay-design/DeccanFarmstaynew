import {WHY_CHOOSE_ITEMS} from '../data/farmstayData';

export function WhyChooseSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#F8F7F4]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Sticky Title */}
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.18em] text-[#8C6D3F] uppercase mb-3">
              Why Choose Us
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#1A1A1A] leading-[1.1]">
              Designed for Quiet Comfort
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#5A5A5A] leading-relaxed">
              DeccanFarmstay brings together simple countryside warmth, generous indoor space, and
              private outdoor greenery for a genuinely restful getaway.
            </p>
          </div>

          {/* Right Editorial Numbered List */}
          <div className="lg:col-span-8 divide-y divide-[#E5E1D9] border-t border-b border-[#E5E1D9]">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.number}
                className="py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
              >
                <span className="sm:col-span-2 font-serif text-2xl text-[#8C6D3F] tabular-nums">
                  {item.number}.
                </span>
                <h3 className="sm:col-span-4 font-serif text-2xl font-medium text-[#1A1A1A] leading-snug">
                  {item.title}
                </h3>
                <p className="sm:col-span-6 text-sm sm:text-[15px] text-[#5A5A5A] leading-relaxed">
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
