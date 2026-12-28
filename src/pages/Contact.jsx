import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import MercadoQuoteFinder from '../components/MercadoQuoteFinder'
import { createLead } from '../lib/api'
import { createWhatsAppLink } from '../utils/whatsapp'
import './InfoPage.css'

export default function Contact() {
  const location = useLocation()
  const whatsappLink = createWhatsAppLink({ intent: 'consulta', source: 'pagina-contacto' })
  const [form, setForm] = useState(() => ({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: location.state?.prefillSubject || 'Construcción en hierro, madera y vidrio / Estructura metálica',
    message: location.state?.prefillMessage || '',
  }))
  const [sending, setSending] = useState(false)
  const [feedback, setFeedback] = useState({ type: '', message: '' })

  useEffect(() => {
    if (!location.state?.prefillSubject && !location.state?.prefillMessage) return
    setForm((previous) => ({
      ...previous,
      subject: location.state.prefillSubject || previous.subject,
      message: location.state.prefillMessage || previous.message,
    }))
  }, [location.state])

  useEffect(() => {
    if (location.hash !== '#formulario-contacto') return
    const frame = window.requestAnimationFrame(() => {
      document.getElementById('formulario-contacto')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [location.hash])

  function handleChange(event) {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (sending) return
    setSending(true)
    setFeedback({ type: '', message: '' })
    try {
      await createLead({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        company: form.company.trim() || 'Cliente particular',
        zone: 'Uruguay',
        plan: 'pro',
        source: 'pagina-contacto',
        projectType: form.subject,
        message: `Motivo: ${form.subject}\n\n${form.message.trim()}`,
      })
      setForm({ name: '', email: '', phone: '', company: '', subject: 'Construcción en hierro, madera y vidrio / Estructura metálica', message: '' })
      setFeedback({ type: 'success', message: 'Gracias. Recibimos tu consulta y te responderemos a la brevedad.' })
    } catch (error) {
      setFeedback({ type: 'error', message: error.message || 'No pudimos enviar la consulta. Intentá nuevamente.' })
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="info-page">
      <MercadoQuoteFinder />
      <section className="info-page-card contact-card">
        <div className="contact-intro">
          <p className="info-page-kicker">Cotizar & Contáctenos</p>
          <h1>Cotizá tu construcción en hierro, madera, vidrio o estructura metálica.</h1>
          <p>Escribinos para cotizar construcción en hierro, madera y vidrio, estructuras metálicas, obra tradicional, reformas integrales o implementar nuestra plataforma OxI de IA y control de costos.</p>
          <div className="info-page-actions">
            <a href="mailto:contacto@mercadobra.com">contacto@mercadobra.com</a>
            <a href={whatsappLink} target="_blank" rel="noreferrer">+598 98 046 990 · Uruguay</a>
          </div>
        </div>
        <form className="contact-form" id="formulario-contacto" onSubmit={handleSubmit}>
          <div className="contact-form-heading"><span>Tu consulta</span><h2>Armemos un enfoque técnico y de costos.</h2></div>
          <div className="contact-form-grid">
            <label><span>Nombre *</span><input name="name" value={form.name} onChange={handleChange} required autoComplete="name" /></label>
            <label><span>Email *</span><input type="email" name="email" value={form.email} onChange={handleChange} required autoComplete="email" /></label>
            <label><span>Teléfono / WhatsApp *</span><input type="tel" name="phone" value={form.phone} onChange={handleChange} required autoComplete="tel" /></label>
            <label><span>Empresa / Estudio <small>(opcional)</small></span><input name="company" value={form.company} onChange={handleChange} autoComplete="organization" /></label>
            <label className="is-wide"><span>Tipo de proyecto</span><select name="subject" value={form.subject} onChange={handleChange}><option>Construcción en hierro, madera y vidrio / Estructura metálica</option><option>Desarrollo / Obra nueva</option><option>Reforma integral</option><option>Estructura o sistema mixto</option><option>Tecnología OxI Pro para empresas</option><option>Optimización de costos / Presupuesto</option><option>Otro</option></select></label>
            <label className="is-wide"><span>Detalles de la obra *</span><textarea name="message" value={form.message} onChange={handleChange} required rows="6" placeholder="Contanos qué querés construir (estructura metálica, hierro, madera y vidrio, obra tradicional o reforma), ubicación, si ya tenés planos o cualquier detalle útil…" /></label>
          </div>
          {feedback.message && <p className={`contact-form-feedback is-${feedback.type}`} role="status">{feedback.message}</p>}
          <button type="submit" disabled={sending}>{sending ? 'Enviando…' : 'Enviar consulta'}</button>
        </form>
      </section>
    </div>
  )
}
