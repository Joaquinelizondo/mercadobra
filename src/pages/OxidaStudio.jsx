import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import OxidaWordmark from '../components/OxidaWordmark'
import ProductCard from '../components/ProductCard'
import { useProducts } from '../context/ProductContext'
import { FEATURES } from '../config/features'
import camaImg from '../assets/oxida/cama-hierro.jpeg'
import casaImg from '../assets/oxida/casa.jpeg'
import entradaImg from '../assets/oxida/entrada.jpeg'
import escaleraImg from '../assets/oxida/escalera.jpeg'
import estanteImg from '../assets/oxida/estante.jpeg'
import estanteriaImg from '../assets/oxida/estanteria.jpeg'
import './OxidaStudio.css'

const projects = [
  { image: casaImg, type: 'Obra Tradicional', title: 'Viviendas, ampliaciones y desarrollos integrales', number: '01', wide: true },
  { image: escaleraImg, type: 'Ingeniería & Acero', title: 'Escaleras y sistemas estructurales a medida', number: '02' },
  { image: entradaImg, type: 'Obra Comercial', title: 'Fachadas, accesos y cerramientos técnicos', number: '03' },
  { image: estanteriaImg, type: 'Reformas Integrales', title: 'Renovaciones llave en mano con control de avance', number: '04' },
  { image: estanteImg, type: 'Interiorismo Técnico', title: 'Terminaciones precisas y cero improvisación', number: '05' },
  { image: camaImg, type: 'Fabricación Especial', title: 'Piezas y sistemas de precisión industrial', number: '06', wide: true },
]

const capabilities = [
  {
    number: '01', id: 'oxida-custom-works',
    name: 'Construcción en Hierro, Madera y Vidrio · Estructuras Metálicas',
    description: 'Nuestro núcleo constructivo: ingeniería, fabricación y montaje de estructuras metálicas y sistemas mixtos en acero, madera y vidrio.',
    services: [
      'Estructuras metálicas, galerías, pérgolas y entrepisos metálicos',
      'Escaleras de hierro y madera, barandas, portones y cerramientos vidriados',
      'Techos livianos, fachadas arquitectónicas y herrería estructural a medida',
      'Despiece paramétrico para reducir desperdicios de acero y madera',
    ],
  },
  {
    number: '02', id: 'oxida-projects',
    name: 'Obra Tradicional, Viviendas y Reformas Integrales',
    description: 'Ejecución llave en mano de viviendas, ampliaciones, reformas integrales y locales comerciales con dirección de obra.',
    services: [
      'Construcción de viviendas tradicionales y ampliaciones',
      'Reformas integrales llave en mano y adecuaciones comerciales',
      'Planos, anteproyectos, cálculo estructural y cómputos métricos',
      'Dirección técnica de obra y coordinación integral de rubros',
    ],
  },
  {
    number: '03', id: 'oxida-pro',
    name: 'Inteligencia Constructiva & IA (OxI)',
    description: 'Automatización de procesos constructivos para desarrolladores, estudios de arquitectura, constructoras y comitentes.',
    services: [
      'Presupuestos y despieces asistidos por inteligencia artificial',
      'Cronograma Gantt dinámico en cascada con control climático',
      'Curva S, Valor Ganado (EVM) y control de costos al día de corte',
      'Cálculo automatizado de jornales, cuadrillas y cargas sociales',
    ],
  },
  {
    number: '04', id: 'oxida-collection',
    name: 'Óxida Collection',
    description: 'Muebles y objetos de diseño creados para descubrir, elegir y comprar online.',
    services: ['Muebles y objetos de diseño', 'Colecciones de edición propia', 'Compra online', 'Opciones de medida, color y terminación'],
  },
  {
    number: '05', id: 'oxida-care',
    name: 'Portal de Avance de Obra & Posventa',
    description: 'Trazabilidad total durante la ejecución y respaldo técnico una vez entregada la obra.',
    services: [
      'Expediente digital, planos y bitácora de avance de obra',
      'Aprobación online de presupuestos y certificados',
      'Mantenimiento preventivo y puesta a punto',
      'Servicio técnico posventa',
    ],
  },
]

