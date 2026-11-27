import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQS } from '../data/studioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export default function FaqSection() {
  const [sectionRef, isVisible] = useRevealOnScroll();
  const [openId, setOpenId] = useState(FAQS[0].id);

  function toggleFaq(id) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <section
      id="faq"
      ref={sectionRef}
      className={`py-20 sm:py-24 lg:py-28 bg-sandalwood border-y border-hairline reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-px w-6 bg-templegold" />
            <span className="text-[11px] uppercase tracking-[0.22em] text-templegold-deep font-semibold">
              Clarity Before You Book
            </span>
            <span className="h-px w-6 bg-templegold" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-espresso leading-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div
          id="faq-list"
          className="divide-y divide-hairline border-y border-hairline bg-ivory rounded-2xl px-6 sm:px-9 shadow-sm"
        >
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id} className="faq-item py-5 sm:py-6" data-open={isOpen}>
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  className="faq-trigger w-full flex items-center justify-between gap-4 text-left cursor-pointer group focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-xl sm:text-2xl font-medium text-espresso group-hover:text-sindoor transition-colors">
                    {faq.question}
                  </span>
                  <span className="w-8 h-8 rounded-full border border-hairline flex items-center justify-center shrink-0 text-espresso group-hover:border-templegold transition-colors">
                    {isOpen ? (
                      <Minus className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                    ) : (
                      <Plus className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                    )}
                  </span>
                </button>
                <div className="faq-panel">
                  <div className="faq-inner">
                    <p className="pt-3 pr-8 text-sm sm:text-[15px] text-taupe leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
