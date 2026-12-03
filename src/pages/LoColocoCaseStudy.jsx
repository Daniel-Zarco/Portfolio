import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { usePage } from '../hooks/usePage';
import useMediaQuery from '../hooks/useMediaQuery';
import { projects } from '../data';

const project = projects.find((p) => p.slug === 'locoloco');

const makePlaceholder = (width, height) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
      <path d="M80 0H0V80" fill="none" stroke="#E3ECF4" stroke-width="1" />
    </pattern>
  </defs>
  <rect width="${width}" height="${height}" fill="#F7FAFC" />
  <rect width="${width}" height="${height}" fill="url(#grid)" />
  <rect x="${width * 0.07}" y="${height * 0.11}" width="${width * 0.86}" height="${height * 0.78}" rx="24" fill="none" stroke="#D9E5EF" stroke-width="2" stroke-dasharray="10 12" />
</svg>
`)}`;

const PLACEHOLDER_DESKTOP = makePlaceholder(1600, 900);
const PLACEHOLDER_MOBILE = makePlaceholder(800, 1000);

const LOCOLOCO_SHOTS = '/project-previews/locoloco';
const shot = (name) => ({
  desktop: `${LOCOLOCO_SHOTS}/${name}`,
  mobile: `${LOCOLOCO_SHOTS}/${name}`,
});

function ProjectPicture({
  desktop,
  mobile,
  alt,
  label = 'Vista previa',
  title = 'Capturas en preparación',
  meta = 'Desktop y móvil',
  compact = false,
}) {
  const [failed, setFailed] = useState(false);
  const desktopSrc = desktop || mobile || PLACEHOLDER_DESKTOP;
  const mobileSrc = mobile || desktop || PLACEHOLDER_MOBILE;
  const showPlaceholder = !desktop && !mobile ? true : failed;

  return (
    <figure
      className={`mc-shot${showPlaceholder ? ' is-placeholder' : ''}${
        compact ? ' mc-shot--compact' : ''
      }`}
    >
      <picture>
        {!failed && (
          <source media="(max-width: 768px)" srcSet={mobileSrc} />
        )}
        <img
          src={failed ? PLACEHOLDER_DESKTOP : desktopSrc}
          alt={showPlaceholder ? '' : alt}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      </picture>
      {showPlaceholder && (
        <figcaption className="mc-shot-label">
          <span className="mc-shot-kicker">{label}</span>
          <strong>{title}</strong>
          <span className="mc-shot-meta">{meta}</span>
        </figcaption>
      )}
    </figure>
  );
}

function ProjectGallery({ shots, index, direction, onNavigate, alt }) {
  if (!shots.length) {
    return (
      <ProjectPicture
        alt={alt}
        label="Funcionalidad"
        title="Capturas en preparación"
        meta="Desktop y móvil"
        compact
      />
    );
  }

  if (shots.length === 1) {
    return (
      <ProjectPicture
        desktop={shots[0].desktop}
        mobile={shots[0].mobile}
        alt={alt}
        compact
      />
    );
  }

  const total = shots.length;
  const current = shots[index];
  const multiple = total > 1;

  return (
    <div className={`mc-gallery mc-gallery--locoloco${multiple ? ' is-multiple' : ''}`}>
      <div className="mc-gallery-frame">
        {multiple && (
          <button
            type="button"
            className="mc-gallery-nav mc-gallery-nav--prev"
            onClick={() => onNavigate(-1)}
            aria-label="Captura anterior"
          >
            ‹
          </button>
        )}
        {multiple ? (
          <button
            type="button"
            className="mc-gallery-hit"
            onClick={() => onNavigate(1)}
            aria-label="Ver siguiente captura"
            title="Siguiente captura"
          >
            <picture
              key={`${index}-${direction}`}
              className={`mc-gallery-picture${direction < 0 ? ' is-prev' : ''}`}
            >
              <source media="(max-width: 768px)" srcSet={current.mobile} />
              <img
                src={current.desktop}
                alt={`${alt} (${index + 1} de ${total})`}
                loading="eager"
              />
            </picture>
          </button>
        ) : (
          <picture className="mc-gallery-picture">
            <source media="(max-width: 768px)" srcSet={current.mobile} />
            <img src={current.desktop} alt={alt} loading="eager" />
          </picture>
        )}
        {multiple && (
          <button
            type="button"
            className="mc-gallery-nav mc-gallery-nav--next"
            onClick={() => onNavigate(1)}
            aria-label="Captura siguiente"
          >
            ›
          </button>
        )}
        {multiple && (
          <span className="mc-gallery-count" aria-live="polite">
            {index + 1} / {total}
          </span>
        )}
      </div>
    </div>
  );
}

