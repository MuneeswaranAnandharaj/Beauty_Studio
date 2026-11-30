import { STUDIO_CONFIG } from '../data/studioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export default function FounderSection() {
  const [sectionRef, isVisible] = useRevealOnScroll();

  return (
    <section
      id="founder"
      ref={sectionRef}
      className={`py-20 sm:py-24 lg:py-28 bg-nocturne reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 relative">
            <div className="relative max-w-[420px] mx-auto">
              <div
                className="pointer-events-none absolute -inset-3 jharokha-arch border border-templegold/35"
                aria-hidden="true"
              />
              <div className="relative jharokha-arch overflow-hidden border border-hairline bg-velvet shadow-editorial aspect-[4/5]">
                <img
                  src={STUDIO_CONFIG.artistImage}
                  alt={STUDIO_CONFIG.artistImageAlt}
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-4 -right-2 sm:-right-6 bg-atelier/95 backdrop-blur-md text-ivory border border-templegold/80 px-5 py-3 rounded-xl shadow-card">
                <p className="font-serif text-2xl font-medium leading-none text-templegold">
                  {STUDIO_CONFIG.yearsExperience}
                </p>
                <p className="text-[11px] uppercase tracking-[0.16em] text-sandstone mt-1">
                  Editorial &amp; Bridal Mastery
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-px w-6 bg-templegold" />
              <span className="text-[11px] uppercase tracking-[0.22em] text-templegold font-semibold">
                Meet the Lead Artist
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-ivory leading-tight">
              {STUDIO_CONFIG.leadArtist}
              <span className="block text-xl sm:text-2xl italic font-normal text-sandstone mt-1">
                {STUDIO_CONFIG.artistTitle}
              </span>
            </h2>

            <p className="text-base text-ivory/90 leading-relaxed">
              Over <strong className="text-templegold">{STUDIO_CONFIG.yearsExperience}</strong> of bridal and editorial work
              across Chennai, Mumbai, Udaipur, and London, Meera founded {STUDIO_CONFIG.fullBrandName}{' '}
              on one unwavering belief:{' '}
              <em className="text-ivory">
                you should look unmistakably like yourself on your wedding day—only rested,
                luminous, and timeless.
              </em>
            </p>

            <p className="text-[15px] text-sandstone leading-relaxed">
              Every complexion is prepared with barrier-calming skincare before ultra-thin layers of
              customized pigment ever touch your skin. We strictly honor every Indian undertone—warm
              olive, golden wheat, rich espresso, and porcelain—with zero chalkiness and zero cakey
              white-cast.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="border border-hairline rounded-xl p-5 bg-velvet">
                <h3 className="font-serif text-xl font-medium text-ivory mb-1.5">
                  International Luxury Kit
                </h3>
                <p className="text-xs sm:text-[13px] text-sandstone leading-relaxed">
                  Exclusively stocked with MAC, NARS, Dior Backstage, Charlotte Tilbury, Armani
                  Luminous Silk &amp; Temptu Pro.
                </p>
              </div>
              <div className="border border-hairline rounded-xl p-5 bg-velvet">
                <h3 className="font-serif text-xl font-medium text-ivory mb-1.5">
                  Clinical Brush Sanitation
                </h3>
                <p className="text-xs sm:text-[13px] text-sandstone leading-relaxed">
                  Freshly sanitized brush sets, single-use mascara/lip applicators, and UV
                  sterilization dedicated to every single bride.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
