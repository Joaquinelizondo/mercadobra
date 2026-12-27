import { useState } from 'react'
import { Link } from 'react-router-dom'
import { HOME_FAQS } from '../config/seo'
import './HomeFaqSection.css'

export default function HomeFaqSection() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="home-faq" id="preguntas-frecuentes" aria-labelledby="home-faq-title">
      <div className="home-faq-header">
        <div>
          <span className="home-faq-kicker">Preguntas Frecuentes</span>
          <h2 id="home-faq-title">Cómo funciona la construcción inteligente con Óxida Studio.</h2>
          <p className="home-faq-subtitle">
            Respuestas claras sobre nuestra metodología de obra tradicional con IA, optimización de costos y cobertura en Uruguay y el Cono Sur.
          </p>
        </div>
        <Link to="/contacto#formulario-contacto" className="home-faq-cta">
          Hacer una consulta técnica <span>→</span>
        </Link>
      </div>

      <div className="home-faq-list">
        {HOME_FAQS.map((item, idx) => {
          const isOpen = openIndex === idx
          return (
            <article key={item.question} className={`home-faq-item ${isOpen ? 'is-open' : ''}`}>
              <h3>
                <button
                  type="button"
                  className="home-faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={`home-faq-panel-${idx}`}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                >
                  <span>{item.question}</span>
                  <i aria-hidden="true">{isOpen ? '−' : '+'}</i>
                </button>
              </h3>
              <div
                id={`home-faq-panel-${idx}`}
                className="home-faq-panel"
                hidden={!isOpen}
              >
                <p>{item.answer}</p>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
