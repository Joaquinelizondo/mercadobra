import { Link, useNavigate } from 'react-router-dom'
import { REGIONAL_LANDINGS } from '../config/regionalLandings'
import { createWhatsAppLink } from '../utils/whatsapp'
import './RegionalLanding.css'

const REGION_LINKS = [
  { label: 'Uruguay (Base operativa)', path: '/' },
  { label: 'Argentina', path: '/argentina' },
  { label: 'Chile', path: '/chile' },
  { label: 'Paraguay', path: '/paraguay' },
]

export default function RegionalLanding({ country }) {
  const navigate = useNavigate()
  const data = REGIONAL_LANDINGS[country] || REGIONAL_LANDINGS.argentina
  const whatsappHref = createWhatsAppLink({
    intent: 'cotizar',
    data: { zone: data.countryName },
  })

  function handleQuote() {
    navigate('/contacto#formulario-contacto', {
      state: {
        prefillSubject: data.contactSubject,
        prefillMessage: data.contactPrefill,
      },
    })
  }

  return (
    <div className="reg-page">
      <header className="reg-hero">
        <span className="reg-eyebrow">{data.eyebrow}</span>
        <h1>{data.title}</h1>
        <p className="reg-subtitle">{data.subtitle}</p>

        <div className="reg-actions">
          <button type="button" onClick={handleQuote} className="reg-btn reg-btn--primary">
            Cotizar proyecto en {data.countryName} ↗
          </button>
          <a href={whatsappHref} target="_blank" rel="noreferrer" className="reg-btn reg-btn--whatsapp">
            💬 WhatsApp directo (+598 98 046 990)
          </a>
          <Link to="/partner" className="reg-btn reg-btn--secondary">
            Probar Demo OxI Pro ⚡
          </Link>
        </div>

        <div className="reg-hubs">
          <span className="reg-hubs-label">{data.hubsLabel}:</span>
          <div className="reg-hubs-list">
            {data.hubs.map((hub) => (
              <span key={hub} className="reg-hub-chip">
                {hub}
              </span>
            ))}
          </div>
        </div>
      </header>

      <section className="reg-section" aria-labelledby="reg-pillars-title">
        <span className="reg-kicker">Propuesta integral · {data.countryName}</span>
        <h2 id="reg-pillars-title">Construcción sólida y tecnología OxI en un mismo equipo.</h2>
        <div className="reg-pillars-grid">
          {data.pillars.map((pillar) => (
            <article key={pillar.num} className="reg-pillar-card">
              <span className="reg-pillar-num">{pillar.num}</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="reg-section" aria-labelledby="reg-faq-title">
        <span className="reg-kicker">Preguntas frecuentes · {data.countryName}</span>
        <h2 id="reg-faq-title">Consultas habituales sobre proyectos en {data.countryName}.</h2>
        <div className="reg-faq-list">
          {data.faqs.map((faq) => (
            <article key={faq.question} className="reg-faq-card">
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <nav className="reg-cross-nav" aria-label="Presencia en el Cono Sur">
        <span>Presencia Cono Sur:</span>
        <div className="reg-cross-links">
          {REGION_LINKS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={item.path === data.path ? 'is-current' : ''}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  )
}
