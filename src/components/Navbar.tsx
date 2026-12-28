import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';

const NAV_LINKS = [
  {label: 'About Us', href: '#about'},
  {label: 'Stay', href: '#stay'},
  {label: 'Experiences', href: '#experiences'},
  {label: 'Gallery', href: '#gallery'},
  {label: 'Journal', href: './blog/'},
  {label: 'Contact', href: '#contact'},
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        scrolled || menuOpen
          ? 'bg-white/95 backdrop-blur-md border-b border-[#E5E1D9] text-[#1A1A1A]'
          : 'bg-gradient-to-b from-black/65 via-black/30 to-transparent text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-6">
        {/* Brand Wordmark */}
        <a
          href="#home"
          onClick={closeMenu}
          className="font-serif text-2xl md:text-[26px] font-semibold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 rounded-sm"
        >
          DeccanFarmstay
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-medium whitespace-nowrap shrink-0 relative py-1 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 rounded-sm ${
                scrolled
                  ? 'text-[#1A1A1A] hover:text-[#8C6D3F]'
                  : 'text-white/95 hover:text-[#DFC79E]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Primary Action & Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#booking"
            onClick={closeMenu}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 ${
              scrolled || menuOpen
                ? 'bg-[#1A1A1A] text-white hover:bg-[#333333]'
                : 'bg-white text-[#1A1A1A] hover:bg-[#F8F7F4]'
            }`}
          >
            Book Your Stay
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 hover:bg-black/10"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-[#E5E1D9] px-5 pt-3 pb-6 shadow-lg">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#F1EEE9]">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="py-3.5 text-base font-medium text-[#1A1A1A] hover:text-[#8C6D3F] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#booking"
            onClick={closeMenu}
            className="mt-5 w-full inline-flex items-center justify-center px-5 py-3 text-sm font-medium rounded-md bg-[#1A1A1A] text-white hover:bg-[#333333] transition-colors min-h-[44px]"
          >
            Book Your Stay
          </a>
        </div>
      )}
    </header>
  );
}
