import { ArrowRight, Calendar } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/studioData';

export default function HeroSection() {
  const currentYear = new Date().getFullYear();
  const nextYear = currentYear + 1;

  return (
    <section
      id="hero"
      className="relative bg-nocturne silk-aura pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute top-0 right-0 w-[42vw] h-[42vw] max-w-[540px] max-h-[540px] rounded-full border border-templegold/15 translate-x-1/3 -translate-y-1/3"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-8 bg-templegold" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-templegold">
                {STUDIO_CONFIG.locationsLine}
              </span>
            </div>

            <h1 className="font-serif text-[2.45rem] sm:text-5xl lg:text-[3.55rem] xl:text-[3.85rem] font-medium leading-[1.09] tracking-[-0.01em] text-ivory">
              Timeless, <em className="italic font-normal text-templegold">Skin-First</em> Indian
              Bridal Artistry—Crafted to Glow From Pheras to Reception.
            </h1>

            <p className="text-base sm:text-lg text-sandstone leading-relaxed max-w-2xl">
              Bespoke <strong className="font-semibold text-ivory">HD &amp; silicone airbrush makeup</strong>,
              razor-crisp <strong className="font-semibold text-ivory">Kanjeevaram &amp; double-dupatta draping</strong>,
              intricate <strong className="font-semibold text-ivory">bridal hairstyling</strong>, and
              calm, punctual wedding-morning timelines in {STUDIO_CONFIG.city} and luxury destination venues worldwide.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1">
              <a
                href="#inquiry"
                className="inline-flex items-center justify-center gap-2.5 bg-sindoor hover:bg-sindoor-hover text-white text-sm font-medium tracking-wide px-7 py-4 rounded-full border border-templegold/35 transition-all duration-200 shadow-card hover:shadow-editorial focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-templegold"
              >
                <span>Check Wedding Date Availability</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </a>

              <a
                href="#lookbook"
                className="inline-flex items-center justify-center gap-2 border border-hairline hover:border-templegold bg-atelier/60 hover:bg-atelier text-ivory text-sm font-medium tracking-wide px-7 py-4 rounded-full transition-all duration-200"
              >
                <span>Explore Bridal Lookbook</span>
              </a>
            </div>

            <div className="pt-4 border-t border-hairline flex flex-wrap items-center gap-x-8 gap-y-3 text-xs sm:text-[13px] text-sandstone">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-templegold" />
                <span>
                  <strong className="text-ivory font-semibold">250+</strong> Brides Transformed
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-templegold" />
                <span>
                  <strong className="text-ivory font-semibold">Zero Flashback</strong> Undertone Matching
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-templegold" />
                <span>
                  <strong className="text-ivory font-semibold">4 AM</strong> Muhurtham Punctuality
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[430px]">
              <div
                className="pointer-events-none absolute -inset-3 sm:-inset-4 jharokha-arch border border-templegold/45"
                aria-hidden="true"
              />

              <div className="relative jharokha-arch overflow-hidden border border-hairline bg-velvet shadow-editorial aspect-[4/5]">
                <img
                  src={STUDIO_CONFIG.heroImage}
                  alt={STUDIO_CONFIG.heroImageAlt}
                  className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-nocturne/55 via-transparent to-transparent" />
              </div>

              <div className="absolute -bottom-5 left-2 sm:-left-6 bg-atelier/95 backdrop-blur-md border border-templegold/75 shadow-card px-5 py-3.5 rounded-xl flex items-center gap-3.5 max-w-[295px]">
                <div className="w-9 h-9 rounded-full bg-velvet border border-templegold/60 flex items-center justify-center shrink-0 text-templegold">
                  <Calendar className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-templegold font-semibold">
                    Muhurtham Calendar
                  </p>
                  <p id="hero-booking-years" className="font-serif text-base font-semibold text-ivory leading-tight">
                    Now Booking {currentYear} &amp; {nextYear} Wedding Dates
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