const facts = [
  { key: 'Tipo', value: 'Full-Stack · Proyecto personal' },
  { key: 'Estado', value: 'Beta pública' },
  { key: 'Arquitectura', value: 'Angular · FastAPI · CP-SAT' },
];

const features = [
  {
    n: '01',
    title: 'Editor de planos 2D',
    text: 'Edición local de mobiliario sobre SVG: selección, arrastre con ajuste, rotación en pasos de 90°, bloqueo, medidas, undo/redo, zoom y pan.',
    shots: [shot('2D.png')],
  },
  {
    n: '02',
    title: 'Optimización de espacios',
    text: 'Generación de hasta tres distribuciones alternativas mediante CP-SAT, con restricciones geométricas, scoring determinista y diversidad configurable.',
    shots: [shot('ReDistr.png')],
  },
  {
    n: '03',
    title: 'Intercambio de mobiliario',
    text: 'Modo swap para intercambiar el mobiliario móvil entre dos habitaciones, comprobando capacidad, compatibilidad y validación geométrica.',
    shots: [shot('Change.png')],
  },
  {
    n: '04',
    title: 'Comparación de alternativas',
    text: 'Comparador 2D y 3D del plano original frente a las propuestas, con diferencias de movimiento, puntuaciones y diagnósticos.',
    shots: [shot('Visualizar.png'), shot('Visualizar2.png'), shot('Visualizar3.png')],
  },
  {
    n: '05',
    title: 'Visualización 3D',
    text: 'Visor Three.js con mobiliario procedural, materiales, paredes inteligentes, cámara isométrica o cenital y edición interactiva.',
    shots: [shot('3D.png')],
  },
  {
    n: '06',
    title: 'Versionado de planos',
    text: 'Versiones inmutables, historial, guardado con control de conflicto y aceptación de una alternativa como nueva versión del plano.',
    shots: [shot('Versiones.png')],
  },
];

const engineSteps = [
  {
    title: 'Geometría computacional',
    text: 'Huellas rectangulares, rotaciones de 90°, contención, solapes, clearances y zonas de paso calculadas con Shapely en milímetros.',
  },
  {
    title: 'Restricciones espaciales',
    text: 'Filtros duros de habitación, altura, tipo de estancia, obstáculos fijos, muebles bloqueados y acceso a puertas y ventanas.',
  },
  {
    title: 'Generación de candidatos',
    text: 'Anclas originales, pared, esquina, centro y rejilla; deduplicación, poda y grafo de conflictos entre pares de muebles.',
  },
  {
    title: 'Optimización matemática',
    text: 'Modelo CP-SAT con una variable por candidato, una pieza por mueble, conflictos por pares, capacidad en swap y cortes de diversidad.',
  },
  {
    title: 'Scoring determinista',
    text: 'Puntuación de 35% circulación, 30% espacio libre, 25% funcionalidad y 10% equilibrio visual, recalculada sobre el plano validado.',
  },
  {
    title: 'Validación geométrica',
    text: 'Revalidación independiente de dimensiones, colisiones y circulación; hash estructural y muebles bloqueados intactos antes de aceptar.',
  },
];

const devFront = [
  'Angular 21',
  'TypeScript',
  'SVG interactivo',
  'Three.js',
  'RxJS',
  'Vitest',
];

const devBackend = [
  'FastAPI',
  'Pydantic',
  'Python 3.11',
  'SQLAlchemy',
  'Alembic',
  'Docker Compose',
];

const devEngine = [
  'OR-Tools CP-SAT',
  'Shapely 2',
  'Grafo de conflictos',
  'Scoring 35/30/25/10',
  'Diversidad geométrica',
  'Validación independiente',
];

