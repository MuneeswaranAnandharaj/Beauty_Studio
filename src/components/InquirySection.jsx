import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { EVENT_OPTIONS, PARTY_SIZES, STUDIO_CONFIG } from '../data/studioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

const INITIAL_FORM = {
  brideName: '',
  phone: '',
  email: '',
  weddingDates: '',
  venue: '',
  partySize: PARTY_SIZES[0],
  events: [],
  notes: '',
};

export default function InquirySection({ prefill, onClearPrefill }) {
  const [sectionRef, isVisible] = useRevealOnScroll();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const nameInputRef = useRef(null);
  const successRef = useRef(null);

  useEffect(() => {
    if (!prefill) return;

    setFormData((prev) => {
      const nextEvents = prefill.replaceEvents
        ? [...prefill.eventKeys]
        : Array.from(new Set([...prev.events, ...prefill.eventKeys]));
      const nextNotes =
        prefill.notesPrefix && !prev.notes.includes(prefill.notesPrefix.trim())
          ? `${prefill.notesPrefix}${prev.notes}`
          : prev.notes;
      return {
        ...prev,
        events: nextEvents,
        notes: nextNotes,
      };
    });

    setErrors((prev) => ({ ...prev, events: '' }));
    setSubmittedRecord(null);

    const inquiryEl = document.getElementById('inquiry');
    if (inquiryEl) {
      inquiryEl.scrollIntoView({ behavior: 'smooth' });
    }
    if (prefill.focusName) {
      setTimeout(() => nameInputRef.current?.focus({ preventScroll: true }), 500);
    }
  }, [prefill]);

  function handleFieldChange(field, value) {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  }

  function handleEventToggle(eventKey) {
    setFormData((prev) => {
      const exists = prev.events.includes(eventKey);
      const events = exists
        ? prev.events.filter((k) => k !== eventKey)
        : [...prev.events, eventKey];
      return { ...prev, events };
    });
    if (errors.events) {
      setErrors((prev) => ({ ...prev, events: '' }));
    }
  }

  function handleClearPrefill() {
    setFormData((prev) => ({ ...prev, events: [] }));
    onClearPrefill();
  }

  function validate() {
    const nextErrors = {};
    if (formData.brideName.trim().length < 2) {
      nextErrors.brideName = 'Please enter the bride’s full name.';
    }
    const digitsOnly = formData.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10+ digit WhatsApp or phone number.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formData.weddingDates.trim().length < 3) {
      nextErrors.weddingDates = 'Please enter your wedding date(s).';
    }
    if (formData.venue.trim().length < 2) {
      nextErrors.venue = 'Please share your wedding city or venue.';
    }
    if (formData.events.length === 0) {
      nextErrors.events = 'Please select at least one ceremony requiring bridal artistry.';
    }
    return nextErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstKey = Object.keys(validationErrors)[0];
      const targetEl = document.getElementById(
        firstKey === 'brideName'
          ? 'bride-name'
          : firstKey === 'phone'
          ? 'bride-phone'
          : firstKey === 'email'
          ? 'bride-email'
          : firstKey === 'weddingDates'
          ? 'wedding-dates'
          : firstKey === 'venue'
          ? 'wedding-venue'
          : ''
      );
      targetEl?.focus();
      return;
    }

    const selectedLabels = EVENT_OPTIONS.filter((opt) => formData.events.includes(opt.key)).map(
      (opt) => opt.label
    );

    setSubmittedRecord({
      firstName: formData.brideName.trim().split(' ')[0],
      eventsText: selectedLabels.join(', '),
      partySize: formData.partySize,
      weddingDates: formData.weddingDates.trim(),
      venue: formData.venue.trim(),
    });

    requestAnimationFrame(() => {
      successRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  function handleReset() {
    setFormData(INITIAL_FORM);
    setErrors({});
    setSubmittedRecord(null);
    onClearPrefill();
  }

  return (
    <section
      id="inquiry"
      ref={sectionRef}
      className={`py-20 sm:py-24 lg:py-28 bg-ivory reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 bg-sandalwood border border-hairline rounded-2xl p-8 sm:p-10 space-y-7">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-px w-6 bg-templegold" />
                <span className="text-[11px] uppercase tracking-[0.22em] text-templegold-deep font-semibold">
                  Personal Consultation Request
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-espresso leading-tight">
                Reserve Your Wedding Dates With Zero Pressure
              </h2>
              <p className="text-sm sm:text-[15px] text-taupe leading-relaxed">
                Share your wedding dates, ceremony venues, and the mood you envision. Our bridal
                concierge reviews every inquiry personally and replies within 24 hours.
              </p>
            </div>

            <div className="space-y-4 pt-2 border-t border-hairline">
              <p className="text-[11px] uppercase tracking-[0.2em] text-templegold-deep font-semibold pt-2">
                What Happens Next
              </p>
              {[
                'We check muhurtham & multi-day calendar availability for your dates.',
                'You receive a tailored collection guide & transparent quote via WhatsApp and Email within 24 hours.',
                'Optional 15-minute video or in-studio consult with Meera before blocking your date.',
              ].map((stepText, idx) => (
                <div key={idx} className="flex items-start gap-3.5">
                  <span className="w-6 h-6 rounded-full bg-ivory border border-templegold text-[11px] font-semibold flex items-center justify-center shrink-0 text-espresso">
                    {idx + 1}
                  </span>
                  <p className="text-sm text-espresso/90">{stepText}</p>
                </div>
              ))}
            </div>

            <div className="bg-ivory border border-hairline rounded-xl p-5 space-y-2.5 text-sm">
              <p className="text-[11px] uppercase tracking-[0.18em] text-taupe font-semibold">
                Prefer Direct WhatsApp?
              </p>
              <p className="font-serif text-xl font-medium text-espresso">
                {STUDIO_CONFIG.phoneDisplay}
              </p>
              <p className="text-xs text-taupe">
                {STUDIO_CONFIG.email} &bull; {STUDIO_CONFIG.studioHours}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-ivory border border-hairline rounded-2xl p-7 sm:p-10 shadow-card">
            {!submittedRecord ? (
              <form id="bridal-inquiry-form" onSubmit={handleSubmit} noValidate className="space-y-6">
                {prefill?.label && (
                  <div
                    id="prefill-banner"
                    className="bg-sandalwood border border-templegold/60 rounded-xl px-4 py-3 text-xs sm:text-[13px] text-espresso flex items-center justify-between gap-3"
                  >
                    <span id="prefill-banner-text">{prefill.label}</span>
                    <button
                      type="button"
                      id="clear-prefill"
                      onClick={handleClearPrefill}
                      className="text-sindoor font-semibold hover:underline shrink-0"
                    >
                      Clear
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="bride-name"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-espresso mb-2"
                    >
                      Bride’s Full Name <span className="text-sindoor">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="bride-name"
                      name="brideName"
                      type="text"
                      required
                      autoComplete="name"
                      value={formData.brideName}
                      onChange={(e) => handleFieldChange('brideName', e.target.value)}
                      aria-invalid={Boolean(errors.brideName)}
                      placeholder="e.g., Ananya Raghavan"
                      className={`w-full rounded-xl border bg-ivory px-4 py-3 text-sm text-espresso placeholder:text-taupe/60 focus:border-sindoor focus:outline-none focus:ring-1 focus:ring-sindoor transition-colors ${
                        errors.brideName ? 'border-sindoor' : 'border-hairline'
                      }`}
                    />
                    {errors.brideName && (
                      <p className="text-xs text-sindoor mt-1.5">{errors.brideName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="bride-phone"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-espresso mb-2"
                    >
                      WhatsApp / Phone Number <span className="text-sindoor">*</span>
                    </label>
                    <input
                      id="bride-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      placeholder="+91 98XXX XXXXX"
                      className={`w-full rounded-xl border bg-ivory px-4 py-3 text-sm text-espresso placeholder:text-taupe/60 focus:border-sindoor focus:outline-none focus:ring-1 focus:ring-sindoor transition-colors ${
                        errors.phone ? 'border-sindoor' : 'border-hairline'
                      }`}
                    />
                    {errors.phone && <p className="text-xs text-sindoor mt-1.5">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="bride-email"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-espresso mb-2"
                    >
                      Email Address <span className="text-sindoor">*</span>
                    </label>
                    <input
                      id="bride-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      placeholder="ananya@example.com"
                      className={`w-full rounded-xl border bg-ivory px-4 py-3 text-sm text-espresso placeholder:text-taupe/60 focus:border-sindoor focus:outline-none focus:ring-1 focus:ring-sindoor transition-colors ${
                        errors.email ? 'border-sindoor' : 'border-hairline'
                      }`}
                    />
                    {errors.email && <p className="text-xs text-sindoor mt-1.5">{errors.email}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="wedding-dates"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-espresso mb-2"
                    >
                      Wedding Date(s) <span className="text-sindoor">*</span>
                    </label>
                    <input
                      id="wedding-dates"
                      name="weddingDates"
                      type="text"
                      required
                      value={formData.weddingDates}
                      onChange={(e) => handleFieldChange('weddingDates', e.target.value)}
                      aria-invalid={Boolean(errors.weddingDates)}
                      placeholder="e.g., 14–16 Feb 2027 (Multi-day or single date)"
                      className={`w-full rounded-xl border bg-ivory px-4 py-3 text-sm text-espresso placeholder:text-taupe/60 focus:border-sindoor focus:outline-none focus:ring-1 focus:ring-sindoor transition-colors ${
                        errors.weddingDates ? 'border-sindoor' : 'border-hairline'
                      }`}
                    />
                    {errors.weddingDates && (
                      <p className="text-xs text-sindoor mt-1.5">{errors.weddingDates}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="wedding-venue"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-espresso mb-2"
                    >
                      Wedding City &amp; Venue <span className="text-sindoor">*</span>
                    </label>
                    <input
                      id="wedding-venue"
                      name="venue"
                      type="text"
                      required
                      value={formData.venue}
                      onChange={(e) => handleFieldChange('venue', e.target.value)}
                      aria-invalid={Boolean(errors.venue)}
                      placeholder="e.g., ITC Grand Chola, Chennai"
                      className={`w-full rounded-xl border bg-ivory px-4 py-3 text-sm text-espresso placeholder:text-taupe/60 focus:border-sindoor focus:outline-none focus:ring-1 focus:ring-sindoor transition-colors ${
                        errors.venue ? 'border-sindoor' : 'border-hairline'
                      }`}
                    />
                    {errors.venue && <p className="text-xs text-sindoor mt-1.5">{errors.venue}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="party-size"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-espresso mb-2"
                    >
                      Party Size <span className="text-sindoor">*</span>
                    </label>
                    <select
                      id="party-size"
                      name="partySize"
                      value={formData.partySize}
                      onChange={(e) => handleFieldChange('partySize', e.target.value)}
                      className="w-full rounded-xl border border-hairline bg-ivory px-4 py-3 text-sm text-espresso focus:border-sindoor focus:outline-none focus:ring-1 focus:ring-sindoor transition-colors cursor-pointer"
                    >
                      {PARTY_SIZES.map((size) => (
                        <option key={size} value={size}>
                          {size}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <fieldset>
                  <legend className="block text-xs font-semibold uppercase tracking-[0.14em] text-espresso mb-3">
                    Events Requiring Service <span className="text-sindoor">*</span>
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {EVENT_OPTIONS.map((evt) => {
                      const checked = formData.events.includes(evt.key);
                      return (
                        <label key={evt.key} className="event-chip cursor-pointer">
                          <input
                            type="checkbox"
                            name="events"
                            value={evt.label}
                            checked={checked}
                            onChange={() => handleEventToggle(evt.key)}
                            className="sr-only"
                          />
                          <span className="flex items-center justify-between px-4 py-3 rounded-xl border border-hairline text-sm text-espresso hover:border-templegold transition-all">
                            <span>{evt.label}</span>
                            <Check
                              className="event-check-icon w-4 h-4 opacity-0 scale-75 transition-all"
                              strokeWidth={2}
                              aria-hidden="true"
                            />
                          </span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.events && (
                    <p id="events-error" className="text-xs text-sindoor mt-2">
                      {errors.events}
                    </p>
                  )}
                </fieldset>

                <div>
                  <label
                    htmlFor="bridal-notes"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-espresso mb-2"
                  >
                    Tell us about your outfits &amp; dream bridal look
                  </label>
                  <textarea
                    id="bridal-notes"
                    name="notes"
                    rows={4}
                    value={formData.notes}
                    onChange={(e) => handleFieldChange('notes', e.target.value)}
                    placeholder="Share your saree or lehenga colors, muhurtham timing (e.g., 6 AM dawn slot), skin preferences, or inspiration notes..."
                    className="w-full rounded-xl border border-hairline bg-ivory px-4 py-3 text-sm text-espresso placeholder:text-taupe/60 focus:border-sindoor focus:outline-none focus:ring-1 focus:ring-sindoor transition-colors resize-y"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 bg-sindoor hover:bg-sindoor-hover text-white text-sm font-medium tracking-wide px-8 py-4 rounded-full transition-all shadow-sm hover:shadow-md cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sindoor"
                  >
                    <span>Request Date Availability</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                  <p className="text-xs text-taupe">No spam, ever. Personal reply within 24 hours.</p>
                </div>
              </form>
            ) : (
              <div
                ref={successRef}
                id="inquiry-success"
                className="py-8 text-center space-y-5"
                role="status"
                aria-live="polite"
              >
                <div className="w-14 h-14 rounded-full bg-sandalwood border border-templegold mx-auto flex items-center justify-center text-sindoor">
                  <Check className="w-7 h-7" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div className="space-y-2 max-w-md mx-auto">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-templegold-deep font-semibold">
                    Inquiry Received
                  </p>
                  <h3 className="font-serif text-3xl sm:text-4xl font-medium text-espresso">
                    Thank you,{' '}
                    <span id="success-bride-name" className="italic text-sindoor">
                      {submittedRecord.firstName}
                    </span>
                  </h3>
                  <p id="success-summary" className="text-sm sm:text-[15px] text-taupe leading-relaxed">
                    We have received your availability request for {submittedRecord.eventsText} (
                    {submittedRecord.partySize}) on {submittedRecord.weddingDates} in{' '}
                    {submittedRecord.venue}.
                  </p>
                </div>
                <div className="bg-sandalwood/75 border border-hairline rounded-xl p-4 max-w-md mx-auto text-xs text-espresso/85 leading-relaxed">
                  Our bridal concierge is verifying our muhurtham &amp; destination calendar and will
                  reach out personally within <strong>24 hours via WhatsApp &amp; Email</strong>.
                </div>
                <button
                  type="button"
                  id="reset-inquiry-btn"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center border border-espresso/25 hover:border-espresso px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.15em] text-espresso transition-colors cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
