import {useEffect, useState} from 'react';
import {ArrowRight, Check, X} from 'lucide-react';
import {ACCOMMODATION_SPACES, type AccommodationSpace} from '../data/farmstayData';
import {PropertyImage} from './PropertyImage';

interface AccommodationSectionProps {
  onSelectSpaceForBooking: (spaceName: string) => void;
}

export function AccommodationSection({onSelectSpaceForBooking}: AccommodationSectionProps) {
  const [activeSpace, setActiveSpace] = useState<AccommodationSpace | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    if (!activeSpace) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveSpace(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeSpace]);

  const openDetails = (space: AccommodationSpace) => {
    setActiveImageIndex(0);
    setActiveSpace(space);
  };

  const handleBookClick = (spaceName: string) => {
    setActiveSpace(null);
    onSelectSpaceForBooking(spaceName);
  };

  return (
    <section id="stay" className="py-24 sm:py-32 bg-[#FDFCF9] text-[#161412]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-8 border-b border-[#E2DDD2]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[#9A7B4F] mb-3">
              Living Spaces
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#161412] leading-[1.1]">
              Designed for Quiet Retreats
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#5F584E] max-w-md leading-relaxed">
            Explore the villa great hall, panoramic glass conservatory, and day-to-night poolside
            grounds. Bedroom video tours follow directly below.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {ACCOMMODATION_SPACES.map((space) => (
            <article
              key={space.id}
              className="group flex flex-col bg-white border border-[#E2DDD2] transition-colors duration-300 hover:border-[#9A7B4F]"
            >
              <button
                type="button"
                onClick={() => openDetails(space)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#ECE7DE] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
                aria-label={`View details for ${space.name}`}
              >
                <PropertyImage
                  src={space.coverImage}
                  alt={space.coverAlt}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </button>

              <div className="flex flex-col flex-1 p-7">
                <p className="text-xs font-medium tracking-[0.12em] text-[#9A7B4F] mb-2">
                  {space.subtitle}
                </p>
                <h3 className="font-serif text-2xl sm:text-[26px] font-medium text-[#161412] leading-snug">
                  {space.name}
                </h3>
                <p className="mt-3 text-sm text-[#5F584E] leading-relaxed">
                  {space.description}
                </p>

                <ul className="mt-5 pt-5 border-t border-[#ECE7DE] space-y-2 text-xs text-[#3A352E]">
                  {space.confirmedAmenities.slice(0, 4).map((amenity) => (
                    <li key={amenity} className="flex items-center gap-2.5">
                      <Check className="w-3.5 h-3.5 text-[#9A7B4F] shrink-0" aria-hidden="true" />
                      <span>{amenity}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-7 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => openDetails(space)}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#161412] hover:text-[#9A7B4F] transition-colors cursor-pointer whitespace-nowrap shrink-0 py-2"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleBookClick(space.name)}
                    className="inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-medium tracking-[0.04em] rounded-[2px] bg-[#161412] text-[#FDFCF9] hover:bg-[#2F2A25] transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[40px]"
                  >
                    Reserve
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeSpace && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="space-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
          onClick={() => setActiveSpace(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#FDFCF9] text-[#161412] border border-[#E2DDD2] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveSpace(null)}
              aria-label="Close space details"
              className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 bg-[#FDFCF9]/95 text-[#161412] hover:bg-white shadow-sm cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[16/10] bg-[#161412] overflow-hidden">
              <PropertyImage
                src={activeSpace.images[activeImageIndex]?.src ?? activeSpace.coverImage}
                alt={activeSpace.images[activeImageIndex]?.alt ?? activeSpace.coverAlt}
                loading="eager"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {activeSpace.images.length > 1 && (
              <div className="px-6 sm:px-8 pt-4 flex gap-3 overflow-x-auto">
                {activeSpace.images.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative shrink-0 overflow-hidden border transition-all cursor-pointer ${
                      activeImageIndex === idx
                        ? 'border-[#161412] opacity-100'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <PropertyImage
                      src={img.src}
                      alt={img.alt}
                      className="w-20 h-14 object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            <div className="p-6 sm:p-8">
              <p className="text-xs font-medium tracking-[0.14em] text-[#9A7B4F]">
                {activeSpace.subtitle}
              </p>
              <h3
                id="space-modal-title"
                className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#161412]"
              >
                {activeSpace.name}
              </h3>

              <p className="mt-4 text-sm sm:text-base text-[#5F584E] leading-relaxed">
                {activeSpace.longDescription}
              </p>

              <div className="mt-6 pt-6 border-t border-[#E2DDD2]">
                <h4 className="font-serif text-xl text-[#161412] mb-3">Confirmed Features</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#3A352E]">
                  {activeSpace.confirmedAmenities.map((amenity) => (
                    <div key={amenity} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#9A7B4F] shrink-0" aria-hidden="true" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-5 text-xs text-[#6E675C] italic">{activeSpace.placeholderNote}</p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleBookClick(activeSpace.name)}
                  className="inline-flex items-center justify-center px-7 py-3 text-[13px] font-medium tracking-[0.05em] rounded-[2px] bg-[#161412] text-[#FDFCF9] hover:bg-[#2F2A25] transition-colors cursor-pointer min-h-[44px]"
                >
                  Enquire About This Space
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSpace(null)}
                  className="inline-flex items-center justify-center px-6 py-3 text-[13px] font-medium rounded-[2px] border border-[#CFC8BC] text-[#161412] hover:bg-[#F5F2EC] transition-colors cursor-pointer min-h-[44px]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
