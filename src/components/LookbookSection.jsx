import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { LOOKBOOK_CATEGORIES, LOOKBOOK_ITEMS } from '../data/studioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export default function LookbookSection({ onInquireLook }) {
  const [sectionRef, isVisible] = useRevealOnScroll();
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const closeBtnRef = useRef(null);
  const lastFocusedRef = useRef(null);

  const visibleLooks =
    activeFilter === 'all'
      ? LOOKBOOK_ITEMS
      : LOOKBOOK_ITEMS.filter((item) => item.category === activeFilter);

  const activeLook = lightboxIdx !== null ? visibleLooks[lightboxIdx] : null;

  useEffect(() => {
    if (lightboxIdx === null) return;

    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + visibleLooks.length) % visibleLooks.length
        );
      } else if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % visibleLooks.length));
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxIdx, visibleLooks.length]);

  function openLightbox(idx) {
    lastFocusedRef.current = document.activeElement;
    setLightboxIdx(idx);
  }

  function closeLightbox() {
    setLightboxIdx(null);
    requestAnimationFrame(() => {
      if (lastFocusedRef.current && typeof lastFocusedRef.current.focus === 'function') {
        lastFocusedRef.current.focus();
      }
    });
  }

  function handlePrev() {
    setLightboxIdx((prev) => (prev - 1 + visibleLooks.length) % visibleLooks.length);
  }

  function handleNext() {
    setLightboxIdx((prev) => (prev + 1) % visibleLooks.length);
  }

  function handleInquire() {
    if (!activeLook) return;
    const selected = activeLook;
    setLightboxIdx(null);
    onInquireLook({
      label: `Inspired by: ${selected.title} (${selected.categoryLabel})`,
      eventKeys: [selected.category],
      notesPrefix: `Inspired by "${selected.title}" (${selected.finish}). `,
    });
  }

  return (
    <>
      <section
        id="lookbook"
        ref={sectionRef}
        className={`py-20 sm:py-24 lg:py-28 bg-nocturne reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-px w-6 bg-templegold" />
                <span className="text-[11px] uppercase tracking-[0.22em] text-templegold font-semibold">
                  Curated 4K Bridal Lookbook
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-ivory leading-tight">
                Every Ceremony, Its Own Quiet Radiance
              </h2>
              <p className="text-sm sm:text-base text-sandstone leading-relaxed">
                From dawn temple muhurthams in heavy heirloom silks to candlelit sangeet glamour and
                reception couture—explore how skin-first artistry adapts to every light, fabric, and
                ritual in ultra-crisp 4K detail.
              </p>
            </div>

            <p id="lookbook-count" className="text-xs uppercase tracking-[0.18em] text-sandstone font-medium lg:pb-1">
              Showing {visibleLooks.length} Signature {visibleLooks.length === 1 ? 'Look' : 'Looks'}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter bridal looks by wedding ceremony"
            className="flex flex-wrap items-center gap-2.5 mb-10 pb-2"
          >
            {LOOKBOOK_CATEGORIES.map((cat) => {
              const isSelected = activeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setLightboxIdx(null);
                    setActiveFilter(cat.id);
                  }}
                  className={`lookbook-filter-btn px-5 py-2.5 rounded-full text-xs sm:text-[13px] font-medium border transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-templegold text-nocturne border-templegold font-semibold'
                      : 'bg-atelier/50 text-ivory border-hairline hover:border-templegold hover:bg-atelier'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div
            id="lookbook-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8 items-start"
          >
            {visibleLooks.map((item, idx) => {
              const staggerClass = activeFilter === 'all' && idx % 3 === 1 ? 'lg:mt-8' : '';
              const frameClass = item.archFrame ? 'jharokha-arch' : 'rounded-2xl';
              return (
                <article key={item.id} className={`group ${staggerClass}`}>
                  <button
                    type="button"
                    onClick={() => openLightbox(idx)}
                    className="look-card-trigger w-full text-left focus:outline-none cursor-pointer"
                    aria-label={`Inspect ${item.title} bridal look`}
                  >
                    <div
                      className={`relative ${frameClass} overflow-hidden border border-hairline bg-velvet aspect-[4/5] shadow-sm transition-all duration-300 group-hover:border-templegold/60 group-hover:shadow-editorial`}
                    >
                      <img
                        src={item.image}
                        alt={item.caption}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-nocturne/85 via-nocturne/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-5">
                        <span className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-ivory">
                          <span>View 4K Breakdown</span>
                          <ArrowRight className="w-3.5 h-3.5 text-templegold" strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.2em] px-2.5 py-1 rounded-full bg-nocturne/80 border border-templegold/50 text-templegold font-semibold">
                          4K UHD
                        </span>
                      </div>
                    </div>

                    <div className="pt-4 space-y-1.5">
                      <span className="inline-block text-[10px] uppercase tracking-[0.18em] text-templegold font-semibold">
                        {item.categoryLabel}
                      </span>
                      <h3 className="font-serif text-xl font-medium text-ivory group-hover:text-templegold transition-colors leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-sandstone leading-relaxed">
                        {item.caption}
                      </p>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {activeLook && (
        <div
          id="lookbook-lightbox"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
        >
          <div onClick={closeLightbox} className="fixed inset-0 bg-black/85 backdrop-blur-sm" />

          <div className="relative z-10 w-full max-w-5xl bg-velvet border border-templegold/35 rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12 max-h-[92vh]">
            <button
              ref={closeBtnRef}
              id="lightbox-close"
              type="button"
              onClick={closeLightbox}
              aria-label="Close lookbook modal"
              className="absolute top-3.5 right-3.5 z-20 w-10 h-10 rounded-full bg-atelier/90 border border-hairline text-ivory hover:bg-templegold hover:text-nocturne flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
            </button>

            <div className="md:col-span-7 bg-nocturne relative aspect-[4/5] md:aspect-auto md:min-h-[520px] max-h-[54vh] md:max-h-[88vh]">
              <img
                id="lightbox-img"
                src={activeLook.image}
                alt={activeLook.caption}
                className="w-full h-full object-cover object-top"
              />

              <button
                id="lightbox-prev"
                type="button"
                onClick={handlePrev}
                aria-label="Previous bridal look"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-nocturne/85 border border-templegold/45 text-ivory hover:bg-templegold hover:text-nocturne flex items-center justify-center shadow-sm transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
              <button
                id="lightbox-next"
                type="button"
                onClick={handleNext}
                aria-label="Next bridal look"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-nocturne/85 border border-templegold/45 text-ivory hover:bg-templegold hover:text-nocturne flex items-center justify-center shadow-sm transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span
                    id="lightbox-category"
                    className="inline-block text-[10px] uppercase tracking-[0.2em] font-semibold text-templegold bg-atelier border border-templegold/40 px-3 py-1 rounded-full"
                  >
                    {activeLook.categoryLabel}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-sandstone">
                    4K Resolution
                  </span>
                </div>
                <h3
                  id="lightbox-title"
                  className="font-serif text-2xl sm:text-3xl font-medium text-ivory leading-snug"
                >
                  {activeLook.title}
                </h3>
                <p
                  id="lightbox-location"
                  className="text-xs uppercase tracking-[0.16em] text-sandstone font-medium"
                >
                  {activeLook.location}
                </p>
                <p id="lightbox-description" className="text-sm text-ivory/85 leading-relaxed pt-1">
                  {activeLook.description}
                </p>

                <div className="pt-4 border-t border-hairline space-y-2.5 text-xs sm:text-[13px]">
                  <div>
                    <span className="text-sandstone uppercase tracking-wider text-[10px] block">
                      Skin &amp; Makeup Finish
                    </span>
                    <span id="lightbox-finish" className="font-medium text-ivory">
                      {activeLook.finish}
                    </span>
                  </div>
                  <div>
                    <span className="text-sandstone uppercase tracking-wider text-[10px] block">
                      Hair &amp; Draping Architecture
                    </span>
                    <span id="lightbox-styling" className="font-medium text-ivory">
                      {activeLook.styling}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-hairline">
                <button
                  id="lightbox-inquire-btn"
                  type="button"
                  onClick={handleInquire}
                  className="w-full bg-sindoor hover:bg-sindoor-hover text-white text-xs font-semibold uppercase tracking-[0.16em] py-3.5 px-5 rounded-full border border-templegold/30 transition-colors cursor-pointer"
                >
                  Inquire About This Look
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
