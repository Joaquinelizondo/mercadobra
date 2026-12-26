import { Link } from 'react-router-dom'
import { useMemo } from 'react'
import { useProducts } from '../context/ProductContext'
import ProductCard from '../components/ProductCard'
import OxidaBrochureSlider from '../components/OxidaBrochureSlider'
import EditorialProductSlider from '../components/EditorialProductSlider'
import { FEATURES } from '../config/features'
import heroImage from '../assets/oxida/escalera.jpeg'
import casaImg from '../assets/oxida/casa.jpeg'
import entradaImg from '../assets/oxida/entrada.jpeg'
import estanteriaImg from '../assets/oxida/estanteria.jpeg'
import './Storefront.css'

const METHOD_COMPARISON = [
  {
    area: 'Presupuestación y cómputo',
    traditional: 'Semanas en planillas manuales y estimaciones aproximadas.',
    oxida: 'Despiece y costeo asistido por IA con rubros y alcance claros.',
  },
  {
    area: 'Control de costos',
    traditional: 'Sobrecostos y desvíos descubiertos recién al cierre de la obra.',
    oxida: 'Curva S, Valor Ganado (EVM) y control de margen al día de corte.',
  },
  {
    area: 'Cronograma y clima',
    traditional: 'Atrasos en cadena sin recalcular fechas ni reasignar cuadrillas.',
    oxida: 'Gantt dinámico en cascada con recálculo automático por lluvia y feriados.',
  },
  {
    area: 'Mano de obra y BPS',
    traditional: 'Liquidaciones manuales lentas y expuestas a errores de aporte.',
    oxida: 'Cálculo automatizado de jornales y leyes sociales SUNCA / BPS (Ley 14.411).',
  },
  {
    area: 'Seguimiento y aprobaciones',
    traditional: 'Planos, presupuestos y cambios dispersos en chats y correos.',
    oxida: 'Portal de Obra en vivo con expediente digital, bitácora y aprobación en 1 clic.',
  },
]

const AUTOMATION_MODULES = [
  {
    num: '01',
    tag: 'IA & Costeo',
    title: 'Cotización y relevamiento asistido por IA',
    description:
      'Procesamos planos, memorias técnicas, fotos o videos de obra para estructurar partidas, optimizar materiales y emitir presupuestos claros en una fracción del tiempo habitual.',
  },
  {
    num: '02',
    tag: 'Plazos reales',
    title: 'Gantt en cascada y control climático',
    description:
      'Cada tarea se vincula según su secuencia constructiva. Cuando llueve o cambia un hito, el cronograma y las fechas de entrega se actualizan automáticamente.',
  },
  {
    num: '03',
    tag: 'Ahorro medible',
    title: 'Control financiero EVM y nómina BPS',
    description:
      'Cruzamos presupuesto planificado, avance físico real y gasto contable para detectar desvíos a tiempo, integrando además la liquidación de aportes sociales.',
  },
  {
    num: '04',
    tag: 'Trazabilidad',
    title: 'Portal de Obra en vivo y Copilot IA',
    description:
      'Comitentes, arquitectos y equipos de obra comparten un único expediente con presupuestos formales, entregas, comentarios y asistente IA sobre el estado del proyecto.',
  },
]

const EXECUTED_PROJECTS = [
  {
    id: 'p1',
    title: 'Escaleras suspendidas y estructuras helicoidales',
    category: 'Arquitectura & Acero',
    location: 'Carrasco, Montevideo',
    description: 'Estructura central en perfiles tubulares de acero al carbono, peldaños volados de madera maciza y baranda continua.',
    image: heroImage,
    tag: 'Diseño e Instalación'
  },
  {
    id: 'p2',
    title: 'Galerías, pérgolas y quinchos bioclimáticos',
    category: 'Estructuras & Exteriores',
    location: 'La Barra, Punta del Este',
    description: 'Pórticos de hierro estructural tratados contra intemperie, cerramientos herméticos y cubierta de madera técnica.',
    image: casaImg,
    tag: 'Construcción Integral'
  },
  {
    id: 'p3',
    title: 'Fachadas, portones y cerramientos de seguridad',
    category: 'Fachadas & Herrería',
    location: 'Pocitos, Montevideo',
    description: 'Diseño rítmico contemporáneo en perfiles de alta resistencia, pintura microtexturada electrostática y automatización.',
    image: entradaImg,
    tag: 'Fabricación a Medida'
  },
  {
    id: 'p4',
    title: 'Divisiones interiores tipo loft y cerramientos vidriados',
    category: 'Interiorismo & Vidrio',
    location: 'Ciudad Vieja, Montevideo',
    description: 'Estructuras ligeras en perfiles T y L con vidrios laminados repartidos, puertas pivotantes y alta atenuación acústica.',
    image: estanteriaImg,
    tag: 'Alineación de Obra'
  }
]

