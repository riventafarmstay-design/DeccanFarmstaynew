import {ExternalLink, Instagram, Mail, MapPin, MessageCircle, Phone} from 'lucide-react';
import {CONTACT_PLACEHOLDERS} from '../data/farmstayData';

export function LocationSection() {
  return (
    <section
      id="contact"
      className="py-24 sm:py-32 bg-[#F5F2EC] text-[#161412] border-t border-[#E2DDD2]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-[0.2em] text-[#9A7B4F] mb-3 uppercase">
              Location &amp; Contact
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#161412] leading-[1.08]">
              Plan Your Visit
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#5F584E] leading-relaxed">
              Reach out directly by phone, WhatsApp, or email for availability, directions from
              Hyderabad or Toopran, and private group enquiries.
            </p>

            <div className="mt-8 space-y-5 border-t border-[#E2DDD2] pt-7">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#9A7B4F] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-[#5F584E]">Property Location</p>
                  <p className="text-sm sm:text-base text-[#161412] mt-0.5">
                    {CONTACT_PLACEHOLDERS.locationLabel}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#9A7B4F] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-[#5F584E]">Phone</p>
                  <a
                    href={CONTACT_PLACEHOLDERS.phoneHref}
                    className="text-sm sm:text-base text-[#161412] hover:text-[#9A7B4F] transition-colors mt-0.5 inline-block tabular-nums"
                  >
                    {CONTACT_PLACEHOLDERS.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MessageCircle
                  className="w-5 h-5 text-[#9A7B4F] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#5F584E]">WhatsApp Booking</p>
                  <a
                    href={`https://wa.me/${CONTACT_PLACEHOLDERS.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm sm:text-base text-[#161412] hover:text-[#9A7B4F] transition-colors mt-0.5 inline-block tabular-nums"
                  >
                    {CONTACT_PLACEHOLDERS.phoneDisplay} · Chat on WhatsApp
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#9A7B4F] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-[#5F584E]">Email</p>
                  <a
                    href={`mailto:${CONTACT_PLACEHOLDERS.email}`}
                    className="text-sm sm:text-base text-[#161412] hover:text-[#9A7B4F] transition-colors mt-0.5 inline-block break-all"
                  >
                    {CONTACT_PLACEHOLDERS.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={CONTACT_PLACEHOLDERS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-[13px] font-medium tracking-[0.04em] rounded-[2px] bg-[#161412] text-[#FDFCF9] hover:bg-[#2F2B26] transition-colors min-h-[42px]"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={CONTACT_PLACEHOLDERS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex items-center justify-center w-11 h-11 border border-[#E2DDD2] bg-[#FDFCF9] text-[#161412] hover:border-[#9A7B4F] hover:text-[#9A7B4F] transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col">
            <div className="p-2 border border-[#E2DDD2] bg-[#FDFCF9] lg:flex-1 flex flex-col">
              <iframe
                title="DeccanFarmstay location map — 6-95/A, Brahmanpalle, Venkatapur, Telangana 502334"
                src={CONTACT_PLACEHOLDERS.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[360px] border-0"
              />
            </div>
            <p className="mt-3 text-xs text-[#5F584E]">
              6-95/A, Brahmanpalle, Venkatapur, Telangana 502334 ·{' '}
              <a
                href="./directions-venkatapur.html"
                className="text-[#161412] underline underline-offset-4 hover:text-[#9A7B4F]"
              >
                Directions Guide
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
