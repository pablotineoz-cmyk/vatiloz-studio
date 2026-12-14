import { useLanguage } from '../i18n/LanguageContext';
import '../styles/professionalProfile.css';

interface ProfessionalProfileSectionProps {
  onHireMe: () => void;
  onStartProject: () => void;
}

const CV_ES_URL = '/cv/vatiloz-cv-es.pdf';
const CV_EN_URL = '/cv/vatiloz-cv-en.pdf';

export function ProfessionalProfileSection({
  onHireMe,
  onStartProject,
}: ProfessionalProfileSectionProps) {
  const { lang } = useLanguage();

  const copy = {
    en: {
      index: '02B / PROFESSIONAL PROFILE',
      eyebrowName: 'PABLO JOSÉ TINEO ZAGARAY',
      title: 'CREATIVE TECHNOLOGIST',
      subtitle: 'Audiovisual Editor · AI Content Creator · Digital Experience Designer',
      desc: 'Professional with a background in Architecture and experience across audiovisual production, digital design and operations management. CEO & Head Editor of VatiloZ, integrating AI into creative workflows with previous leadership experience in training, evaluation and operations at Ven911.',
      portraitAlt: 'Pablo José Tineo Zagaray — VatiloZ Creative Technologist',
      portraitBadge: 'CEO & HEAD EDITOR · VATILOZ',
      pathATag: 'PATH A // FOR EMPLOYERS & AGENCIES',
      pathATitle: 'HIRE ME',
      pathADesc:
        'Looking for a Creative Technologist to join your team, agency or content department? Explore my profile, verified projects and downloadable CV in under a minute.',
      pathACta: 'HIRE ME',
      pathASec: 'VIEW CV (PDF)',
      pathBTag: 'PATH B // FOR BRANDS & FOUNDERS',
      pathBTitle: 'WORK WITH VATILOZ',
      pathBDesc:
        'Need commercial editing, UGC social ads, AI-assisted content or an interactive landing page? Request a tailored project proposal.',
      pathBCta: 'START A PROJECT',
      pathBSec: 'EXPLORE SERVICES',
      pillars: [
        {
          code: 'PILLAR A',
          title: 'AUDIOVISUAL & CREATIVE PRODUCTION',
          items: [
            'Video editing & visual storytelling',
            'YouTube, Instagram & TikTok formats',
            'UGC & commercial ad creatives',
            'Motion graphics & brand design',
          ],
        },
        {
          code: 'PILLAR B',
          title: 'AI CONTENT & CREATIVE AUTOMATION',
          items: [
            'AI-assisted video & image production',
            'Virtual avatars & presenter formats',
            'Repeatable creative production systems',
            'Generative tools integrated in workflows',
          ],
        },
        {
          code: 'PILLAR C',
          title: 'DIGITAL EXPERIENCES & TECHNOLOGY',
          items: [
            'Landing pages & responsive websites',
            'Interactive web experiences (WebGL)',
            'Architectural 3D & spatial visualization',
            'Collaborative digital product design',
          ],
        },
      ],
      toolkit: [
        {
          label: 'AUDIOVISUAL & CREATIVE PRODUCTION',
          chips: [
            'After Effects',
            'Filmora',
            'CapCut',
            'DaVinci Resolve',
            'Photoshop',
            'Illustrator',
            'CorelDRAW',
            'Canva',
          ],
        },
        {
          label: 'AI CONTENT & CREATIVE AUTOMATION',
          chips: [
            'Flow',
            'AI Video & Image Tools',
            'Avatar Workflows',
            'Commercial Ad Systems',
          ],
        },
        {
          label: 'DIGITAL EXPERIENCES & 3D',
          chips: [
            'React',
            'TypeScript',
            'Vite',
            'Three.js',
            'GSAP',
            'AutoCAD',
            'Revit',
            'SketchUp Pro',
            'Maya 3D',
          ],
        },
      ],
      cvTitle: 'DOWNLOAD MY CV',
      cvReady:
        'Updated professional resumes adapted to the Creative Technologist profile (Spanish & English PDF).',
      cvDownloadEs: 'CV ESPAÑOL (PDF)',
      cvDownloadEn: 'CV ENGLISH (PDF)',
    },
    es: {
      index: '02B / PERFIL PROFESIONAL',
      eyebrowName: 'PABLO JOSÉ TINEO ZAGARAY',
      title: 'CREATIVE TECHNOLOGIST',
      subtitle: 'Editor Audiovisual · Creador IA · Diseñador de Experiencias Digitales',
      desc: 'Profesional con formación en Arquitectura y trayectoria en producción audiovisual, diseño digital y gestión de operaciones. CEO y jefe de edición de VatiloZ, integrando inteligencia artificial en procesos creativos, con experiencia previa en liderazgo, formación y seguimiento operativo en Ven911.',
      portraitAlt: 'Pablo José Tineo Zagaray — VatiloZ Creative Technologist',
      portraitBadge: 'CEO Y JEFE DE EDICIÓN · VATILOZ',
      pathATag: 'RECORRIDO A // EMPRESAS Y AGENCIAS',
      pathATitle: 'HIRE ME',
      pathADesc:
        '¿Buscas un Creative Technologist para tu equipo, agencia o departamento de contenido? Revisa mi perfil, proyectos reales y descarga mi CV en menos de un minuto.',
      pathACta: 'CONTRATARME',
      pathASec: 'VER CV (PDF)',
      pathBTag: 'RECORRIDO B // MARCAS Y EMPRENDEDORES',
      pathBTitle: 'WORK WITH VATILOZ',
      pathBDesc:
        '¿Necesitas edición comercial, anuncios UGC, contenido con IA o una landing page interactiva? Cuéntame tu proyecto y solicita una propuesta.',
      pathBCta: 'EMPEZAR PROYECTO',
      pathBSec: 'VER SERVICIOS',
      pillars: [
        {
          code: 'PILAR A',
          title: 'PRODUCCIÓN AUDIOVISUAL Y CREATIVA',
          items: [
            'Edición de vídeo y narrativa visual',
            'Formatos para YouTube, Instagram y TikTok',
            'Vídeos UGC y anuncios comerciales',
            'Motion graphics y diseño gráfico',
          ],
        },
        {
          code: 'PILAR B',
          title: 'CONTENIDO IA Y AUTOMATIZACIÓN CREATIVA',
          items: [
            'Producción de vídeo e imagen con IA',
            'Avatares y presentadores virtuales',
            'Sistemas repetibles de producción',
            'Integración de herramientas generativas',
          ],
        },
        {
          code: 'PILAR C',
          title: 'EXPERIENCIAS DIGITALES Y TECNOLOGÍA',
          items: [
            'Landing pages y sitios web responsive',
            'Experiencias web interactivas (WebGL)',
            'Visualización 3D y arquitectura',
            'Diseño colaborativo de productos digitales',
          ],
        },
      ],
      toolkit: [
        {
          label: 'PRODUCCIÓN AUDIOVISUAL Y CREATIVA',
          chips: [
            'After Effects',
            'Filmora',
            'CapCut',
            'DaVinci Resolve',
            'Photoshop',
            'Illustrator',
            'CorelDRAW',
            'Canva',
          ],
        },
        {
          label: 'CONTENIDO IA Y AUTOMATIZACIÓN',
          chips: [
            'Flow',
            'Herramientas IA de Vídeo e Imagen',
            'Flujos de Avatares',
            'Sistemas Publicitarios',
          ],
        },
        {
          label: 'EXPERIENCIAS DIGITALES Y 3D',
          chips: [
            'React',
            'TypeScript',
            'Vite',
            'Three.js',
            'GSAP',
            'AutoCAD',
            'Revit',
            'SketchUp Pro',
            'Maya 3D',
          ],
        },
      ],
      cvTitle: 'DOWNLOAD MY CV',
      cvReady:
        'Currículum profesional actualizado y adaptado al perfil Creative Technologist (PDF en español e inglés).',
      cvDownloadEs: 'CV ESPAÑOL (PDF)',
      cvDownloadEn: 'CV ENGLISH (PDF)',
    },
  }[lang];

  const primaryCvHref = lang === 'es' ? CV_ES_URL : CV_EN_URL;

  return (
    <section
      id="profile"
      className="prof-section"
      aria-label={`${copy.eyebrowName} — ${copy.title}`}
    >
      <div className="prof-inner">
        <div className="prof-head prof-head--portrait">
          <div className="prof-head-copy">
            <div className="section-index">{copy.index}</div>
            <div className="prof-name">{copy.eyebrowName}</div>
            <h2 className="prof-title">{copy.title}</h2>
            <p className="prof-subtitle">{copy.subtitle}</p>
            <p className="prof-desc">{copy.desc}</p>
          </div>

          <figure className="prof-portrait-card">
            <div className="prof-portrait-frame">
              <img
                src="/profile/pablo-vatiloz-portrait.webp"
                alt={copy.portraitAlt}
                className="prof-portrait-img"
                loading="lazy"
                decoding="async"
              />
              <div className="prof-portrait-vignette" aria-hidden="true" />
            </div>
            <figcaption className="prof-portrait-caption">
              <span className="prof-portrait-dot" aria-hidden="true" />
              <span>{copy.portraitBadge}</span>
            </figcaption>
          </figure>
        </div>

        {/* Two Clearly Differentiated Paths */}
        <div className="prof-paths">
          <article className="prof-path-card prof-path-card--accent">
            <span className="prof-path-tag">{copy.pathATag}</span>
            <h3 className="prof-path-title">{copy.pathATitle}</h3>
            <p className="prof-path-text">{copy.pathADesc}</p>
            <div className="prof-path-actions">
              <button
                type="button"
                className="prof-btn prof-btn--primary"
                onClick={onHireMe}
              >
                {copy.pathACta} →
              </button>
              <a
                href={primaryCvHref}
                target="_blank"
                rel="noopener noreferrer"
                className="prof-btn prof-btn--secondary"
              >
                {copy.pathASec}
              </a>
            </div>
          </article>

          <article className="prof-path-card">
            <span className="prof-path-tag">{copy.pathBTag}</span>
            <h3 className="prof-path-title">{copy.pathBTitle}</h3>
            <p className="prof-path-text">{copy.pathBDesc}</p>
            <div className="prof-path-actions">
              <button
                type="button"
                className="prof-btn prof-btn--primary"
                onClick={onStartProject}
              >
                {copy.pathBCta} →
              </button>
              <a href="#services" className="prof-btn prof-btn--secondary">
                {copy.pathBSec}
              </a>
            </div>
          </article>
        </div>

        {/* Three Pillars */}
        <div className="prof-pillars">
          {copy.pillars.map((p) => (
            <article key={p.code} className="prof-pillar">
              <div className="prof-pillar__code">{p.code}</div>
              <h3 className="prof-pillar__title">{p.title}</h3>
              <ul className="prof-pillar__list">
                {p.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Verified Skills & Toolkit (no fake percentages) */}
        <div className="prof-toolkit" aria-label="Skills and Toolkit">
          {copy.toolkit.map((group) => (
            <div key={group.label}>
              <div className="prof-toolkit__label">{group.label}</div>
              <div className="prof-chips">
                {group.chips.map((chip) => (
                  <span key={chip} className="prof-chip">
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Download CV Module (Spanish & English PDFs) */}
        <div className="prof-cv-bar">
          <div className="prof-cv-info">
            <strong>{copy.cvTitle}</strong>
            <span>{copy.cvReady}</span>
          </div>
          <div className="prof-cv-actions">
            <a
              href={CV_ES_URL}
              download="Pablo-Tineo-VatiloZ-CV-ES.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="prof-btn prof-btn--primary"
            >
              {copy.cvDownloadEs} ↓
            </a>
            <a
              href={CV_EN_URL}
              download="Pablo-Tineo-VatiloZ-CV-EN.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="prof-btn prof-btn--secondary"
            >
              {copy.cvDownloadEn} ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