export default function Storefront() {
  const { productList, loadingProducts } = useProducts()
  const publishedProducts = useMemo(
    () => productList.filter((product) => product.status === 'published' || product.status === 'out_of_stock'),
    [productList]
  )
  const featured = useMemo(
    () => {
      const groups = new Map()
      publishedProducts.forEach((product) => {
        const category = product.category || 'Otros'
        groups.set(category, [...(groups.get(category) || []), product])
      })

      const selection = []
      const categoryGroups = [...groups.values()]
      let row = 0
      while (selection.length < 8 && categoryGroups.some((group) => group[row])) {
        categoryGroups.forEach((group) => {
          if (selection.length < 8 && group[row]) selection.push(group[row])
        })
        row += 1
      }
      return selection
    },
    [publishedProducts]
  )
  return (
    <div className="storefront">
      {/* 1. Portada Dinámica: Brochure Animado e Interactivo */}
      <OxidaBrochureSlider id="inicio" />
      {FEATURES.SHOW_ECOMMERCE_PRODUCTS && <EditorialProductSlider products={productList} />}

      {/* 2. Diferencial Óxida: Obra Tradicional vs. Construcción Inteligente */}
      <section className="store-comparison" id="metodo-oxida">
        <div className="store-heading">
          <div>
            <span>Inteligencia Constructiva · Por qué cuesta menos</span>
            <h2>Obra tradicional, sin los desvíos de la obra tradicional.</h2>
            <p className="store-showcase-subtitle">
              Combinamos ejecución física y dirección técnica con IA y automatización de procesos para eliminar tiempos muertos, desperdicios y sobrecostos.
            </p>
          </div>
          <div className="store-heading-action">
            <p>Cada peso y cada día hábil quedan trazados desde el presupuesto inicial hasta la entrega.</p>
            <Link to="/contacto#formulario-contacto">
              Cotizar con método Óxida <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="store-comparison-table" role="table" aria-label="Comparativa entre obra tradicional y Método Óxida">
          <div className="store-comparison-head" role="row">
            <span role="columnheader">Proceso de obra</span>
            <span role="columnheader">Obra tradicional</span>
            <span role="columnheader" className="is-oxida">Método Óxida (IA + OxI)</span>
          </div>
          {METHOD_COMPARISON.map((row) => (
            <div key={row.area} className="store-comparison-row" role="row">
              <div className="store-comparison-cell store-comparison-cell--area" role="cell">
                <strong>{row.area}</strong>
              </div>
              <div className="store-comparison-cell store-comparison-cell--trad" role="cell">
                <span className="store-comparison-mobile-label">Obra tradicional</span>
                <p>{row.traditional}</p>
              </div>
              <div className="store-comparison-cell store-comparison-cell--oxida" role="cell">
                <span className="store-comparison-mobile-label">Método Óxida (IA + OxI)</span>
                <p>{row.oxida}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Motor de Automatización e IA */}
      <section className="store-automation" id="automatizacion-ia">
        <div className="store-heading">
          <div>
            <span>Automatización en Producción</span>
            <h2>4 procesos que automatizamos hoy.</h2>
            <p className="store-showcase-subtitle">
              No es promesa futura: es la tecnología propia que corre en nuestras obras para dar previsibilidad real de costo y plazo.
            </p>
          </div>
          <div className="store-heading-action">
            <p>Explorá la suite completa con proyectos modelo cargados y sin registro.</p>
            <Link to="/partner">
              Ver demo interactiva OxI Pro <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="store-automation-grid">
          {AUTOMATION_MODULES.map((mod) => (
            <article key={mod.num} className="store-automation-card">
              <div className="store-automation-top">
                <span className="store-automation-num">{mod.num}</span>
                <span className="store-automation-tag">{mod.tag}</span>
              </div>
              <h3>{mod.title}</h3>
              <p>{mod.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Showcase Visual de Proyectos Ejecutados */}
      <section className="store-showcase" id="proyectos-destacados">
        <div className="store-heading">
          <div>
            <span>Obras & Soluciones a Medida</span>
            <h2>Hecho para durar.<br />Diseño y ejecución técnica.</h2>
            <p className="store-showcase-subtitle">
              Soluciones integrales de herrería pesada, liviana y mixta con madera noble para residencias, edificios y locales comerciales.
            </p>
          </div>
          <div className="store-heading-action">
            <p>Cada pieza se fabrica bajo planos técnicos de precisión y dirección técnica.</p>
            <Link to="/oxida#proyectos">
              Ver más proyectos <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="store-showcase-grid">
          {EXECUTED_PROJECTS.map((project) => (
            <article key={project.id} className="store-project-card">
              <div className="store-project-image">
                <img src={project.image} alt={project.title} loading="lazy" />
                <span className="store-project-tag">{project.tag}</span>
              </div>
              <div className="store-project-body">
                <div className="store-project-meta">
                  <span className="store-project-category">{project.category}</span>
                  <span className="store-project-location">📍 {project.location}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <Link to="/contacto#formulario-contacto" className="store-project-quote-btn">
                  Cotizar proyecto similar <span>↘</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Teaser de la Plataforma OxI & Demo en Vivo */}
      <section className="store-modeler-teaser">
        <div className="store-modeler-teaser-content">
          <span className="store-modeler-badge">Plataforma OxI · by Mercadobra</span>
          <h2>Probá la tecnología que corre detrás de nuestras obras.</h2>
          <p>
            Simulador 3D paramétrico, cronograma Gantt en cascada, Curva S (EVM), liquidación de aportes BPS y seguimiento en vivo para comitentes, arquitectos y constructoras.
          </p>
          <div className="store-modeler-actions">
            <Link to="/partner" className="store-button store-button--primary">
              Explorar Demo OxI Pro ⚡
            </Link>
            <Link to="/cliente/login" className="store-button store-button--secondary" style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.4)' }}>
              Ingresar al Portal de Obra
            </Link>
          </div>
        </div>
      </section>

      {/* E-commerce grid condicional (invisibilizado por defecto) */}
      {FEATURES.SHOW_ECOMMERCE_PRODUCTS && (
        <section className="store-section" id="coleccion">
          <div className="store-heading">
            <div>
              <span>Productos destacados</span>
              <h2>Una selección de nuestro catálogo.</h2>
              {!loadingProducts && publishedProducts.length > 0 && (
                <p className="store-product-count">
                  {publishedProducts.length} producto{publishedProducts.length === 1 ? '' : 's'} disponible{publishedProducts.length === 1 ? '' : 's'}
                </p>
              )}
            </div>
            <div className="store-heading-action">
              <p>Mostramos una selección variada para que el inicio siga siendo claro y rápido.</p>
              <Link to="/explorar#catalog-results">
                Ver catálogo completo <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          {loadingProducts ? (
            <p className="store-loading">Cargando colección…</p>
          ) : featured.length === 0 ? (
            <div className="store-products-empty">
              <p>Todavía no hay productos publicados.</p>
              <Link to="/explorar">Ir al catálogo</Link>
            </div>
          ) : (
            <>
              <div className="products-grid store-products">
                {featured.map((product) => <ProductCard key={product.id} product={product} />)}
              </div>
              {publishedProducts.length > featured.length && (
                <div className="store-catalog-footer">
                  <p>Estás viendo {featured.length} de {publishedProducts.length} productos.</p>
                  <Link to="/explorar#catalog-results">Ver los {publishedProducts.length} productos</Link>
                </div>
              )}
            </>
          )}
        </section>
      )}

      {/* 5. Cierre y Llamado a la Acción */}
      <section className="store-custom" id="como-funciona">
        <p>¿Tenés un plano, croquis o requerimiento especial?</p>
        <h2>Hagámoslo realidad juntos.<br />De la idea a la instalación.</h2>
        <Link to="/contacto#formulario-contacto">Escribinos y coordinemos una visita <span>↗</span></Link>
      </section>
    </div>
  )
}
