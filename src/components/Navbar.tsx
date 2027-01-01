import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';

const NAV_LINKS = [
  {label: 'Estate', href: '#about'},
  {label: 'Suites & Tours', href: '#video-tours'},
  {label: 'Gallery', href: '#gallery'},
  {label: 'Journal', href: '#journal'},
  {label: 'Contact', href: '#contact'},
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const solid = scrolled || menuOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        solid
          ? 'bg-[#FDFCF9]/96 backdrop-blur-md border-b border-[#E2DDD2] text-[#161412]'
          : 'bg-gradient-to-b from-black/45 to-transparent text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        <a
          href="#home"
          onClick={closeMenu}
          className="font-serif text-xl sm:text-2xl font-medium tracking-[0.03em] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          DeccanFarmstay
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-[13.5px] font-medium tracking-[0.03em] whitespace-nowrap shrink-0 py-1 border-b border-transparent transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 ${
                solid
                  ? 'text-[#3A352E] hover:text-[#161412] hover:border-[#9A7B4F]'
                  : 'text-white/95 hover:text-white hover:border-white/70'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#booking"
            onClick={closeMenu}
            className={`hidden sm:inline-flex items-center justify-center px-6 py-2.5 text-[13px] font-medium tracking-[0.05em] rounded-[2px] transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 ${
              solid
                ? 'bg-[#161412] text-[#FDFCF9] hover:bg-[#2F2A25]'
                : 'bg-[#FDFCF9] text-[#161412] hover:bg-[#F5F2EC]'
            }`}
          >
            Reserve
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[2px] border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
              solid
                ? 'border-[#E2DDD2] text-[#161412] hover:bg-[#F5F2EC]'
                : 'border-white/50 text-white hover:bg-black/20'
            }`}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-[#FDFCF9] border-t border-[#E2DDD2] px-5 pt-3 pb-7 shadow-lg text-[#161412]">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#ECE7DE]">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="py-3.5 text-base font-medium text-[#161412] hover:text-[#9A7B4F] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#booking"
            onClick={closeMenu}
            className="mt-5 w-full inline-flex items-center justify-center px-5 py-3 text-sm font-medium tracking-[0.05em] rounded-[2px] bg-[#161412] text-[#FDFCF9] hover:bg-[#2F2A25] transition-colors min-h-[44px]"
          >
            Reserve Your Stay
          </a>
        </div>
      )}
    </header>
  );
}
