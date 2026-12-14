import { useLanguage } from '../i18n/LanguageContext';
import '../styles/professionalProfile.css';

interface ProfessionalProfileSectionProps {
  onHireMe: () => void;
  onStartProject: () => void;
}

/**
 * Set to '/cv/vatiloz-cv.pdf' once the confirmed, up-to-date CV PDF is placed in public/cv/vatiloz-cv.pdf.
 */
const CV_PDF_URL = '';

export function ProfessionalProfileSection({
  onHireMe,
  onStartProject,
}: ProfessionalProfileSectionProps) {
  const { lang } = useLanguage();

  const copy = {
    en: {
      index: '02B / PROFESSIONAL PROFILE',
      title: 'CREATIVE TECHNOLOGIST',
      subtitle: 'Audiovisual Editor · AI Content Creator · Digital Experience Designer',
      desc: 'I combine audiovisual creativity, artificial intelligence and digital technology to turn ideas into visual content, interactive experiences and structured products.',
      monogramCode: 'HYBRID PROFILE // VATILOZ',
      monogramMark: 'VIDEO · AI · DIGITAL',
      monogramNote:
        'Built for both recruiters seeking hybrid creative-tech talent and brands looking for a dedicated production partner.',
      pathATag: 'PATH A // FOR EMPLOYERS & AGENCIES',
      pathATitle: 'HIRE ME',
      pathADesc:
        'Looking for a Creative Technologist to join your team, agency or content department? Explore my profile, verified projects and tools in under a minute.',
      pathACta: 'HIRE ME',
      pathASec: 'EXPLORE WORK',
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
            'Motion graphics & social carousels',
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
            'Interface structure & app prototypes',
            'Collaborative digital product design',
          ],
        },
      ],
      toolkit: [
        {
          label: 'AUDIOVISUAL',
          chips: ['CapCut', 'DaVinci Resolve', 'Commercial Editing', 'Motion Graphics'],
        },
        {
          label: 'AI CREATION',
          chips: ['Flow', 'Generative Video & Image', 'Avatar Workflows', 'AI Prompt Systems'],
        },
        {
          label: 'DIGITAL DESIGN & DEV',
          chips: ['React', 'TypeScript', 'Vite', 'Three.js', 'GSAP', 'Cloudflare Pages & R2'],
        },
      ],
      cvTitle: 'DOWNLOAD MY CV',
      cvReady: 'Updated CV PDF ready to view or download.',
      cvPending:
        'CV PDF slot ready — pending upload of the confirmed, up-to-date resume (no placeholder personal data published).',
      cvDownload: 'DOWNLOAD CV (PDF)',
      cvPendingBtn: 'CV PDF PENDING UPLOAD',
    },
    es: {
      index: '02B / PERFIL PROFESIONAL',
      title: 'CREATIVE TECHNOLOGIST',
      subtitle: 'Editor Audiovisual · Creador IA · Diseñador de Experiencias Digitales',
      desc: 'Combino creatividad audiovisual, inteligencia artificial y tecnología digital para transformar ideas en contenido, experiencias y productos visuales.',
      monogramCode: 'PERFIL HÍBRIDO // VATILOZ',
      monogramMark: 'VÍDEO · IA · DIGITAL',
      monogramNote:
        'Pensado tanto para reclutadores que buscan talento híbrido creativo-tecnológico como para marcas que necesitan un socio de producción.',
      pathATag: 'RECORRIDO A // EMPRESAS Y AGENCIAS',
      pathATitle: 'HIRE ME',
      pathADesc:
        '¿Buscas un Creative Technologist para tu equipo, agencia o departamento de contenido? Revisa mi perfil, proyectos reales y herramientas en menos de un minuto.',
      pathACta: 'CONTRATARME',
      pathASec: 'VER PROYECTOS',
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
            'Motion graphics y carruseles',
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
            'Estructura de interfaces y prototipos',
            'Diseño colaborativo de productos digitales',
          ],
        },
      ],
      toolkit: [
        {
          label: 'AUDIOVISUAL',
          chips: ['CapCut', 'DaVinci Resolve', 'Edición Comercial', 'Motion Graphics'],
        },
        {
          label: 'CREACIÓN CON IA',
          chips: ['Flow', 'Vídeo e Imagen Generativa', 'Flujos de Avatares', 'Sistemas con IA'],
        },
        {
          label: 'DISEÑO Y DESARROLLO DIGITAL',
          chips: ['React', 'TypeScript', 'Vite', 'Three.js', 'GSAP', 'Cloudflare Pages & R2'],
        },
      ],
      cvTitle: 'DOWNLOAD MY CV',
      cvReady: 'Currículum en PDF actualizado listo para ver o descargar.',
      cvPending:
        'Espacio para CV PDF listo — pendiente de subir la versión actualizada y confirmada (sin datos personales inventados).',
      cvDownload: 'DESCARGAR CV (PDF)',
      cvPendingBtn: 'CV PDF PENDIENTE',
    },
  }[lang];

  return (
    <section
      id="profile"
      className="prof-section"
      aria-label={copy.title}
    >
      <div className="prof-inner">
        <div className="prof-head">
          <div>
            <div className="section-index">{copy.index}</div>
            <h2 className="prof-title">{copy.title}</h2>
            <p className="prof-subtitle">{copy.subtitle}</p>
            <p className="prof-desc">{copy.desc}</p>
          </div>
          <div className="prof-monogram" aria-hidden="true">
            <span className="prof-monogram__code">{copy.monogramCode}</span>
            <div className="prof-monogram__mark">{copy.monogramMark}</div>
            <p className="prof-monogram__note">{copy.monogramNote}</p>
          </div>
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
              <a href="#work" className="prof-btn prof-btn--secondary">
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

        {/* Download CV Module */}
        <div className="prof-cv-bar">
          <div className="prof-cv-info">
            <strong>{copy.cvTitle}</strong>
            <span>{CV_PDF_URL ? copy.cvReady : copy.cvPending}</span>
          </div>
          {CV_PDF_URL ? (
            <a
              href={CV_PDF_URL}
              download="VatiloZ-Creative-Technologist-CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="prof-btn prof-btn--primary"
            >
              {copy.cvDownload} ↓
            </a>
          ) : (
            <span className="prof-btn prof-btn--disabled" aria-disabled="true">
              {copy.cvPendingBtn}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
