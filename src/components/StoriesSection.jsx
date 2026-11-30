import { TESTIMONIALS } from '../data/studioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export default function StoriesSection() {
  const [sectionRef, isVisible] = useRevealOnScroll();

  return (
    <section
      id="stories"
      ref={sectionRef}
      className={`py-20 sm:py-24 lg:py-28 bg-velvet border-y border-hairline reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-px w-6 bg-templegold" />
              <span className="text-[11px] uppercase tracking-[0.22em] text-templegold font-semibold">
                Love Notes
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-ivory leading-tight">
              Words From Our Brides
            </h2>
          </div>
          <p className="text-sm text-sandstone max-w-sm">
            Verified reviews from real brides across temple muhurthams, palace pheras, and
            destination celebrations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {TESTIMONIALS.map((story) => (
            <blockquote
              key={story.id}
              className="bg-atelier border border-hairline rounded-2xl p-8 flex flex-col justify-between shadow-card hover:border-templegold/45 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-templegold text-xs tracking-widest" aria-label="5 out of 5 stars">
                    &#9733;&#9733;&#9733;&#9733;&#9733;
                  </span>
                  <span className="font-serif text-4xl leading-none text-templegold/55" aria-hidden="true">
                    &ldquo;
                  </span>
                </div>
                <p className="text-[15px] text-ivory/90 leading-relaxed font-normal">
                  {story.quote}
                </p>
              </div>
              <footer className="mt-7 pt-5 border-t border-hairline flex items-center gap-3.5">
                <img
                  src={story.avatar}
                  alt={`${story.name} bridal portrait`}
                  loading="lazy"
                  className="w-12 h-12 rounded-full object-cover object-top border border-templegold/60 shrink-0"
                />
                <div>
                  <p className="font-serif text-xl font-semibold text-ivory">{story.name}</p>
                  <p className="text-xs text-sandstone mt-0.5">{story.meta}</p>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
