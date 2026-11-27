import { Clock, Crown, Layers, Sparkles } from 'lucide-react';
import { SERVICES } from '../data/studioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

const ICON_MAP = {
  sparkles: Sparkles,
  crown: Crown,
  layers: Layers,
  clock: Clock,
};

export default function ServicesSection() {
  const [sectionRef, isVisible] = useRevealOnScroll();

  return (
    <section
      id="services"
      ref={sectionRef}
      className={`py-20 sm:py-24 lg:py-28 bg-sandalwood border-y border-hairline reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl space-y-3 mb-14">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-px w-6 bg-templegold" />
            <span className="text-[11px] uppercase tracking-[0.22em] text-templegold-deep font-semibold">
              Beyond Just Makeup
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-espresso leading-tight">
            Four Pillars of Unhurried Bridal Craft
          </h2>
          <p className="text-sm sm:text-base text-taupe leading-relaxed">
            A luminous wedding look is equal parts climate-proof skin chemistry, sculptural hair
            architecture, heirloom textile draping, and serene wedding-morning orchestration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {SERVICES.map((service) => {
            const IconComponent = ICON_MAP[service.icon] || Sparkles;
            return (
              <article
                key={service.numeral}
                className="group bg-ivory border border-hairline rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 hover:border-templegold hover:shadow-card"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-serif text-2xl italic text-templegold-deep">
                      {service.numeral}
                    </span>
                    <div className="w-11 h-11 rounded-full bg-sandalwood border border-hairline flex items-center justify-center text-sindoor group-hover:border-templegold transition-colors">
                      <IconComponent className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-espresso mb-3 leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-sm text-taupe leading-relaxed">{service.description}</p>
                </div>
                <p className="mt-6 pt-4 border-t border-hairline text-[11px] uppercase tracking-[0.16em] text-templegold-deep font-semibold">
                  {service.footerTag}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
