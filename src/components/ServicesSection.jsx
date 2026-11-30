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
      className={`py-20 sm:py-24 lg:py-28 bg-velvet border-y border-hairline reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl space-y-3 mb-14">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-px w-6 bg-templegold" />
            <span className="text-[11px] uppercase tracking-[0.22em] text-templegold font-semibold">
              Beyond Just Makeup
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-ivory leading-tight">
            Four Pillars of Unhurried Bridal Craft
          </h2>
          <p className="text-sm sm:text-base text-sandstone leading-relaxed">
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
                className="group bg-atelier border border-hairline rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-templegold/75 hover:shadow-card"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-nocturne border-b border-hairline">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-atelier via-transparent to-transparent opacity-80" />
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                      <span className="font-serif text-xl italic text-templegold bg-nocturne/85 backdrop-blur-sm border border-templegold/40 px-3 py-0.5 rounded-full">
                        {service.numeral}
                      </span>
                      <div className="w-10 h-10 rounded-full bg-nocturne/85 backdrop-blur-sm border border-templegold/40 flex items-center justify-center text-templegold">
                        <IconComponent className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-serif text-2xl font-medium text-ivory mb-3 leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-sm text-sandstone leading-relaxed">{service.description}</p>
                  </div>
                </div>

                <p className="mx-6 mb-6 pt-4 border-t border-hairline text-[11px] uppercase tracking-[0.16em] text-templegold font-semibold">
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
