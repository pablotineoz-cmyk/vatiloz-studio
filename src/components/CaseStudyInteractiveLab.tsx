import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

interface CaseStudyInteractiveLabProps {
  projectId: string;
}

/* 1. OBSIDIAN RESIDENCE — Interactive Architectural Material & Lighting Explorer */
function ObsidianResidenceLab() {
  const { lang } = useLanguage();
  const [scene, setScene] = useState<'exterior' | 'atrium' | 'pool'>('exterior');
  const [materialIdx, setMaterialIdx] = useState(0);

  const materials = [
    {
      name: { en: 'Honed Basalt', es: 'Basalto Mate' },
      spec: 'Roughness 0.72 · Volcanic Matte',
      swatch: '#1c212b',
      accent: '#4da6ff',
    },
    {
      name: { en: 'Smoked Obsidian Glass', es: 'Cristal Obsidiana' },
      spec: 'IOR 1.54 · Specular Tint',
      swatch: '#0d192e',
      accent: '#7cb8ff',
    },
    {
      name: { en: 'Brushed Titanium', es: 'Titanio Cepillado' },
      spec: 'Metalness 0.92 · Anisotropic',
      swatch: '#46546b',
      accent: '#d9e4f5',
    },
    {
      name: { en: 'Recessed Electric Rim', es: 'Luz Perimetral Azul' },
      spec: '2800K / #1E6BFF Accent',
      swatch: '#1e6bff',
      accent: '#8fc4ff',
    },
  ];

  const activeMat = materials[materialIdx];

  return (
    <div className="lab-module">
      <div className="lab-module__head">
        <div>
          <div className="section-index">
            {lang === 'es' ? 'EXPLORADOR ARQUITECTÓNICO INTERACTIVO' : 'INTERACTIVE ARCHITECTURAL EXPLORER'}
          </div>
          <p className="lab-module__sub">
            {lang === 'es'
              ? 'Cambia la escena espacial y los materiales PBR para inspeccionar la dirección de arte.'
              : 'Switch spatial scenes and PBR materials to inspect the architectural art direction.'}
          </p>
        </div>
        <div className="lab-pill-group">
          {(['exterior', 'atrium', 'pool'] as const).map((s) => (
            <button
              key={s}
              type="button"
              className={`filter-pill ${scene === s ? 'is-active' : ''}`}
              onClick={() => setScene(s)}
            >
              {s === 'exterior'
                ? lang === 'es' ? 'EXTERIOR' : 'EXTERIOR'
                : s === 'atrium'
                ? lang === 'es' ? 'ATRIO INTERIOR' : 'INTERIOR ATRIUM'
                : lang === 'es' ? 'ESPEJO DE AGUA' : 'REFLECTING POOL'}
            </button>
          ))}
        </div>
      </div>

      <div className="obsidian-stage" style={{ borderColor: activeMat.accent }}>
        <div
          className="obsidian-stage__render"
          style={{
            background:
              scene === 'exterior'
                ? `radial-gradient(circle at 60% 35%, ${activeMat.accent}26, ${activeMat.swatch} 48%, #030407 88%)`
                : scene === 'atrium'
                ? `linear-gradient(160deg, ${activeMat.swatch} 0%, #050811 55%, ${activeMat.accent}22 100%)`
                : `radial-gradient(ellipse at 50% 75%, ${activeMat.accent}35, #040710 68%)`,
          }}
        >
          <div className="obsidian-arch-frame">
            <div className="obsidian-cantilever" style={{ background: activeMat.swatch, borderColor: activeMat.accent }} />
            <div className="obsidian-core" style={{ boxShadow: `0 0 40px ${activeMat.accent}44` }} />
          </div>
          <div className="obsidian-hud-readout">
            <span>SCENE // {scene.toUpperCase()}</span>
            <span>MATERIAL // {activeMat.name[lang].toUpperCase()}</span>
            <span>{activeMat.spec}</span>
          </div>
        </div>

        <div className="obsidian-swatches">
          {materials.map((m, idx) => (
            <button
              key={m.spec}
              type="button"
              className={`swatch-btn ${materialIdx === idx ? 'is-active' : ''}`}
              onClick={() => setMaterialIdx(idx)}
            >
              <span className="swatch-dot" style={{ background: m.swatch }} />
              <span className="swatch-info">
                <strong>{m.name[lang]}</strong>
                <small>{m.spec}</small>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 2. NEXORA AI — Live Interactive AI Workspace & Dashboard Prototype */
function NexoraAILab() {
  const { lang } = useLanguage();
  const [tab, setTab] = useState<'pipeline' | 'telemetry' | 'prompt'>('pipeline');
  const [activeNode, setActiveNode] = useState(1);

  const nodes = [
    { id: 0, label: 'INGEST_CONTEXT', status: 'READY' },
    { id: 1, label: 'SYNTHESIS_ENGINE', status: 'ACTIVE' },
    { id: 2, label: 'OUTPUT_VALIDATION', status: 'STANDBY' },
  ];

  return (
    <div className="lab-module">
      <div className="lab-module__head">
        <div>
          <div className="section-index">
            {lang === 'es' ? 'PROTOTIPO INTERACTIVO DE DASHBOARD' : 'INTERACTIVE DASHBOARD PROTOTYPE'}
          </div>
          <p className="lab-module__sub">
            {lang === 'es'
              ? 'Explora las vistas de la interfaz conceptual de Nexora AI y selecciona nodos del flujo.'
              : 'Explore Nexora AI conceptual workspace views and interact with pipeline nodes.'}
          </p>
        </div>
        <div className="lab-pill-group">
          <button
            type="button"
            className={`filter-pill ${tab === 'pipeline' ? 'is-active' : ''}`}
            onClick={() => setTab('pipeline')}
          >
            NEURAL PIPELINE
          </button>
          <button
            type="button"
            className={`filter-pill ${tab === 'telemetry' ? 'is-active' : ''}`}
            onClick={() => setTab('telemetry')}
          >
            SYSTEM UI
          </button>
          <button
            type="button"
            className={`filter-pill ${tab === 'prompt' ? 'is-active' : ''}`}
            onClick={() => setTab('prompt')}
          >
            PROMPT ENGINE
          </button>
        </div>
      </div>

      <div className="nexora-proto">
        <div className="nexora-proto__bar">
          <span className="nexora-dot" />
          <span>NEXORA_OS // CONCEPT_WORKSPACE_V1</span>
          <span className="nexora-proto__mode">{tab.toUpperCase()}</span>
        </div>

        <div className="nexora-proto__body">
          {tab === 'pipeline' && (
            <div className="nexora-nodes-row">
              {nodes.map((node) => (
                <button
                  key={node.id}
                  type="button"
                  className={`nexora-node ${activeNode === node.id ? 'is-active' : ''}`}
                  onClick={() => setActiveNode(node.id)}
                >
                  <span className="nexora-node__code">NODE_0{node.id + 1}</span>
                  <strong>{node.label}</strong>
                  <small>{activeNode === node.id ? 'SELECTED' : node.status}</small>
                </button>
              ))}
            </div>
          )}

          {tab === 'telemetry' && (
            <div className="nexora-telemetry-grid">
              <div className="nexora-panel">
                <small>INTERFACE LATENCY</small>
                <strong>60 FPS UI</strong>
              </div>
              <div className="nexora-panel">
                <small>DESIGN SYSTEM</small>
                <strong>DARK GLASS / CHROME</strong>
              </div>
              <div className="nexora-panel">
                <small>RESPONSIVE BREAKPOINTS</small>
                <strong>DESKTOP · TABLET · MOBILE</strong>
              </div>
            </div>
          )}

          {tab === 'prompt' && (
            <div className="nexora-prompt-box">
              <code>
                {lang === 'es'
                  ? '> sistema.generar({ estilo: "arquitectura_oscura", contraste: "alto", acento: "#1E6BFF" })'
                  : '> system.synthesize({ aesthetic: "dark_architecture", contrast: "high", accent: "#1E6BFF" })'}
              </code>
              <span className="nexora-prompt-status">
                {lang === 'es'
                  ? 'DEMOSTRACIÓN DE INTERFAZ CONCEPTUAL ACTIVA'
                  : 'CONCEPTUAL INTERFACE DEMONSTRATION ACTIVE'}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* 3. LUXURY PRODUCT CAMPAIGN — Interactive Campaign Variation & Aspect Studio */
function LuxuryCampaignLab() {
  const { lang } = useLanguage();
  const [env, setEnv] = useState<'studio' | 'desert' | 'rain'>('studio');
  const [ratio, setRatio] = useState<'16:9' | '9:16'>('16:9');

  const envMap = {
    studio: {
      label: { en: 'MACRO STUDIO CHROME', es: 'ESTUDIO MACRO CROMO' },
      bg: 'radial-gradient(circle at 50% 45%, rgba(217,228,245,0.22), rgba(14,22,42,0.5) 45%, #030407 80%)',
      tag: 'CGI LIGHTING PASS',
    },
    desert: {
      label: { en: 'OBSIDIAN DESERT (AI)', es: 'DESIERTO OBSIDIANA (IA)' },
      bg: 'radial-gradient(circle at 65% 35%, rgba(77,166,255,0.28), #0d111a 55%, #030407 90%)',
      tag: 'AI ENVIRONMENT VARIATION',
    },
    rain: {
      label: { en: 'ELECTRIC RAIN (AI)', es: 'LLUVIA ELÉCTRICA (IA)' },
      bg: 'linear-gradient(170deg, #06132b 0%, #030407 60%, rgba(30,107,255,0.25) 100%)',
      tag: 'ATMOSPHERIC COMPOSITE',
    },
  };

  return (
    <div className="lab-module">
      <div className="lab-module__head">
        <div>
          <div className="section-index">
            {lang === 'es' ? 'VARIACIONES DE CAMPAÑA Y FORMATO' : 'CAMPAIGN VARIATION & FORMAT STUDIO'}
          </div>
          <p className="lab-module__sub">
            {lang === 'es'
              ? 'Alterna entre entornos generados con IA y encuadres 16:9 / 9:16.'
              : 'Switch between AI-generated environments and 16:9 / 9:16 ad framing.'}
          </p>
        </div>
        <div className="lab-pill-group">
          <button
            type="button"
            className={`filter-pill ${ratio === '16:9' ? 'is-active' : ''}`}
            onClick={() => setRatio('16:9')}
          >
            16:9 HERO
          </button>
          <button
            type="button"
            className={`filter-pill ${ratio === '9:16' ? 'is-active' : ''}`}
            onClick={() => setRatio('9:16')}
          >
            9:16 SOCIAL
          </button>
        </div>
      </div>

      <div className="campaign-controls">
        {(['studio', 'desert', 'rain'] as const).map((k) => (
          <button
            key={k}
            type="button"
            className={`filter-pill ${env === k ? 'is-active' : ''}`}
            onClick={() => setEnv(k)}
          >
            {envMap[k].label[lang]}
          </button>
        ))}
      </div>

      <div className="campaign-stage-wrap">
        <div
          className={`campaign-preview-frame ${ratio === '9:16' ? 'is-vertical' : ''}`}
          style={{ background: envMap[env].bg }}
        >
          <div className="campaign-product-silhouette" />
          <div className="campaign-frame-meta">
            <span>{envMap[env].tag}</span>
            <span>{ratio}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 4. NEON PULSE — Interactive Kinetic Waveform & Festival Poster Synthesizer */
function NeonPulseLab() {
  const { lang } = useLanguage();
  const [bpm, setBpm] = useState<118 | 132 | 145>(132);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let phase = 0;

    const draw = () => {
      const w = (canvas.width = canvas.clientWidth * Math.min(window.devicePixelRatio || 1, 1.5));
      const h = (canvas.height = canvas.clientHeight * Math.min(window.devicePixelRatio || 1, 1.5));

      ctx.fillStyle = '#03050a';
      ctx.fillRect(0, 0, w, h);

      const speed = bpm / 3200;
      for (let layer = 0; layer < 4; layer++) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 6) {
          const nx = x / w;
          const amp = (h * 0.18) * (1 - Math.abs(nx - 0.5) * 1.4);
          const y = h * 0.5 + Math.sin(nx * (8 + layer * 3) + phase + layer) * amp;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = layer % 2 === 0 ? '#4da6ff' : 'rgba(217,228,245,0.6)';
        ctx.lineWidth = layer === 0 ? 2.5 : 1.2;
        ctx.stroke();
      }

      phase += speed;
      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animId);
  }, [bpm]);

  return (
    <div className="lab-module">
      <div className="lab-module__head">
        <div>
          <div className="section-index">
            {lang === 'es' ? 'SINTETIZADOR CINÉTICO DEL FESTIVAL' : 'KINETIC FESTIVAL VISUALIZER'}
          </div>
          <p className="lab-module__sub">
            {lang === 'es'
              ? 'Ajusta el tempo BPM para observar la respuesta visual del sistema Neon Pulse.'
              : 'Adjust the BPM tempo to preview Neon Pulse kinetic wave pacing.'}
          </p>
        </div>
        <div className="lab-pill-group">
          {([118, 132, 145] as const).map((val) => (
            <button
              key={val}
              type="button"
              className={`filter-pill ${bpm === val ? 'is-active' : ''}`}
              onClick={() => setBpm(val)}
            >
              {val} BPM
            </button>
          ))}
        </div>
      </div>

      <div className="neon-synth-frame">
        <canvas ref={canvasRef} className="neon-synth-canvas" />
        <div className="neon-synth-overlay">
          <span>NEON PULSE // AUDIO-VISUAL SYSTEM</span>
          <span>TEMPO: {bpm} BPM</span>
        </div>
      </div>
    </div>
  );
}

/* 5. UGC PERFORMANCE LAB — Interactive 9:16 Hook Matrix & Timeline Breakdown */
function UgcLab() {
  const { lang } = useLanguage();
  const [hookIdx, setHookIdx] = useState(0);

  const hooks = [
    {
      num: '01',
      title: { en: 'VISUAL SHOCK HOOK', es: 'HOOK DE IMPACTO VISUAL' },
      line: {
        en: '"Stop scrolling if your product lighting still looks flat."',
        es: '"Detente si tus videos de producto siguen viéndose planos."',
      },
      beats: ['0.0s Visual Hook', '1.8s Product Macro', '4.2s Value Demo', '6.8s Direct CTA'],
    },
    {
      num: '02',
      title: { en: 'PROBLEM → DEMO HOOK', es: 'HOOK PROBLEMA → DEMO' },
      line: {
        en: '"Here is how we turn raw clips into thumb-stopping ads."',
        es: '"Así transformamos clips en bruto en anuncios que retienen."',
      },
      beats: ['0.0s Pain Point', '1.5s Split Demo', '4.0s Social Proof Frame', '6.5s Offer CTA'],
    },
    {
      num: '03',
      title: { en: 'AI B-ROLL TRANSITION', es: 'TRANSICIÓN B-ROLL CON IA' },
      line: {
        en: '"Watch the environment transform around the hero product."',
        es: '"Mira cómo el entorno cambia alrededor del producto principal."',
      },
      beats: ['0.0s Whip Pan', '1.6s AI Scene Morph', '3.9s Kinetic Callouts', '6.4s Action CTA'],
    },
  ];

  const active = hooks[hookIdx];

  return (
    <div className="lab-module">
      <div className="lab-module__head">
        <div>
          <div className="section-index">
            {lang === 'es' ? 'MATRIZ INTERACTIVA DE HOOKS 9:16' : 'INTERACTIVE 9:16 HOOK MATRIX'}
          </div>
          <p className="lab-module__sub">
            {lang === 'es'
              ? 'Selecciona una variación de apertura para inspeccionar la estructura de retención.'
              : 'Select an opening hook variation to inspect the vertical pacing structure.'}
          </p>
        </div>
      </div>

      <div className="ugc-lab-grid">
        <div className="ugc-phone-mock">
          <div className="ugc-phone-screen">
            <span className="ugc-phone-tag">HOOK // {active.num}</span>
            <p className="ugc-phone-quote">{active.line[lang]}</p>
            <div className="ugc-phone-beats">
              {active.beats.map((b) => (
                <span key={b} className="ugc-beat-chip">
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="ugc-hook-selector">
          {hooks.map((h, i) => (
            <button
              key={h.num}
              type="button"
              className={`ugc-hook-btn ${hookIdx === i ? 'is-active' : ''}`}
              onClick={() => setHookIdx(i)}
            >
              <span>{h.num}</span>
              <strong>{h.title[lang]}</strong>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CaseStudyInteractiveLab({ projectId }: CaseStudyInteractiveLabProps) {
  switch (projectId) {
    case 'obsidian-residence':
      return <ObsidianResidenceLab />;
    case 'nexora-ai':
      return <NexoraAILab />;
    case 'luxury-product-campaign':
      return <LuxuryCampaignLab />;
    case 'neon-pulse':
      return <NeonPulseLab />;
    case 'ugc-performance-lab':
      return <UgcLab />;
    default:
      return null;
  }
}