const devData = [
  'PostgreSQL 16',
  'JSONB',
  'Versiones inmutables',
  'Cola de jobs',
  'Migraciones Alembic',
  'PostgreSQL en Neon',
];

const stack = [
  'Angular',
  'TypeScript',
  'FastAPI',
  'Python',
  'Pydantic',
  'SQLAlchemy',
  'PostgreSQL',
  'JSONB',
  'OR-Tools',
  'Shapely',
  'Three.js',
  'Alembic',
  'Docker',
  'Vercel',
  'Render',
];

export default function LoColocoCaseStudy() {
  usePage();
  const isMobile = useMediaQuery('(max-width: 768px)');

  const [active, setActive] = useState(null);
  const [shotIndex, setShotIndex] = useState(0);
  const [shotDirection, setShotDirection] = useState(1);
  const panelRef = useRef(null);

  const openFeature = (feature) => {
    setShotIndex(0);
    setShotDirection(1);
    setActive(feature);
  };

  const navigateShot = (delta) => {
    if (!active || active.shots.length < 2) return;
    setShotDirection(delta);
    setShotIndex(
      (current) => (current + delta + active.shots.length) % active.shots.length,
    );
  };

  useEffect(() => {
    if (!active) return;

    const previousActive = document.activeElement;
    const scrollY = window.scrollY;
    const body = document.body;
    const previousBodyStyles = {
      overflow: body.style.overflow,
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
    };

    body.style.overflow = 'hidden';

    if (isMobile) {
      body.style.position = 'fixed';
      body.style.top = `-${scrollY}px`;
      body.style.left = '0';
      body.style.right = '0';
      body.style.width = '100%';
    }

    panelRef.current?.focus();

    const onKey = (event) => {
      if (event.key === 'Escape') {
        setActive(null);
        return;
      }
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        if (active.shots.length < 2) return;
        event.preventDefault();
        const delta = event.key === 'ArrowRight' ? 1 : -1;
        setShotDirection(delta);
        setShotIndex(
          (current) => (current + delta + active.shots.length) % active.shots.length,
        );
        return;
      }
      if (event.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKey);

    return () => {
      document.removeEventListener('keydown', onKey);

      Object.entries(previousBodyStyles).forEach(([property, value]) => {
        body.style[property] = value;
      });

      if (isMobile) {
        const root = document.documentElement;
        const previousScrollBehavior = root.style.scrollBehavior;

        root.style.scrollBehavior = 'auto';
        if (previousActive instanceof HTMLElement) previousActive.focus();
        window.scrollTo(0, scrollY);
        root.style.scrollBehavior = previousScrollBehavior;
      } else if (previousActive instanceof HTMLElement) {
        previousActive.focus();
      }
    };
  }, [active, isMobile]);

  if (!project) return null;

  const modal = active ? (
    <div
      className="mc-modal mc-modal--case-study"
      onClick={(event) => {
        if (event.target === event.currentTarget) setActive(null);
      }}
    >
      <div
        className="mc-modal-panel"
        role="dialog"
        aria-modal="true"
        aria-label={`${active.n} · ${active.title}`}
        ref={panelRef}
        tabIndex={-1}
      >
        <button
          type="button"
          className="mc-modal-close"
          onClick={() => setActive(null)}
          aria-label="Cerrar"
        >
          ×
        </button>
        <div className="mc-modal-body">
          <span className="mc-modal-kicker">{active.n}</span>
          <h3 className="mc-modal-title">{active.title}</h3>
          <ProjectGallery
            key={active.n}
            shots={active.shots}
            index={shotIndex}
            direction={shotDirection}
            onNavigate={navigateShot}
            alt={`Captura de ${active.title} en LoColoco`}
          />
          <p className="mc-modal-text">{active.text}</p>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <div className="page mc">
      {/* ============ HERO ============ */}
      <section className="section mc-hero">
        <div className="section-inner">
          <span className="section-badge" data-reveal>
            <span className="section-badge-dot" />
            Proyecto
          </span>
          <h1 className="mc-title" data-reveal>
            LoColoco
          </h1>
          <p className="mc-status" data-reveal>
            {project.status}
          </p>
          <p className="mc-lead" data-reveal>
            Aplicación web para redistribuir mobiliario sobre planos de vivienda
            existentes. Une edición 2D/3D, validación geométrica y optimización
            combinatoria para generar alternativas de distribución comparables y
            versionadas.
          </p>
          <div className="mc-hero-meta" data-reveal>
            <ul className="mc-tech">
              {project.tech.map((t) => (
                <li key={t} className="tech-tag">
                  {t}
                </li>
              ))}
            </ul>
            <div className="mc-cta">
              <a
                className="mc-cta-primary"
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor
              >
                Ver proyecto ↗
              </a>
              <a
                className="chip-link"
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor
              >
                GitHub <span className="chip-link-arrow">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============ VISTA PREVIA ============ */}
      <section className="section mc-preview">
        <div className="section-inner">
          <h2 className="mc-h2" data-reveal>
            Vista previa
          </h2>
          <div data-reveal>
            <ProjectPicture
              desktop={`${LOCOLOCO_SHOTS}/Principal.png`}
              mobile={`${LOCOLOCO_SHOTS}/Principal.png`}
              alt="Captura de la aplicación LoColoco"
              label="Vista previa"
              title="Captura pendiente"
              meta="Desktop y móvil"
            />
          </div>
        </div>
      </section>

      {/* ============ EL PROYECTO ============ */}
      <section className="section mc-about">
        <div className="section-inner">
          <h2 className="mc-h2" data-reveal>
            El proyecto
          </h2>
          <div className="mc-about-grid">
            <div className="mc-about-text" data-reveal>
              <p>
                LoColoco nace para resolver un problema habitual al cambiar de
                casa o reformar una estancia: decidir cómo redistribuir el
                mobiliario existente sin perder funcionalidad ni circulación. El
                punto de partida es un plano estructurado con habitaciones,
                muros, huecos y muebles.
              </p>
              <p>
                La aplicación permite editar la posición, orientación y
                dimensiones del mobiliario, seleccionar una o dos estancias,
                bloquear piezas y lanzar la generación de alternativas. Cada
                propuesta se valida de forma independiente y se acompaña de
                métricas de circulación, espacio libre, funcionalidad y
                equilibrio visual.
              </p>
              <p>
                El valor está en convertir una tarea de prueba y error en un
                proceso explicable y reproducible: varias distribuciones
                comparables, con movimientos detallados, puntuación y la
                posibilidad de aceptar una propuesta como nueva versión del
                plano.
              </p>
            </div>
            <div className="mc-facts" data-reveal data-reveal-delay="120">
              {facts.map((f) => (
                <div key={f.key} className="mc-fact">
                  <span>{f.key}</span>
                  <strong>{f.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ FUNCIONALIDADES ============ */}
      <section className="section mc-features">
        <div className="section-inner">
          <h2 className="mc-h2" data-reveal>
            Funcionalidades
          </h2>
          <div className="mc-features-grid">
            {features.map((f, i) => (
              <button
                key={f.n}
                type="button"
                className="mc-feature"
                onClick={() => openFeature(f)}
                aria-haspopup="dialog"
                data-reveal
                data-reveal-delay={`${(i % 3) * 70}`}
              >
                <span className="mc-feature-n">{f.n}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
                <span className="mc-feature-cta">Ver funcionalidad ↗</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ============ ARQUITECTURA ============ */}
      <section className="section mc-architecture">
        <div className="section-inner">
          <h2 className="mc-h2" data-reveal>
            Arquitectura
          </h2>
          <span className="mc-flow-label" data-reveal>
            Cliente y API
          </span>
          <div className="mc-flow mc-flow--main" data-reveal>
            <span className="mc-node">Angular SPA</span>
            <span className="mc-arrow">→</span>
            <span className="mc-node">FastAPI /api/v1</span>
            <span className="mc-arrow">→</span>
            <span className="mc-node">PostgreSQL JSONB</span>
          </div>
          <span className="mc-flow-label" data-reveal>
            Procesamiento asíncrono
          </span>
          <div className="mc-flow mc-flow--sub" data-reveal>
            <span className="mc-node mc-node--muted">Cola de jobs</span>
            <span className="mc-arrow">→</span>
            <span className="mc-node mc-node--muted">Worker Python</span>
            <span className="mc-arrow">→</span>
            <span className="mc-node mc-node--muted">OR-Tools + Shapely</span>
          </div>
          <div className="mc-architecture-notes" data-reveal>
            <span>REST JSON</span>
            <span>Jobs asíncronos</span>
            <span>JSONB + Alembic</span>
          </div>
          <p className="mc-motor-text" data-reveal>
            La SPA Angular consume una API REST FastAPI bajo /api/v1. La API
            persiste proyectos, planos, versiones, jobs y alternativas en
            PostgreSQL con JSONB y delega la generación en un worker
            independiente que reclama trabajos de la base de datos. El solver es
            una librería pura que combina Shapely para geometría y OR-Tools
            CP-SAT para optimización, y nunca se ejecuta en el proceso HTTP. En
            producción, Vercel sirve el frontend y reescribe /api hacia la API
            FastAPI desplegada en Render, que comparte PostgreSQL con el worker.
          </p>
        </div>
      </section>

      {/* ============ MOTOR DE OPTIMIZACIÓN ============ */}
      <section className="section mc-motor">
        <div className="section-inner">
          <h2 className="mc-h2" data-reveal>
            Motor de optimización
          </h2>
          <p className="mc-motor-text mc-engine-intro" data-reveal>
            El motor no utiliza IA generativa: genera candidatos geométricos,
            los filtra con restricciones y resuelve un problema combinatorio con
            CP-SAT. Cada propuesta se revalida después con un motor geométrico
            independiente antes de mostrarse o aceptarse.
          </p>
          <ol className="mc-motor-flow mc-engine-flow" data-reveal>
            {engineSteps.map((step, i) => (
              <li key={step.title} data-reveal data-reveal-delay={`${i * 60}`}>
                <span className="mc-motor-step">{step.title}</span>
                <p className="mc-motor-desc">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ DESARROLLO ============ */}
      <section className="section mc-dev">
        <div className="section-inner">
          <h2 className="mc-h2" data-reveal>
            Desarrollo
          </h2>
          <div className="mc-dev-grid mc-dev-grid--four">
            <div className="mc-dev-col" data-reveal>
              <h3>Frontend</h3>
              <ul>
                {devFront.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="mc-dev-col" data-reveal data-reveal-delay="90">
              <h3>Backend</h3>
              <ul>
                {devBackend.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="mc-dev-col" data-reveal data-reveal-delay="180">
              <h3>Motor de optimización</h3>
              <ul>
                {devEngine.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="mc-dev-col" data-reveal data-reveal-delay="270">
              <h3>Base de datos</h3>
              <ul>
                {devData.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ============ STACK ============ */}
      <section className="section mc-stack">
        <div className="section-inner">
          <h2 className="mc-h2" data-reveal>
            Stack tecnológico
          </h2>
          <ul className="mc-stack-list" data-reveal>
            {stack.map((t) => (
              <li key={t} className="tech-tag">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ CIERRE ============ */}
      <section className="section mc-close">
        <div className="section-inner">
          <div className="mc-close-inner" data-reveal>
            <h2 className="mc-h2">Prueba LoColoco</h2>
            <p className="mc-close-text">
              Abre el editor, cambia la distribución y compara las alternativas
              generadas por el motor geométrico.
            </p>
            <div className="mc-cta">
              <a
                className="mc-cta-primary"
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor
              >
                Ver proyecto ↗
              </a>
              <a
                className="chip-link"
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor
              >
                GitHub <span className="chip-link-arrow">↗</span>
              </a>
            </div>
            <Link to="/proyectos" className="pd-back" data-cursor>
              <span className="pd-back-arrow">←</span> Volver a proyectos
            </Link>
          </div>
        </div>
      </section>

      {/* ============ MODAL FUNCIONALIDAD ============ */}
      {isMobile && modal ? createPortal(modal, document.body) : modal}
    </div>
  );
}
