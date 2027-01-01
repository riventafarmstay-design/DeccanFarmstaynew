import {Instagram, Mail, MessageCircle, Phone} from 'lucide-react';
import {BRAND_ASSETS, CONTACT_PLACEHOLDERS} from '../data/farmstayData';
import {PropertyImage} from './PropertyImage';

const QUICK_LINKS = [
  {label: 'The Estate', href: '#about'},
  {label: 'Suites & Tours', href: '#video-tours'},
  {label: 'Photo Gallery', href: '#gallery'},
  {label: 'Journal & Guides', href: './blog/'},
  {label: 'Farmhouse in Hyderabad', href: './blog/farmhouse-in-hyderabad-private-pool-retreat.html'},
  {label: 'Night Pool & Terrace Guide', href: './blog/farmhouse-in-hyderabad-with-night-pool-and-terrace.html'},
  {label: 'Farmhouse in Toopran', href: './blog/farmhouse-in-toopran-private-pool.html'},
  {label: 'Guest FAQ', href: './faq.html'},
  {label: 'Directions (Venkatapur)', href: './directions-venkatapur.html'},
  {label: 'Sitemap', href: './sitemap.xml'},
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0E0D0C] text-[#FDFCF9] border-t border-[#D5BA8C]/20 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-[#D5BA8C]/15">
          <div className="md:col-span-5">
            <a
              href="#home"
              className="inline-block bg-[#FDFCF9] p-3 border border-[#D5BA8C]/35 max-w-[175px] mb-5"
            >
              <PropertyImage
                src={BRAND_ASSETS.logo}
                alt="DeccanFarmstay logo"
                className="w-full h-auto object-contain mix-blend-multiply"
              />
            </a>
            <p className="text-sm text-[#CFC8BC] leading-relaxed max-w-sm">
              A private countryside sanctuary in Brahmanpalle, Venkatapur near Toopran and
              Hyderabad — shaped for slow mornings, quiet swims, and warm lit evenings.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-serif text-xl font-medium text-[#D5BA8C] mb-4">Explore</h3>
            <ul className="space-y-2.5 text-sm text-[#CFC8BC]">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#FDFCF9] transition-colors underline-offset-4 hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-serif text-xl font-medium text-[#D5BA8C] mb-4">Concierge</h3>
            <ul className="space-y-3 text-sm text-[#CFC8BC]">
              <li>
                <a
                  href={CONTACT_PLACEHOLDERS.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#FDFCF9] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#D5BA8C]" aria-hidden="true" />
                  <span>{CONTACT_PLACEHOLDERS.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${CONTACT_PLACEHOLDERS.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#FDFCF9] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#D5BA8C]" aria-hidden="true" />
                  <span>WhatsApp Booking Enquiry</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_PLACEHOLDERS.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-[#FDFCF9] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#D5BA8C] shrink-0" aria-hidden="true" />
                  <span>{CONTACT_PLACEHOLDERS.email}</span>
                </a>
              </li>
              <li className="text-xs text-[#A8A095] leading-relaxed pt-1">
                <a
                  href={CONTACT_PLACEHOLDERS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FDFCF9] underline-offset-4 hover:underline"
                >
                  {CONTACT_PLACEHOLDERS.locationLabel}
                </a>
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={CONTACT_PLACEHOLDERS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex items-center justify-center w-9 h-9 border border-[#D5BA8C]/35 bg-[#161412] text-[#FDFCF9] hover:border-[#D5BA8C] hover:text-[#D5BA8C] transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={`https://wa.me/${CONTACT_PLACEHOLDERS.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex items-center justify-center w-9 h-9 border border-[#D5BA8C]/35 bg-[#161412] text-[#FDFCF9] hover:border-[#D5BA8C] hover:text-[#D5BA8C] transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9E968A]">
          <p>© {year} DeccanFarmstay. All rights reserved.</p>
          <p>Private Pool Estate · Venkatapur, Telangana</p>
        </div>
      </div>
    </footer>
  );
}
