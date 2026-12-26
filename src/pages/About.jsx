import { Link } from 'react-router-dom'
import MercadoQuoteFinder from '../components/MercadoQuoteFinder'
import './InfoPage.css'

export default function About() {
  return (
    <div className="info-page">
      <MercadoQuoteFinder />
      <section className="info-page-card">
        <p className="info-page-kicker">Nosotros · Óxida Studio by Mercadobra</p>
        <h1>Construcción tradicional potenciada con IA e inteligencia constructiva.</h1>
        <p>
          <strong>Óxida Studio</strong> es una startup de desarrollos y construcción tradicional
          que integra inteligencia artificial y automatización de procesos para ejecutar obras con
          mayor velocidad, previsibilidad y menor costo real.
        </p>
        <p>
          En la construcción convencional, gran parte del presupuesto se pierde en cómputos lentos,
          desperdicios de material, desvíos detectados tarde y mala coordinación entre rubros.
          Nosotros resolvemos eso combinando dirección técnica y ejecución física con software propio.
        </p>
        <p>
          Detrás de cada proyecto corre la infraestructura tecnológica de <strong>Mercadobra / OxI</strong>:
          costeo asistido por IA, cronogramas Gantt en cascada con control climático, seguimiento
          financiero por Curva S (EVM), liquidación automática de leyes sociales (BPS Ley 14.411)
          y un Portal de Obra en vivo donde el cliente sigue cada etapa con total transparencia.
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
