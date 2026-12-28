import { Link } from 'react-router-dom'
import MercadoQuoteFinder from '../components/MercadoQuoteFinder'
import './InfoPage.css'

export default function About() {
  return (
    <div className="info-page">
      <MercadoQuoteFinder />
      <section className="info-page-card">
        <p className="info-page-kicker">Nosotros · Óxida Studio by Mercadobra</p>
        <h1>Construcción en hierro, madera y vidrio, estructuras metálicas y obra tradicional con IA.</h1>
        <p>
          <strong>Óxida Studio</strong> tiene como núcleo la <strong>construcción en hierro, madera y vidrio</strong>,
          las <strong>estructuras metálicas</strong>, los sistemas mixtos y la obra tradicional, potenciados con
          inteligencia artificial y automatización de procesos para ejecutar obras con mayor velocidad,
          previsibilidad y menor costo real.
        </p>
        <p>
          En la construcción convencional, gran parte del presupuesto se pierde en cómputos lentos,
          desperdicios de material, desvíos detectados tarde y mala coordinación entre rubros.
          Nosotros resolvemos eso combinando oficio constructivo, dirección técnica y software propio.
        </p>
        <p>
          Detrás de cada proyecto corre la infraestructura tecnológica de <strong>Mercadobra / OxI</strong>:
          costeo y despiece asistido por IA, cronogramas Gantt en cascada con control climático, seguimiento
          financiero por Curva S (EVM), cálculo automático de jornales y cargas sociales
          y un Portal de avance de obra donde el cliente sigue cada etapa con total transparencia.
        </p>
        <div className="info-page-actions">
          <Link to="/partner">Explorar Tecnología OxI</Link>
          <Link to="/oxida">Ver proyectos y capacidades</Link>
          <Link to="/contacto#formulario-contacto">Cotizar una obra</Link>
        </div>
      </section>
    </div>
  )
}
