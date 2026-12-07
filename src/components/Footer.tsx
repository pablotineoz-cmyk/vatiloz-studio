import { CONTACT_CONFIG } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';
import { InstagramIcon, TikTokIcon, YouTubeIcon } from './SocialIcons';

interface FooterProps {
  onEnterUniverse: () => void;
}

export function Footer({ onEnterUniverse }: FooterProps) {
  const { t } = useLanguage();

  return (
    <footer className="studio-footer">
      <div className="footer-inner">
        {/* Top Architectural Row: Brand Statement + Back to Top */}
        <div className="footer-top-row">
          <div className="footer-brand-block">
            <a href="#hero" className="brand-mark">
              <span className="brand-dot" />
              <span className="brand-name">{t.footer.brandName}</span>
            </a>
            <p className="footer-statement">{t.footer.statement}</p>
          </div>

          <a href="#hero" className="footer-top-btn">
            {t.footer.backToTop}
          </a>
        </div>

        {/* Asymmetric Multi-Column Directory */}
        <div className="footer-grid">
          {/* Column 1: EXPLORE */}
          <div className="footer-col">
            <div className="footer-col__title">{t.footer.exploreTitle}</div>
            <nav className="footer-nav" aria-label="Footer navigation">
              <a href="#hero" className="footer-link">
                {t.footer.exploreLinks.home}
              </a>
              <a href="#services" className="footer-link">
                {t.footer.exploreLinks.services}
              </a>
              <a href="#packages" className="footer-link">
                {t.footer.exploreLinks.solutions}
              </a>
              <a href="#work" className="footer-link">
                {t.footer.exploreLinks.portfolio}
              </a>
              <button
                type="button"
                className="footer-link footer-link--btn"
                onClick={onEnterUniverse}
              >
                {t.footer.exploreLinks.universe}
              </button>
              <a href="#faq" className="footer-link">
                {t.footer.exploreLinks.faq}
              </a>
              <a href="#contact" className="footer-link">
                {t.footer.exploreLinks.contact}
              </a>
            </nav>
          </div>

          {/* Column 2: SERVICES */}
          <div className="footer-col">
            <div className="footer-col__title">{t.footer.servicesTitle}</div>
            <ul className="footer-services-list">
              {t.footer.servicesList.map((srv) => (
                <li key={srv}>
                  <a href="#services" className="footer-link">
                    {srv}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: CONNECT */}
          <div className="footer-col">
            <div className="footer-col__title">{t.footer.connectTitle}</div>
            <div className="footer-connect-list">
              {CONTACT_CONFIG.email && (
                <a href={`mailto:${CONTACT_CONFIG.email}`} className="footer-link">
                  {CONTACT_CONFIG.email}
                </a>
              )}
              {CONTACT_CONFIG.instagramUrl && (
                <a
                  href={CONTACT_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="footer-link footer-link--social"
                >
                  <InstagramIcon />
                  <span>Instagram ({CONTACT_CONFIG.instagramHandle}) ↗</span>
                </a>
              )}
              {CONTACT_CONFIG.youtubeUrl && (
                <a
                  href={CONTACT_CONFIG.youtubeUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="footer-link footer-link--social"
                >
                  <YouTubeIcon />
                  <span>YouTube ({CONTACT_CONFIG.youtubeHandle}) ↗</span>
                </a>
              )}
              {CONTACT_CONFIG.tiktokUrl && (
                <a
                  href={CONTACT_CONFIG.tiktokUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="footer-link footer-link--social"
                >
                  <TikTokIcon />
                  <span>TikTok ({CONTACT_CONFIG.tiktokHandle}) ↗</span>
                </a>
              )}
              {CONTACT_CONFIG.whatsappUrl && (
                <a
                  href={CONTACT_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="footer-link"
                >
                  {CONTACT_CONFIG.whatsappLabel} ↗
                </a>
              )}
            </div>
          </div>

          {/* Column 4: GLOBAL AVAILABILITY & LEGAL */}
          <div className="footer-col footer-col--meta">
            <div className="footer-col__title">{t.footer.availabilityTitle}</div>
            <ul className="footer-availability">
              {t.footer.availabilityLines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>

            <div className="footer-legal-block">
              <div className="footer-col__title">{t.footer.legalTitle}</div>
              <div className="footer-legal-items">
                <span>{t.footer.privacy}</span>
                <span aria-hidden="true">·</span>
                <span>{t.footer.terms}</span>
              </div>
              <p className="footer-legal-note">{t.footer.legalPending}</p>
            </div>
          </div>
        </div>

        {/* Monumental Wordmark Signature */}
        <div className="footer-monument" aria-hidden="true">
          VATILOZ
        </div>

        {/* Bottom Copyright Bar */}
        <div className="footer-bottom">
          <span>{t.footer.rights}</span>
          <span>{t.footer.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
