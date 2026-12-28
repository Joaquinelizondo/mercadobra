import { useState, useEffect, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import OxidaWordmark from './OxidaWordmark'
import { createWhatsAppLink } from '../utils/whatsapp'
import heroImg from '../assets/oxida/brochure/hero.webp'
import detailImg from '../assets/oxida/brochure/detail.webp'
import woodImg from '../assets/oxida/brochure/wood.webp'
import glassImg from '../assets/oxida/brochure/glass.webp'
import matHierroImg from '../assets/oxida/brochure/mat_hierro.webp'
import matMaderaImg from '../assets/oxida/brochure/mat_madera.webp'
import matVidrioImg from '../assets/oxida/brochure/mat_vidrio.webp'
import './OxidaBrochureSlider.css'

const DURATION_MS = 6500

const SLIDES = [
  {
    id: 'hero',
    bg: heroImg,
    eyebrow: 'ESTRUCTURAS METÁLICAS · OBRA TRADICIONAL · INTELIGENCIA CONSTRUCTIVA',
    title: (
      <>
        Hierro, madera y vidrio.<br />
        <span className="ox-accent">Construcción con IA.</span>
      </>
    ),
    description:
      'Construcción en hierro, madera y vidrio, estructuras metálicas, reformas integrales y obra tradicional, potenciados con IA para automatizar cómputos y minimizar costos.',
    type: 'hero',
  },
  {
    id: 'pilares',
    bg: detailImg,
    eyebrow: '01 / CONSTRUCCIÓN + TECNOLOGÍA',
    title: (
      <>
        Hierro, madera y vidrio.<br />
        <span className="ox-accent">Menor costo real.</span>
      </>
    ),
    description:
      'Unimos oficio en estructuras metálicas, hierro, madera, vidrio y obra tradicional con software propio e IA para eliminar desperdicios, sobrecostos y tiempos muertos.',
    type: 'materials',
    materials: [
      { name: 'HIERRO, MADERA & VIDRIO', image: matHierroImg, desc: 'Estructuras metálicas y obra tradicional' },
      { name: 'IA & AUTOMATIZACIÓN', image: matMaderaImg, desc: 'Cómputo, despiece y planificación' },
      { name: 'CONTROL DE COSTOS', image: matVidrioImg, desc: 'EVM, jornales y avance de obra' },
    ],
  },
  {
    id: 'soluciones',
    bg: glassImg,
    eyebrow: '02 / CONSTRUCCIÓN & SOLUCIONES',
    title: (
      <>
        Construimos para <span className="ox-accent">cada escala.</span>
      </>
    ),
    type: 'solutions',
    items: [
      { num: '01', title: 'Estructuras metálicas, entrepisos y techos' },
      { num: '02', title: 'Construcción en hierro, madera y vidrio' },
      { num: '03', title: 'Viviendas, ampliaciones y obra tradicional' },
      { num: '04', title: 'Reformas integrales y locales comerciales' },
      { num: '05', title: 'Escaleras, pérgolas, galerías y cerramientos' },
      { num: '06', title: 'Dirección y control de obra con OxI Pro' },
    ],
  },
  {
    id: 'proceso',
    bg: woodImg,
    eyebrow: '03 / AUTOMATIZACIÓN DE PROCESOS',
    title: (
      <>
        Menos fricción.<br />
        <span className="ox-accent">Cero desvíos.</span>
      </>
    ),
    description:
      'Nuestra plataforma automatiza el relevamiento, el cronograma en cascada, el control financiero y la coordinación de obra en un solo lugar.',
    type: 'process',
    steps: ['RELEVAMIENTO IA', 'COSTEO ÓPTIMO', 'PLANIFICACIÓN OxI', 'EJECUCIÓN EN OBRA'],
  },
  {
    id: 'contacto',
    bg: heroImg,
    eyebrow: '04 / EMPECEMOS TU OBRA',
    title: (
      <>
        Construí con <span className="ox-accent">inteligencia.</span>
      </>
    ),
    description:
      'Trabajamos con comitentes, desarrolladores, estudios de arquitectura y constructoras que buscan previsibilidad real en plazo y presupuesto.',
    type: 'cta',
  },
]

export default function OxidaBrochureSlider({ id = 'experiencia' }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [progress, setProgress] = useState(0)
  const requestRef = useRef(null)
  const startTimeRef = useRef(null)
  const pausedTimeRef = useRef(0)
  const touchStartXRef = useRef(null)
  const touchStartYRef = useRef(null)
  const containerRef = useRef(null)

  const goToSlide = useCallback((nextIndex) => {
    setActiveIndex((nextIndex + SLIDES.length) % SLIDES.length)
    startTimeRef.current = performance.now()
    setProgress(0)
  }, [])

  const nextSlide = useCallback(() => {
    goToSlide(activeIndex + 1)
  }, [activeIndex, goToSlide])

  const prevSlide = useCallback(() => {
    goToSlide(activeIndex - 1)
  }, [activeIndex, goToSlide])

  const togglePause = useCallback(() => {
    setIsPaused((prev) => {
      const next = !prev
      if (next) {
        pausedTimeRef.current = performance.now() - startTimeRef.current
      } else {
        startTimeRef.current = performance.now() - pausedTimeRef.current
      }
      return next
    })
  }, [])

  // Auto-play timer loop with rAF
  useEffect(() => {
    startTimeRef.current = performance.now()

    const animate = (now) => {
      if (!isPaused) {
        const elapsed = now - startTimeRef.current
        const ratio = Math.min(1, elapsed / DURATION_MS)
        setProgress(ratio * 100)

        if (ratio >= 1) {
          goToSlide(activeIndex + 1)
          return
        }
      }
      requestRef.current = requestAnimationFrame(animate)
    }

    requestRef.current = requestAnimationFrame(animate)

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current)
    }
  }, [activeIndex, isPaused, goToSlide])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        nextSlide()
      } else if (e.key === 'ArrowLeft') {
        prevSlide()
      } else if (e.key === ' ' && document.activeElement === containerRef.current) {
        e.preventDefault()
        togglePause()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [nextSlide, prevSlide, togglePause])

  // Touch Swipe Handlers (Optimized for Mobile & PWA gestures)
  const handleTouchStart = (e) => {
    if (e.touches && e.touches.length > 0) {
      touchStartXRef.current = e.touches[0].clientX
      touchStartYRef.current = e.touches[0].clientY
    }
  }

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return
    const touchEndX = e.changedTouches[0].clientX
    const touchEndY = e.changedTouches[0].clientY
    const deltaX = touchStartXRef.current - touchEndX
    const deltaY = touchStartYRef.current - touchEndY

    // Only swipe if horizontal movement is dominant and exceeds 45px threshold
    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY) * 1.25) {
      if (deltaX > 0) {
        nextSlide()
      } else {
        prevSlide()
      }
    }
    touchStartXRef.current = null
    touchStartYRef.current = null
  }

  return (
    <section
      id={id}
      className="ox-brochure-stage"
      ref={containerRef}
      tabIndex={0}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-label="Presentación interactiva de Óxida Studio"
    >
      {/* Slides */}
      {SLIDES.map((slide, idx) => {
        const isActive = idx === activeIndex
        return (
          <article
            key={slide.id}
            className={`ox-slide ${isActive ? 'is-active' : ''}`}
            aria-hidden={!isActive}
          >
            <div
              className="ox-photo"
              style={{ backgroundImage: `url(${slide.bg})` }}
            />
            <div className="ox-overlay" />

            <div className="ox-content">
              {slide.type === 'hero' && idx === 0 && (
                <div className="ox-logo-wrap">
                  <OxidaWordmark showByline className="ox-hero-brand" />
                </div>
              )}

              <div className="ox-eyebrow">{slide.eyebrow}</div>

              {slide.type === 'hero' ? (
                <h1 className="ox-title">{slide.title}</h1>
              ) : (
                <h2 className="ox-title">{slide.title}</h2>
              )}

              {slide.description && <p className="ox-desc">{slide.description}</p>}

              {/* CTAs inmediatos en el Hero */}
              {slide.type === 'hero' && (
                <div className="ox-hero-ctas">
                  <Link to="/contacto#formulario-contacto" className="ox-cta-button ox-cta-button--primary">
                    COTIZAR MI OBRA ↗
                  </Link>
                  <Link to="/partner" className="ox-cta-button ox-cta-button--secondary">
                    VER TECNOLOGÍA OxI ⚡
                  </Link>
                </div>
              )}

              {/* Pilares / Materiales */}
              {slide.type === 'materials' && (
                <div className="ox-materials">
                  {slide.materials.map((mat) => (
                    <div
                      key={mat.name}
                      className="ox-mat-card"
                      style={{ backgroundImage: `url(${mat.image})` }}
                    >
                      <div className="ox-mat-card-body">
                        <span className="ox-mat-name">{mat.name}</span>
                        <small className="ox-mat-desc">{mat.desc}</small>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Soluciones */}
              {slide.type === 'solutions' && (
                <div className="ox-grid">
                  {slide.items.map((item) => (
                    <div key={item.num} className="ox-grid-item">
                      <b>{item.num}</b>
                      <span>{item.title}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Proceso */}
              {slide.type === 'process' && (
                <div className="ox-process-block">
                  <div className="ox-line" />
                  <div className="ox-stepper">
                    {slide.steps.map((st, sIdx) => (
                      <span key={st} className="ox-step">
                        <strong>{st}</strong>
                        {sIdx < slide.steps.length - 1 && <em aria-hidden="true">→</em>}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA */}
              {slide.type === 'cta' && (
                <div className="ox-cta-block">
                  <div className="ox-cta-buttons">
                    <a
                      href={createWhatsAppLink({ intent: 'cotizar', source: 'brochure-slider' })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ox-cta-button ox-cta-button--primary"
                    >
                      COTIZAR MI OBRA ↗
                    </a>
                    <Link to="/cliente/login" className="ox-cta-button ox-cta-button--secondary">
                      PORTAL DE OBRA OxI ⚡
                    </Link>
                  </div>
                  <p className="ox-contact-line">
                    contacto@mercadobra.com · Montevideo, Uruguay
                  </p>
                  <p className="ox-note">
                    Desarrollos tradicionales potenciados con IA, automatización de procesos y control de costos.
                  </p>
                </div>
              )}
            </div>
          </article>
        )
      })}

      {/* Top indicator pills */}
      <div className="ox-top-nav" aria-label="Selector de diapositiva">
        {SLIDES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            className={`ox-pill-nav ${idx === activeIndex ? 'is-active' : ''}`}
            onClick={() => goToSlide(idx)}
            aria-label={`Ir a diapositiva ${idx + 1}`}
          >
            <span>0{idx + 1}</span>
          </button>
        ))}
      </div>

      {/* Bottom Footer Controls */}
      <footer className="ox-footer">
        <span className="ox-count">
          {String(activeIndex + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
        </span>

        <div className="ox-track" title="Progreso de diapositiva">
          <div className="ox-fill" style={{ width: `${progress}%` }} />
        </div>

        <div className="ox-controls">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Diapositiva anterior"
            className="ox-btn"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={togglePause}
            aria-label={isPaused ? 'Reanudar presentación' : 'Pausar presentación'}
            className="ox-btn"
          >
            {isPaused ? '▶' : 'Ⅱ'}
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Diapositiva siguiente"
            className="ox-btn"
          >
            ›
          </button>
        </div>
      </footer>
    </section>
  )
}
