import { useEffect, useRef, useState } from 'react';
import { CONTACT_CONFIG } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';
import { InstagramIcon, TikTokIcon, YouTubeIcon } from './SocialIcons';

interface ContactSectionProps {
  preselectedProjectType: string;
  preselectedPackage?: string;
}

interface FormState {
  name: string;
  email: string;
  company: string;
  country: string;
  projectType: string;
  budget: string;
  website: string;
  description: string;
  honeypot: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  company: '',
  country: '',
  projectType: 'AI Video',
  budget: '',
  website: '',
  description: '',
  honeypot: '',
};

export function ContactSection({ preselectedProjectType, preselectedPackage = '' }: ContactSectionProps) {
  const { lang, t } = useLanguage();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [selectedPackage, setSelectedPackage] = useState<string>('');
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState<string>('');
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (preselectedProjectType) {
      setForm((prev) => ({ ...prev, projectType: preselectedProjectType }));
    }
  }, [preselectedProjectType]);

  useEffect(() => {
    if (preselectedPackage) {
      setSelectedPackage(preselectedPackage);
    }
  }, [preselectedPackage]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) {
      nextErrors.name = t.contact.form.validationName;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = t.contact.form.validationEmail;
    }
    if (!form.projectType.trim()) {
      nextErrors.projectType = t.contact.form.validationProjectType;
    }
    if (form.description.trim().length < 15) {
      nextErrors.description = t.contact.form.validationDescription;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[VatiloZ Inquiry] ${form.projectType || 'Project'} — ${form.name || 'New Client'}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nCompany/Brand: ${form.company}\nCountry: ${form.country}\nSelected Solution: ${selectedPackage || 'Custom'}\nProject Type: ${form.projectType}\nBudget: ${form.budget || 'Not specified'}\nWebsite/Social: ${form.website || 'N/A'}\n\nProject Description:\n${form.description}`
    );
    return `mailto:${CONTACT_CONFIG.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'submitting') return;
    setServerError('');

    // Honeypot spam check
    if (form.honeypot) {
      return;
    }

    if (!validate()) {
      return;
    }

    if (!CONTACT_CONFIG.formEndpoint) {
      setStatus('error');
      setServerError(t.contact.form.errorNotConfigured);
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch(CONTACT_CONFIG.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `[VatiloZ Inquiry] ${selectedPackage || form.projectType} — ${form.name}`,
          name: form.name,
          email: form.email,
          message: form.description,
          selectedSolution: selectedPackage || undefined,
          company: form.company,
          country: form.country,
          projectType: form.projectType,
          budget: form.budget,
          website: form.website,
          language: lang,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setStatus('success');
      setErrors({});
      setSelectedPackage('');
      setForm(INITIAL_FORM);
    } catch {
      setStatus('error');
      setServerError(t.contact.form.errorNetwork);
    }
  };

  const focusForm = (defaultType?: string) => {
    if (defaultType) {
      setForm((prev) => ({ ...prev, projectType: defaultType }));
    }
    nameInputRef.current?.focus();
    nameInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section id="contact" className="studio-section contact-section">
      <div className="section-container">
        <div className="contact-layout">
          {/* Left Column: Conversion Pitch & Direct Channels */}
          <div className="contact-info-col">
            <div className="section-index">{t.contact.index}</div>
            <h2 className="contact-title">{t.contact.title}</h2>
            <p className="contact-subtitle">{t.contact.subtitle}</p>

            <div className="contact-cta-pair">
              <button
                type="button"
                className="mag-btn mag-btn--primary"
                onClick={() => focusForm()}
              >
                <span className="mag-btn__content">
                  <span className="mag-btn__dot" />
                  <span>{t.contact.ctaStart}</span>
                </span>
              </button>
              <button
                type="button"
                className="mag-btn mag-btn--secondary"
                onClick={() => focusForm('AI Video')}
              >
                <span className="mag-btn__content">
                  <span className="mag-btn__dot" />
                  <span>{t.contact.ctaQuote}</span>
                </span>
              </button>
            </div>

            <div className="direct-channels">
              <div className="direct-channels__title">{t.contact.directTitle}</div>
              <div className="direct-channels__list">
                <a href={`mailto:${CONTACT_CONFIG.email}`} className="channel-link">
                  <span className="channel-link__label">{t.contact.emailLabel}</span>
                  <span className="channel-link__val">{CONTACT_CONFIG.email}</span>
                </a>

                {CONTACT_CONFIG.instagramUrl && (
                  <a
                    href={CONTACT_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="channel-link"
                  >
                    <span className="channel-link__label channel-link__label--icon">
                      <InstagramIcon />
                      <span>{t.contact.instagramLabel}</span>
                    </span>
                    <span className="channel-link__val">{CONTACT_CONFIG.instagramHandle}</span>
                  </a>
                )}

                {CONTACT_CONFIG.youtubeUrl && (
                  <a
                    href={CONTACT_CONFIG.youtubeUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="channel-link"
                  >
                    <span className="channel-link__label channel-link__label--icon">
                      <YouTubeIcon />
                      <span>{t.contact.youtubeLabel}</span>
                    </span>
                    <span className="channel-link__val">{CONTACT_CONFIG.youtubeHandle}</span>
                  </a>
                )}

                {CONTACT_CONFIG.tiktokUrl && (
                  <a
                    href={CONTACT_CONFIG.tiktokUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="channel-link"
                  >
                    <span className="channel-link__label channel-link__label--icon">
                      <TikTokIcon />
                      <span>{t.contact.tiktokLabel}</span>
                    </span>
                    <span className="channel-link__val">{CONTACT_CONFIG.tiktokHandle}</span>
                  </a>
                )}

                {CONTACT_CONFIG.whatsappUrl && (
                  <a
                    href={CONTACT_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="channel-link"
                  >
                    <span className="channel-link__label">{t.contact.whatsappLabel}</span>
                    <span className="channel-link__val">{CONTACT_CONFIG.whatsappLabel} →</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Validated Bilingual Project Inquiry Form */}
          <div className="contact-form-col">
            <form className="inquiry-form" onSubmit={handleSubmit} noValidate>
              {/* Honeypot anti-spam field */}
              <div className="sr-only-field" aria-hidden="true">
                <label htmlFor="vatiloz-hp">Leave blank</label>
                <input
                  id="vatiloz-hp"
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.honeypot}
                  onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
                />
              </div>

              {selectedPackage && (
                <div className="selected-solution-pill" role="status">
                  <span>
                    {t.contact.form.selectedSolutionLabel}: <strong>{selectedPackage}</strong>
                  </span>
                  <button
                    type="button"
                    className="selected-solution-pill__clear"
                    onClick={() => setSelectedPackage('')}
                    aria-label="Clear selected solution"
                  >
                    ✕
                  </button>
                </div>
              )}

              <div className="contact-track-bar" role="group" aria-label={lang === 'es' ? 'Tipo de contacto' : 'Inquiry category'}>
                <span className="contact-track-label">
                  {lang === 'es' ? 'MOTIVO DE CONTACTO // LABORAL O COMERCIAL' : 'INQUIRY TYPE // HIRING OR CLIENT PROJECT'}
                </span>
                <div className="contact-track-pills">
                  {[
                    { value: 'Job Opportunity', label: lang === 'es' ? 'Oportunidad Laboral' : 'Job Opportunity', hire: true },
                    { value: 'Freelance Project', label: lang === 'es' ? 'Proyecto Freelance' : 'Freelance Project', hire: false },
                    { value: 'Agency Collaboration', label: lang === 'es' ? 'Colaboración Agencia' : 'Agency Collaboration', hire: false },
                    { value: 'Digital Product', label: lang === 'es' ? 'Producto Digital' : 'Digital Product', hire: false },
                    { value: 'Other Inquiry', label: lang === 'es' ? 'Otra Consulta' : 'Other Inquiry', hire: false },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      className={`contact-track-pill ${opt.hire ? 'contact-track-pill--hire' : ''} ${form.projectType === opt.value ? 'is-active' : ''}`}
                      onClick={() => setForm((prev) => ({ ...prev, projectType: opt.value }))}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-field">
                  <label htmlFor="c-name">{t.contact.form.name}</label>
                  <input
                    ref={nameInputRef}
                    id="c-name"
                    type="text"
                    required
                    placeholder={t.contact.form.namePlaceholder}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && <span className="field-error">{errors.name}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="c-email">{t.contact.form.email}</label>
                  <input
                    id="c-email"
                    type="email"
                    required
                    placeholder={t.contact.form.emailPlaceholder}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-field">
                  <label htmlFor="c-company">{t.contact.form.company}</label>
                  <input
                    id="c-company"
                    type="text"
                    placeholder={t.contact.form.companyPlaceholder}
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="c-country">{t.contact.form.country}</label>
                  <input
                    id="c-country"
                    type="text"
                    placeholder={t.contact.form.countryPlaceholder}
                    value={form.country}
                    onChange={(e) => setForm({ ...form, country: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-field">
                  <label htmlFor="c-type">{t.contact.form.projectType}</label>
                  <select
                    id="c-type"
                    required
                    value={form.projectType}
                    onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                    aria-invalid={Boolean(errors.projectType)}
                  >
                    {t.contact.form.projectTypes.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  {errors.projectType && <span className="field-error">{errors.projectType}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="c-budget">{t.contact.form.budget}</label>
                  <select
                    id="c-budget"
                    value={form.budget}
                    onChange={(e) => setForm({ ...form, budget: e.target.value })}
                  >
                    <option value="">{t.contact.form.budgetOptional}</option>
                    {CONTACT_CONFIG.budgetRanges[lang].map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="c-website">{t.contact.form.website}</label>
                <input
                  id="c-website"
                  type="url"
                  placeholder={t.contact.form.websitePlaceholder}
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label htmlFor="c-desc">{t.contact.form.description}</label>
                <textarea
                  id="c-desc"
                  rows={4}
                  required
                  placeholder={t.contact.form.descriptionPlaceholder}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  aria-invalid={Boolean(errors.description)}
                />
                {errors.description && <span className="field-error">{errors.description}</span>}
              </div>

              {status === 'success' && (
                <div className="form-banner form-banner--success" role="status">
                  <strong>{t.contact.form.successTitle}:</strong> {t.contact.form.successMessage}
                </div>
              )}

              {status === 'error' && (
                <div className="form-banner form-banner--error" role="alert">
                  <strong>{t.contact.form.errorTitle}:</strong> {serverError}
                </div>
              )}

              <div className="form-submit-row">
                <button
                  type="submit"
                  className="mag-btn mag-btn--primary"
                  disabled={status === 'submitting'}
                >
                  <span className="mag-btn__content">
                    <span className="mag-btn__dot" />
                    <span>
                      {status === 'submitting' ? t.contact.form.submitting : t.contact.form.submit}
                    </span>
                  </span>
                </button>

                <a href={buildMailtoHref()} className="mag-btn mag-btn--secondary">
                  <span className="mag-btn__content">
                    <span>{t.contact.form.mailtoFallback}</span>
                  </span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
