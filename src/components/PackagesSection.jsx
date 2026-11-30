import { Check } from 'lucide-react';
import { PACKAGES, STUDIO_CONFIG } from '../data/studioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export default function PackagesSection({ onSelectPackage }) {
  const [sectionRef, isVisible] = useRevealOnScroll();

  return (
    <section
      id="packages"
      ref={sectionRef}
      className={`py-20 sm:py-24 lg:py-28 bg-nocturne reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-px w-6 bg-templegold" />
            <span className="text-[11px] uppercase tracking-[0.22em] text-templegold font-semibold">
              Multi-Event Bridal Collections
            </span>
            <span className="h-px w-6 bg-templegold" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-ivory leading-tight">
            Transparent Collections for Every Wedding Rhythm
          </h2>
          <p className="text-sm sm:text-base text-sandstone leading-relaxed">
            Every collection is personally led by {STUDIO_CONFIG.leadArtist} and includes our full
            luxury sanitation protocol, customized skin prep, and dedicated draping artist.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-8 items-stretch">
          {PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className={
                pkg.popular
                  ? 'relative bg-atelier border-2 border-templegold rounded-2xl p-8 flex flex-col justify-between shadow-editorial'
                  : 'bg-velvet border border-hairline rounded-2xl p-8 flex flex-col justify-between transition-all duration-300 hover:border-templegold/60 hover:shadow-card'
              }
            >
              {pkg.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-templegold text-nocturne px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] whitespace-nowrap shadow-sm">
                  Most Popular Suite
                </div>
              )}

              <div>
                <p
                  className={`text-[11px] uppercase tracking-[0.2em] font-semibold mb-2 ${
                    pkg.popular ? 'text-templegold pt-1' : 'text-sandstone'
                  }`}
                >
                  {pkg.label}
                </p>
                <h3 className="font-serif text-3xl font-medium text-ivory mb-2">{pkg.name}</h3>
                <p className="text-sm text-sandstone mb-6">{pkg.subtitle}</p>

                <div
                  className={`pb-6 mb-6 border-b ${
                    pkg.popular ? 'border-templegold/35' : 'border-hairline'
                  }`}
                >
                  <span className="text-xs uppercase tracking-wider text-sandstone block">
                    Starting at
                  </span>
                  <span className="font-serif text-4xl font-semibold text-ivory">{pkg.price}</span>
                </div>

                <ul className="space-y-3.5 text-sm text-ivory/90">
                  {pkg.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check
                        className="w-4 h-4 text-templegold shrink-0 mt-0.5"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>
                        {feat.strong ? (
                          <>
                            <strong className="text-ivory">{feat.prefix}</strong>
                            {feat.text}
                          </>
                        ) : (
                          feat.text
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() =>
                  onSelectPackage({
                    label: `Selected Collection: ${pkg.name}`,
                    eventKeys: pkg.eventKeys,
                    notesPrefix: `Interested in ${pkg.name}. `,
                  })
                }
                className={
                  pkg.popular
                    ? 'package-select-btn mt-8 w-full py-3.5 px-6 rounded-full bg-sindoor hover:bg-sindoor-hover text-white text-xs font-semibold uppercase tracking-[0.16em] border border-templegold/35 transition-all shadow-sm hover:shadow-md cursor-pointer'
                    : 'package-select-btn mt-8 w-full py-3.5 px-6 rounded-full border border-templegold/45 hover:border-templegold hover:bg-templegold hover:text-nocturne text-ivory text-xs font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer'
                }
              >
                {pkg.ctaLabel}
              </button>
            </article>
          ))}
        </div>

        <p className="text-center text-sm text-sandstone mt-10 font-medium">
          Bespoke packages available for family/bridesmaid styling and outstation/destination
          weddings.
        </p>
      </div>
    </section>
  );
}
