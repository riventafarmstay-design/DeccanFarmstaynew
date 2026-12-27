import {Sun, Trees, Tv, UtensilsCrossed, Waves, Wind} from 'lucide-react';
import {BRAND_ASSETS, VERIFIED_FACILITIES, type FacilityItem} from '../data/farmstayData';
import {PropertyImage} from './PropertyImage';

function FacilityIcon({name}: {name: FacilityItem['iconName']}) {
  const iconClass = 'w-5 h-5 text-[#DFC79E] shrink-0';
  switch (name) {
    case 'waves':
      return <Waves className={iconClass} strokeWidth={1.6} aria-hidden="true" />;
    case 'sun':
      return <Sun className={iconClass} strokeWidth={1.6} aria-hidden="true" />;
    case 'wind':
      return <Wind className={iconClass} strokeWidth={1.6} aria-hidden="true" />;
    case 'tv':
      return <Tv className={iconClass} strokeWidth={1.6} aria-hidden="true" />;
    case 'utensils':
      return <UtensilsCrossed className={iconClass} strokeWidth={1.6} aria-hidden="true" />;
    case 'trees':
      return <Trees className={iconClass} strokeWidth={1.6} aria-hidden="true" />;
  }
}

export function FacilitiesSection() {
  return (
    <section id="facilities" className="py-20 sm:py-28 bg-[#141414] text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left: Verified Facilities List */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-[0.18em] text-[#DFC79E] uppercase mb-3">
              Verified Facilities
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-white leading-[1.1]">
              Thoughtful Essentials for an Easy Retreat
            </h2>
            <p className="mt-4 text-sm sm:text-base text-neutral-300 max-w-xl leading-relaxed">
              Every facility listed below reflects the actual indoor and outdoor spaces visible at
              DeccanFarmstay — no exaggerated claims, just calm, comfortable essentials.
            </p>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 pt-8 border-t border-white/15">
              {VERIFIED_FACILITIES.map((facility) => (
                <div key={facility.id} className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-white/8 border border-white/15 flex items-center justify-center shrink-0 mt-0.5">
                    <FacilityIcon name={facility.iconName} />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-medium text-white leading-snug">
                      {facility.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-neutral-300 leading-relaxed">
                      {facility.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Real Portrait Interior Photograph */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative rounded-xl overflow-hidden aspect-[4/5] lg:aspect-auto lg:flex-1 bg-neutral-900">
              <PropertyImage
                src={BRAND_ASSETS.seatingNook}
                alt="Comfortable seating nook inside DeccanFarmstay with soft cove lighting, twin sofas, and ottomans"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <p className="mt-3 text-xs text-neutral-400">
              Quiet lounge corner inside the air-conditioned main hall.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
