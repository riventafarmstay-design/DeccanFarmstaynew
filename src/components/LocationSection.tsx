import {ExternalLink, Instagram, Mail, MapPin, MessageCircle, Phone} from 'lucide-react';
import {CONTACT_PLACEHOLDERS} from '../data/farmstayData';

export function LocationSection() {
  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#F8F7F4]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Contact Details */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-[0.18em] text-[#8C6D3F] uppercase mb-3">
              Location &amp; Contact
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#1A1A1A] leading-[1.1]">
              Plan Your Visit
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#5A5A5A] leading-relaxed">
              Reach out directly by phone, WhatsApp, or email for availability, directions, and
              group bookings.
            </p>

            <div className="mt-8 space-y-5 border-t border-[#E5E1D9] pt-7">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#8C6D3F] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-[#5A5A5A]">Property Location</p>
                  <p className="text-sm sm:text-base text-[#1A1A1A] mt-0.5">
                    {CONTACT_PLACEHOLDERS.locationLabel}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#8C6D3F] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-[#5A5A5A]">Phone</p>
                  <a
                    href={CONTACT_PLACEHOLDERS.phoneHref}
                    className="text-sm sm:text-base text-[#1A1A1A] hover:text-[#8C6D3F] transition-colors mt-0.5 inline-block tabular-nums"
                  >
                    {CONTACT_PLACEHOLDERS.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MessageCircle
                  className="w-5 h-5 text-[#8C6D3F] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#5A5A5A]">WhatsApp Booking</p>
                  <a
                    href={`https://wa.me/${CONTACT_PLACEHOLDERS.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm sm:text-base text-[#1A1A1A] hover:text-[#8C6D3F] transition-colors mt-0.5 inline-block tabular-nums"
                  >
                    {CONTACT_PLACEHOLDERS.phoneDisplay} · Chat on WhatsApp
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#8C6D3F] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-[#5A5A5A]">Email</p>
                  <a
                    href={`mailto:${CONTACT_PLACEHOLDERS.email}`}
                    className="text-sm sm:text-base text-[#1A1A1A] hover:text-[#8C6D3F] transition-colors mt-0.5 inline-block break-all"
                  >
                    {CONTACT_PLACEHOLDERS.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Social / Map links */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={CONTACT_PLACEHOLDERS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-md bg-[#1A1A1A] text-white hover:bg-[#333333] transition-colors min-h-[42px]"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={CONTACT_PLACEHOLDERS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#D4CFC5] bg-white text-[#1A1A1A] hover:border-[#1A1A1A] transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Embedded Map Preview */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative rounded-xl overflow-hidden border border-[#E5E1D9] bg-white min-h-[340px] lg:flex-1">
              <iframe
                title="DeccanFarmstay location map — 6-95/A, Brahmanpalle, Venkatapur, Telangana 502334"
                src={CONTACT_PLACEHOLDERS.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[340px] border-0"
              />
            </div>
            <p className="mt-3 text-xs text-[#5A5A5A]">
              6-95/A, Brahmanpalle, Venkatapur, Telangana 502334 ·{' '}
              <a
                href={CONTACT_PLACEHOLDERS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1A1A1A] underline underline-offset-4 hover:text-[#8C6D3F]"
              >
                Directions link
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
