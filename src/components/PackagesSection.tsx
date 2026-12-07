import { useLanguage } from '../i18n/LanguageContext';

interface PackagesSectionProps {
  onSelectPackage: (packageTitle: string, projectType: string) => void;
}

export function PackagesSection({ onSelectPackage }: PackagesSectionProps) {
  const { t } = useLanguage();

  return (
    <section id="packages" className="studio-section packages-section">
      <div className="section-container">
        <div className="section-header">
          <div>
            <div className="section-index">{t.packages.index}</div>
            <h2 className="section-title">{t.packages.title}</h2>
            <p className="section-lead">{t.packages.subtitle}</p>
          </div>
        </div>

        <div className="packages-grid">
          {t.packages.items.map((pkg) => (
            <article key={pkg.id} className="package-card">
              <div className="package-card__top">
                <span className="package-card__num">{pkg.num}</span>
                <span className="package-card__quote-tag">{t.packages.pricingLabel}</span>
              </div>

              <h3 className="package-card__title">{pkg.title}</h3>
              <p className="package-card__desc">{pkg.description}</p>

              <div className="package-card__audience">
                <span className="package-label">{t.packages.audienceLabel}</span>
                <p>{pkg.idealFor}</p>
              </div>

              <div className="package-card__cols">
                <div>
                  <div className="package-label">{t.packages.servicesLabel}</div>
                  <ul className="package-list">
                    {pkg.services.map((srv) => (
                      <li key={srv}>{srv}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="package-label">{t.packages.deliverablesLabel}</div>
                  <ul className="package-list package-list--deliverables">
                    {pkg.deliverables.map((del) => (
                      <li key={del}>{del}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="package-card__footer">
                <button
                  type="button"
                  className="mag-btn mag-btn--primary"
                  onClick={() => onSelectPackage(`${pkg.num} — ${pkg.title}`, pkg.projectTypeValue)}
                >
                  <span className="mag-btn__content">
                    <span className="mag-btn__dot" />
                    <span>{t.packages.cta}</span>
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
