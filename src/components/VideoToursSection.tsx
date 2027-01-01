import {VIDEO_TOURS} from '../data/farmstayData';

export function VideoToursSection() {
  return (
    <section id="video-tours" className="py-24 sm:py-32 bg-[#F5F2EC] text-[#161412] border-t border-b border-[#E2DDD2]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-8 border-b border-[#E2DDD2]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[#9A7B4F] mb-3">
              Property Walkthroughs
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#161412] leading-[1.1]">
              Step Inside the Suites &amp; Lounge
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#5F584E] max-w-md leading-relaxed">
            Unedited vertical walkthrough clips filmed directly inside the bedrooms, timber-floor
            suite, and contemporary lounge at DeccanFarmstay.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {VIDEO_TOURS.map((tour) => (
            <article key={tour.id} className="flex flex-col bg-[#FDFCF9] border border-[#E2DDD2]">
              <div className="relative aspect-[9/16] w-full bg-[#161412] overflow-hidden">
                <video
                  src={tour.src}
                  poster={tour.poster}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={`${tour.title} walkthrough video`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 flex flex-col flex-1">
                <p className="text-xs font-medium text-[#9A7B4F] tracking-[0.08em] tabular-nums">
                  {tour.category} · {tour.duration}
                </p>
                <h3 className="mt-1.5 font-serif text-xl font-medium text-[#161412] leading-snug">
                  {tour.title}
                </h3>
                <p className="mt-2 text-xs sm:text-[13px] text-[#5F584E] leading-relaxed">
                  {tour.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
