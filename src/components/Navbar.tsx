import { useEffect, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

const SECTION_IDS = ['hero', 'work', 'services', 'lab', 'about', 'contact'] as const;

interface NavbarProps {
  onEnterUniverse: () => void;
}

export function Navbar({ onEnterUniverse }: NavbarProps) {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      let current: string = 'hero';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: t.nav.home },
    { id: 'work', label: t.nav.work },
    { id: 'services', label: t.nav.services },
    { id: 'lab', label: t.nav.lab },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className={`studio-header ${scrolled || mobileMenuOpen ? 'is-scrolled' : ''}`}>
      <a href="#hero" className="brand-mark" onClick={handleNavClick}>
        <span className="brand-dot" />
        <span className="brand-name">VatiloZ</span>
      </a>

      <nav className="desktop-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
          >
            {item.label}
          </a>
        ))}
        <button type="button" className="nav-universe-btn" onClick={onEnterUniverse}>
          <span className="nav-universe-dot" aria-hidden="true" />
          <span>{t.nav.universe}</span>
        </button>
      </nav>

      <div className="header-actions">
        <div className="lang-switcher" role="group" aria-label="Language selector">
          <button
            type="button"
            className={`lang-btn ${lang === 'en' ? 'is-active' : ''}`}
            onClick={() => setLang('en')}
            aria-pressed={lang === 'en'}
          >
            EN
          </button>
          <span className="lang-sep" aria-hidden="true">
            |
          </span>
          <button
            type="button"
            className={`lang-btn ${lang === 'es' ? 'is-active' : ''}`}
            onClick={() => setLang('es')}
            aria-pressed={lang === 'es'}
          >
            ES
          </button>
        </div>

        <a href="#contact" className="header-cta desktop-only-cta">
          {t.nav.startProject}
        </a>

        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
        >
          <span className={`hamburger-line ${mobileMenuOpen ? 'open-top' : ''}`} />
          <span className={`hamburger-line ${mobileMenuOpen ? 'open-bottom' : ''}`} />
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'is-open' : ''}`} aria-hidden={!mobileMenuOpen}>
        <nav className="mobile-drawer-nav" aria-label="Mobile navigation">
          {navItems.map((item, idx) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`mobile-nav-link ${activeSection === item.id ? 'is-active' : ''}`}
              onClick={handleNavClick}
            >
              <span className="mobile-nav-num">0{idx + 1}</span>
              <span>{item.label}</span>
            </a>
          ))}
          <button
            type="button"
            className="mobile-nav-link mobile-universe-link"
            onClick={() => {
              handleNavClick();
              onEnterUniverse();
            }}
          >
            <span className="mobile-nav-num">3D</span>
            <span>{t.nav.universe}</span>
          </button>
          <a href="#contact" className="mag-btn mag-btn--primary mobile-drawer-cta" onClick={handleNavClick}>
            <span className="mag-btn__content">
              <span className="mag-btn__dot" />
              <span>{t.nav.startProject}</span>
            </span>
          </a>
        </nav>
      </div>
    </header>
  );
}
