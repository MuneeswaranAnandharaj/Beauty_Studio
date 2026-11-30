import { Bookmark, Instagram } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/studioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#080605] text-ivory/90 pt-16 pb-10 border-t border-templegold/30">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-hairline">
          <div className="md:col-span-5 space-y-4">
            <div>
              <p className="font-serif text-3xl font-semibold tracking-[0.2em] uppercase text-ivory">
                {STUDIO_CONFIG.brandName}
              </p>
              <p className="text-[11px] uppercase tracking-[0.22em] text-templegold mt-1">
                {STUDIO_CONFIG.subtitle}
              </p>
            </div>
            <p className="text-sm text-sandstone leading-relaxed max-w-sm">
              Flagship Studio in Alwarpet, {STUDIO_CONFIG.city}. Available for destination weddings
              across Mumbai, Bengaluru, Delhi, Udaipur, Jaipur, Goa &amp; worldwide.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-templegold font-semibold">
              Explore
            </p>
            <ul className="space-y-2.5 text-sm text-sandstone">
              <li>
                <a href="#lookbook" className="hover:text-templegold transition-colors">
                  Bridal Lookbook
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-templegold transition-colors">
                  Artistry &amp; Services
                </a>
              </li>
              <li>
                <a href="#packages" className="hover:text-templegold transition-colors">
                  Wedding Packages
                </a>
              </li>
              <li>
                <a href="#stories" className="hover:text-templegold transition-colors">
                  Real Bride Stories
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-templegold transition-colors">
                  Bridal FAQ
                </a>
              </li>
              <li>
                <a href="#inquiry" className="hover:text-templegold transition-colors">
                  Check Availability
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-templegold font-semibold">
              Atelier Concierge
            </p>
            <ul className="space-y-2.5 text-sm text-ivory/85">
              <li>
                <a href={STUDIO_CONFIG.phoneHref} className="hover:text-templegold transition-colors">
                  WhatsApp &amp; Phone: {STUDIO_CONFIG.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${STUDIO_CONFIG.email}`}
                  className="hover:text-templegold transition-colors"
                >
                  {STUDIO_CONFIG.email}
                </a>
              </li>
              <li className="text-xs text-sandstone pt-1">{STUDIO_CONFIG.address}</li>
            </ul>

            <div className="flex items-center gap-3 pt-3">
              <a
                href={STUDIO_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${STUDIO_CONFIG.fullBrandName} on Instagram`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-hairline hover:border-templegold text-xs text-ivory/85 hover:text-templegold transition-colors"
              >
                <Instagram className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                <span>Instagram</span>
              </a>
              <a
                href={STUDIO_CONFIG.pinterestUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${STUDIO_CONFIG.fullBrandName} on Pinterest`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-hairline hover:border-templegold text-xs text-ivory/85 hover:text-templegold transition-colors"
              >
                <Bookmark className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                <span>Pinterest</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-sandstone/80">
          <p>
            &copy; <span id="copyright-year">{currentYear}</span> {STUDIO_CONFIG.fullBrandName}.
            All rights reserved.
          </p>
          <p>Skin-First Luxury Indian Bridal Makeup, Hair &amp; Saree Draping</p>
        </div>
      </div>
    </footer>
  );
}
