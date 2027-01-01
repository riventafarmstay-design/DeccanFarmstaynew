import {useEffect, useMemo, useState} from 'react';
import {ChevronLeft, ChevronRight, Maximize2, X} from 'lucide-react';
import {GALLERY_PHOTOS, type GalleryPhoto} from '../data/farmstayData';
import {PropertyImage} from './PropertyImage';

type FilterCategory = 'All' | GalleryPhoto['category'];

const FILTER_OPTIONS: FilterCategory[] = [
  'All',
  'Outdoors & Pool',
  'Night & Terrace',
  'Glass Pavilion',
  'Living Spaces',
  'Interiors',
];

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((photo) => photo.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, visiblePhotos.length]);

  const activePhoto = lightboxIndex !== null ? visiblePhotos[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="py-24 sm:py-32 bg-[#FDFCF9] text-[#161412] border-t border-[#E2DDD2]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-8 border-b border-[#E2DDD2]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[#9A7B4F] mb-3 uppercase">
              Photo Gallery
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#161412] leading-[1.08]">
              Inside &amp; After Dusk
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery photos"
            className="flex items-center gap-1.5 overflow-x-auto pb-1"
          >
            {FILTER_OPTIONS.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`px-4 py-2 text-xs sm:text-[13px] font-medium rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
                    isActive
                      ? 'bg-[#161412] text-[#FDFCF9]'
                      : 'bg-transparent text-[#5F584E] border border-[#E2DDD2] hover:border-[#9A7B4F] hover:text-[#161412]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {visiblePhotos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="group relative block w-full break-inside-avoid overflow-hidden bg-[#ECE7DE] border border-[#E2DDD2] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A7B4F]"
              aria-label={`Open ${photo.title} in full view`}
            >
              <div
                className={
                  photo.orientation === 'portrait' ? 'aspect-[3/4] w-full' : 'aspect-[4/3] w-full'
                }
              >
                <PropertyImage
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0D0C]/82 via-[#0E0D0C]/15 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.12em] text-[#D5BA8C] uppercase">
                      {photo.category}
                    </p>
                    <p className="font-serif text-xl text-[#FDFCF9] leading-snug">{photo.title}</p>
                  </div>
                  <span className="w-9 h-9 border border-[#FDFCF9]/45 bg-[#0E0D0C]/45 flex items-center justify-center text-[#FDFCF9] shrink-0">
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activePhoto.title} image preview`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E0D0C]/95 backdrop-blur-sm p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close gallery preview"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 inline-flex items-center justify-center w-11 h-11 border border-[#D5BA8C]/40 bg-[#161412] text-[#FDFCF9] hover:border-[#D5BA8C] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {visiblePhotos.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(
                  (lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length
                );
              }}
              aria-label="Previous photograph"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-11 h-11 border border-[#D5BA8C]/40 bg-[#161412]/90 text-[#FDFCF9] hover:border-[#D5BA8C] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          {visiblePhotos.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length);
              }}
              aria-label="Next photograph"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-11 h-11 border border-[#D5BA8C]/40 bg-[#161412]/90 text-[#FDFCF9] hover:border-[#D5BA8C] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}

          <div
            className="relative max-w-5xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full max-h-[76vh] flex items-center justify-center">
              <PropertyImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                loading="eager"
                className="max-h-[76vh] max-w-full w-auto h-auto object-contain border border-[#D5BA8C]/30 shadow-2xl"
              />
            </div>

            <div className="mt-5 text-center max-w-2xl px-4">
              <p className="text-xs font-medium text-[#D5BA8C] tracking-[0.12em] tabular-nums uppercase">
                {lightboxIndex + 1} / {visiblePhotos.length} · {activePhoto.category}
              </p>
              <h3 className="mt-1.5 font-serif text-2xl text-[#FDFCF9]">{activePhoto.title}</h3>
              <p className="mt-1.5 text-sm text-[#CFC8BC] leading-relaxed">
                {activePhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
