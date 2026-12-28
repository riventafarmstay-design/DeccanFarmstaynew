import {Instagram, Mail, MessageCircle, Phone} from 'lucide-react';
import {BRAND_ASSETS, CONTACT_PLACEHOLDERS} from '../data/farmstayData';
import {PropertyImage} from './PropertyImage';

const QUICK_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'Stay', href: '#stay'},
  {label: 'Gallery', href: '#gallery'},
  {label: 'Journal & Guides', href: './blog/'},
  {label: 'Guest FAQ', href: './faq.html'},
  {label: 'Directions (Venkatapur)', href: './directions-venkatapur.html'},
  {label: 'Book Your Stay', href: '#booking'},
  {label: 'Sitemap', href: './sitemap.xml'},
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#141414] text-white pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/12">
          {/* Brand Crest & Description */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="inline-block rounded-xl bg-[#FAF8F2] p-3 max-w-[180px] mb-5"
            >
              <PropertyImage
                src={BRAND_ASSETS.logo}
                alt="DeccanFarmstay logo"
                className="w-full h-auto object-contain mix-blend-multiply"
              />
            </a>
            <p className="text-sm text-neutral-300 leading-relaxed max-w-sm">
              A peaceful countryside retreat shaped for slow mornings, quiet swims, and shared
              moments close to nature.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-serif text-xl font-medium text-[#DFC79E] mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-neutral-300">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors underline-offset-4 hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="md:col-span-4">
            <h3 className="font-serif text-xl font-medium text-[#DFC79E] mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-neutral-300">
              <li>
                <a
                  href={CONTACT_PLACEHOLDERS.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#DFC79E]" aria-hidden="true" />
                  <span>{CONTACT_PLACEHOLDERS.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${CONTACT_PLACEHOLDERS.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#DFC79E]" aria-hidden="true" />
                  <span>WhatsApp Booking Enquiry</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_PLACEHOLDERS.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#DFC79E] shrink-0" aria-hidden="true" />
                  <span>{CONTACT_PLACEHOLDERS.email}</span>
                </a>
              </li>
              <li className="text-xs text-neutral-400 leading-relaxed pt-1">
                <a
                  href={CONTACT_PLACEHOLDERS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline-offset-4 hover:underline"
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
                className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={`https://wa.me/${CONTACT_PLACEHOLDERS.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <p>© {year} DeccanFarmstay. All rights reserved.</p>
          <p>Escape the Ordinary. Experience the Deccan.</p>
        </div>
      </div>
    </footer>
  );
}
