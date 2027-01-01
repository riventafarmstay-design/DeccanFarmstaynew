import {Sun, Trees, Tv, UtensilsCrossed, Waves, Wind} from 'lucide-react';
import {BRAND_ASSETS, VERIFIED_FACILITIES, type FacilityItem} from '../data/farmstayData';
import {PropertyImage} from './PropertyImage';

function FacilityIcon({name}: {name: FacilityItem['iconName']}) {
  const iconClass = 'w-5 h-5 text-[#9A7B4F] shrink-0';
  switch (name) {
    case 'waves':
      return <Waves className={iconClass} strokeWidth={1.5} aria-hidden="true" />;
    case 'sun':
      return <Sun className={iconClass} strokeWidth={1.5} aria-hidden="true" />;
    case 'wind':
      return <Wind className={iconClass} strokeWidth={1.5} aria-hidden="true" />;
    case 'tv':
      return <Tv className={iconClass} strokeWidth={1.5} aria-hidden="true" />;
    case 'utensils':
      return <UtensilsCrossed className={iconClass} strokeWidth={1.5} aria-hidden="true" />;
    case 'trees':
      return <Trees className={iconClass} strokeWidth={1.5} aria-hidden="true" />;
  }
}

export function FacilitiesSection() {
  return (
    <section
      id="facilities"
      className="py-24 sm:py-32 bg-[#F5F2EC] text-[#161412] border-t border-[#E2DDD2]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-[0.2em] text-[#9A7B4F] mb-3 uppercase">
              Verified Amenities
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#161412] leading-[1.08]">
              Thoughtful Essentials for Effortless Comfort
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#5F584E] max-w-xl leading-relaxed">
              Every facility listed below reflects the actual indoor and outdoor spaces photographed
              and filmed at DeccanFarmstay — refined simplicity with zero exaggeration.
            </p>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 pt-8 border-t border-[#E2DDD2]">
              {VERIFIED_FACILITIES.map((facility) => (
                <div key={facility.id} className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-[#E2DDD2] bg-[#FDFCF9] flex items-center justify-center shrink-0 mt-0.5">
                    <FacilityIcon name={facility.iconName} />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-medium text-[#161412] leading-snug">
                      {facility.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#5F584E] leading-relaxed">
                      {facility.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <div className="p-2 border border-[#E2DDD2] bg-[#FDFCF9] lg:flex-1 flex flex-col">
              <div className="relative overflow-hidden aspect-[4/5] lg:aspect-auto lg:flex-1 bg-[#ECE7DE]">
                <PropertyImage
                  src={BRAND_ASSETS.seatingNook}
                  alt="Comfortable seating nook inside DeccanFarmstay with soft cove lighting, twin sofas, and ottomans"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
            <p className="mt-4 text-xs text-[#5F584E]">
              Quiet conversation corner inside the air-conditioned main hall.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
