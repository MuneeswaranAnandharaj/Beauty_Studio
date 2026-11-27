import { Fragment } from 'react';
import { PRESS_PUBLICATIONS, STUDIO_CONFIG } from '../data/studioData';

export default function TrustStrip() {
  return (
    <section
      aria-label="Press Recognition and Bride Ratings"
      className="bg-sandalwood border-y border-hairline py-7 sm:py-8"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-7 w-full lg:w-auto justify-center lg:justify-start">
          <span className="text-[11px] uppercase tracking-[0.22em] text-taupe font-semibold shrink-0 whitespace-nowrap">
            Featured In
          </span>
          <div className="flex flex-wrap lg:flex-nowrap items-center justify-center gap-x-5 xl:gap-x-7 gap-y-2 text-espresso/65 font-serif tracking-[0.12em] uppercase text-xs sm:text-sm whitespace-nowrap">
            {PRESS_PUBLICATIONS.map((pub, idx) => (
              <Fragment key={pub}>
                {idx > 0 && (
                  <span className="text-templegold/70" aria-hidden="true">
                    &bull;
                  </span>
                )}
                <span>{pub}</span>
              </Fragment>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 bg-ivory/85 border border-templegold/45 px-5 py-2.5 rounded-full shrink-0">
          <span className="text-templegold text-sm tracking-tight" aria-hidden="true">
            &#9733;&#9733;&#9733;&#9733;&#9733;
          </span>
          <span className="text-xs sm:text-[13px] font-medium text-espresso">
            <strong>{STUDIO_CONFIG.ratingText}</strong>{' '}
            <span className="text-taupe">{STUDIO_CONFIG.ratingSubtext}</span>
          </span>
        </div>
      </div>
    </section>
  );
}
