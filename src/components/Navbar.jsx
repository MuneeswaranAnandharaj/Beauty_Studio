import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, STUDIO_CONFIG } from '../data/studioData';

export default function Navbar() {
  const [elevated, setElevated] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [drawerMounted, setDrawerMounted] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    const trackedSections = NAV_LINKS.map((item) => document.getElementById(item.id)).filter(Boolean);

    function handleScroll() {
      setElevated(window.scrollY > 18);

      const scrollPos = window.scrollY + 140;
      let current = '';
      for (const sec of trackedSections) {
        if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
          current = sec.id;
          break;
        }
      }
      setActiveId(current);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!drawerMounted) return;

    function onKeyDown(e) {
      if (e.key === 'Escape') {
        closeDrawer();
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [drawerMounted]);

  useEffect(() => {
    document.body.style.overflow = drawerMounted ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerMounted]);

  function openDrawer() {
    setDrawerMounted(true);
    requestAnimationFrame(() => {
      setDrawerOpen(true);
      closeBtnRef.current?.focus();
    });
  }

  function closeDrawer() {
    setDrawerOpen(false);
    setTimeout(() => {
      setDrawerMounted(false);
    }, 280);
  }

  return (
    <>
      <header
        id="site-header"
        className={`sticky top-0 z-40 w-full bg-nocturne/90 backdrop-blur-md border-b border-hairline transition-shadow duration-300 ${
          elevated ? 'shadow-card' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-20 flex items-center justify-between gap-4">
          <a
            href="#hero"
            className="group flex flex-col leading-none focus:outline-none"
            aria-label={`${STUDIO_CONFIG.fullBrandName} Home`}
          >
            <span className="font-serif text-2xl sm:text-[1.7rem] font-semibold tracking-[0.2em] text-ivory uppercase transition-colors group-hover:text-templegold">
              {STUDIO_CONFIG.brandName}
            </span>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-sandstone mt-1 font-medium">
              {STUDIO_CONFIG.subtitle}
            </span>
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 xl:gap-9 text-[13px] font-medium tracking-wide text-ivory/85"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`nav-link hover:text-templegold py-1 ${
                    isActive ? 'active text-templegold' : ''
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#inquiry"
              className="hidden sm:inline-flex items-center justify-center bg-sindoor hover:bg-sindoor-hover text-white text-xs xl:text-[13px] font-medium tracking-wide px-5 py-3 rounded-full transition-all duration-200 border border-templegold/30 shadow-sm hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-templegold whitespace-nowrap"
            >
              Check Muhurtham / Date Availability
            </a>

            <button
              id="mobile-menu-open"
              type="button"
              onClick={openDrawer}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-hairline bg-atelier/60 text-ivory hover:border-templegold hover:bg-atelier transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-templegold"
              aria-label="Open navigation menu"
              aria-expanded={drawerMounted}
              aria-controls="mobile-drawer"
            >
              <Menu className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {drawerMounted && (
        <div
          id="mobile-drawer"
          className={`fixed inset-0 z-50 ${drawerOpen ? '' : 'pointer-events-none'}`}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            onClick={closeDrawer}
            className={`fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity duration-300 ${
              drawerOpen ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <div
            className={`fixed top-0 right-0 h-full w-full max-w-xs bg-velvet border-l border-hairline p-7 flex flex-col justify-between shadow-2xl transition-transform duration-300 ease-out ${
              drawerOpen ? 'translate-x-0' : 'translate-x-full'
            }`}
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-hairline">
                <div>
                  <p className="font-serif text-xl font-semibold tracking-[0.2em] uppercase text-ivory">
                    {STUDIO_CONFIG.brandName}
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-templegold mt-0.5">
                    {STUDIO_CONFIG.city} &bull; Destination
                  </p>
                </div>
                <button
                  ref={closeBtnRef}
                  id="mobile-menu-close"
                  type="button"
                  onClick={closeDrawer}
                  className="w-10 h-10 rounded-full border border-hairline bg-atelier text-ivory flex items-center justify-center hover:border-templegold transition-colors"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>

              <nav
                className="mt-8 flex flex-col gap-5 font-serif text-2xl text-ivory"
                aria-label="Mobile Menu Links"
              >
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={closeDrawer}
                    className="hover:text-templegold transition-colors py-1"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#founder"
                  onClick={closeDrawer}
                  className="hover:text-templegold transition-colors py-1"
                >
                  Meet Meera
                </a>
              </nav>
            </div>

            <div className="pt-6 border-t border-hairline space-y-4">
              <a
                href="#inquiry"
                onClick={closeDrawer}
                className="w-full inline-flex items-center justify-center bg-sindoor hover:bg-sindoor-hover text-white text-xs font-medium tracking-wider uppercase px-5 py-3.5 rounded-full border border-templegold/30 transition-colors"
              >
                Check Wedding Date Availability
              </a>
              <p className="text-xs text-sandstone text-center">
                {STUDIO_CONFIG.city} Studio &bull; Flying Worldwide
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