export default function OxidaStudio() {
  const { productList, loadingProducts } = useProducts()
  const shopProducts = useMemo(() => {
    const oxidaProducts = productList.filter((product) =>
      product.status === 'published' && String(product.company || '').toLowerCase().includes('oxida')
    )
    return (oxidaProducts.length ? oxidaProducts : productList).slice(0, 6)
  }, [productList])

  const visibleCapabilities = useMemo(() => {
    if (FEATURES.SHOW_ECOMMERCE_PRODUCTS) return capabilities
    return capabilities
      .filter(c => c.id !== 'oxida-collection')
      .map((c, idx) => ({ ...c, number: `0${idx + 1}` }))
  }, [])

  return (
    <main className="oxida-site">
      <section className="oxida-hero">
        <div className="oxida-hero-media">
          <img src={casaImg} alt="Desarrollo constructivo tradicional con ingeniería y control Óxida Studio" />
          <span className="oxida-hero-count">01 / 06</span>
        </div>
        <div className="oxida-hero-copy">
          <OxidaWordmark className="oxida-hero-brand-lockup" showByline />
          <p className="oxida-label">Hierro, Madera &amp; Vidrio · Estructuras Metálicas · Obra + IA</p>
          <h1 style={{fontSize: 'clamp(2.5rem, 5vw, 4.5rem)'}}>Construcción en hierro,<br /><em>madera, vidrio y acero.</em></h1>
          <p className="oxida-hero-intro" style={{fontWeight: 500}}>
            Estructuras metálicas, obra tradicional, ampliaciones y reformas integrales llave en mano, potenciadas con inteligencia constructiva e IA para optimizar plazos y costos.
          </p>
          <div className="oxida-hero-actions">
            <Link to="/contacto#formulario-contacto" className="oxida-hero-custom-link">Cotizar mi obra ↘</Link>
            {FEATURES.SHOW_ECOMMERCE_PRODUCTS ? (
              <a href="#tienda" className="oxida-arrow-link">Ver catálogo <span>↓</span></a>
            ) : (
              <a href="#proyectos" className="oxida-arrow-link">Ver proyectos <span>↓</span></a>
            )}
          </div>
        </div>
        <div className="oxida-scroll-note">DESLIZÁ PARA EXPLORAR</div>
      </section>

      <section className="oxida-manifesto">
        <p className="oxida-section-number">[ 01 — ENFOQUE ]</p>
        <h2>No improvisamos obras.<br />Construimos <span>con inteligencia.</span></h2>
        <p>
          Unimos el oficio de la construcción tradicional con inteligencia artificial y software
          propio de ingeniería para automatizar tareas críticas, reducir desperdicios y mantener
          cada obra dentro de plazo y presupuesto.
        </p>
      </section>

      <section className="oxida-capabilities" id="capacidades" aria-labelledby="oxida-capabilities-title">
        <div className="oxida-capabilities-heading">
          <p className="oxida-section-number">[ 02 — CAPACIDADES ]</p>
          <h2 id="oxida-capabilities-title">Una startup.<br /><span>{FEATURES.SHOW_ECOMMERCE_PRODUCTS ? 'Cinco pilares integrados.' : 'Cuatro pilares integrados.'}</span></h2>
          <p>Desde el relevamiento inicial y el costeo con IA hasta la ejecución física y el control de avance de obra.</p>
        </div>
        <div className="oxida-capabilities-list">
          {visibleCapabilities.map((capability) => (
            <article id={capability.id} key={capability.number}>
              <span>{capability.number}</span>
              <h3>{capability.name}</h3>
              <div className="oxida-capability-copy">
                <p>{capability.description}</p>
                <ul>
                  {capability.services.map((service) => <li key={service}>{service}</li>)}
                </ul>
              </div>
              <i aria-hidden="true">↗</i>
            </article>
          ))}
        </div>
      </section>

      {FEATURES.SHOW_ECOMMERCE_PRODUCTS && (
        <section className="oxida-shop" id="tienda">
          <div className="oxida-shop-heading">
            <div>
              <p className="oxida-section-number">[ 03 — ÓXIDA COLLECTION ]</p>
              <h2>Diseños para<br /><span>hacerlos tuyos.</span></h2>
            </div>
            <div>
              <p>
                Modelos base listos para comprar. Elegí una pieza y después definimos
                contigo medida, color y terminación.
              </p>
              <Link to="/explorar">Ver toda la colección ↗</Link>
            </div>
          </div>

          {loadingProducts ? (
            <p className="oxida-shop-loading">Cargando colección…</p>
          ) : (
            <div className="products-grid oxida-shop-grid">
              {shopProducts.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          )}
        </section>
      )}

      <section className="oxida-projects" id="proyectos">
        <div className="oxida-section-heading">
          <div>
            <p className="oxida-section-number">[ {FEATURES.SHOW_ECOMMERCE_PRODUCTS ? '04' : '03'} — PROYECTOS ]</p>
            <h2>Hecho para<br /><span>quedarse.</span></h2>
          </div>
          <p>Una selección de posibilidades para imaginar qué podemos construir juntos.</p>
        </div>
        <div className="oxida-project-grid">
          {projects.map((project) => (
            <article className={`oxida-project-card${project.wide ? ' is-wide' : ''}`} key={project.number}>
              <div className="oxida-project-image">
                <img src={project.image} alt={project.title} />
                <span>{project.number}</span>
              </div>
              <div className="oxida-project-meta">
                <p>{project.type}</p>
                <h3>{project.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="oxida-process" id="proceso">
        <div className="oxida-section-heading oxida-process-heading">
          <div>
            <p className="oxida-section-number">[ {FEATURES.SHOW_ECOMMERCE_PRODUCTS ? '05' : '04'} — PROCESO ]</p>
            <h2>De tu proyecto<br />a una <span>obra controlada.</span></h2>
          </div>
          <p>Automatizamos lo repetitivo para que cada etapa sea clara, ágil y previsible en costos.</p>
        </div>
        <div className="oxida-process-list">
          <article><span>01</span><h3>Relevamiento IA</h3><p>Subís planos, fotos, videos o requerimientos y estructuramos el alcance técnico al instante.</p></article>
          <article><span>02</span><h3>Costeo óptimo</h3><p>Calculamos rubros, materiales, mano de obra y aportes reduciendo desperdicios y sobreprecios.</p></article>
          <article><span>03</span><h3>Planificación OxI</h3><p>Armamos Gantt en cascada, hitos y control financiero EVM con seguimiento climático.</p></article>
          <article><span>04</span><h3>Ejecución en obra</h3><p>Dirigimos y ejecutamos la obra mientras seguís avances, costos y aprobaciones desde el portal.</p></article>
        </div>
      </section>

    </main>
  )
}
