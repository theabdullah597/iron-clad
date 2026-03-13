import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { Mail, Clock, CheckCircle, XCircle, ChevronRight, ArrowRight, MessageSquare } from 'lucide-react'
import { useGsapReveal, useGsapStagger, useHeroGsap } from '../hooks/useGsap'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

/* ─── EmailJS Configuration ────────────────────────────── */
const EMAILJS_SERVICE_ID = 'service_xl9dlwl'
const EMAILJS_TEMPLATE_ID = 'template_lnp2gdq'
const EMAILJS_PUBLIC_KEY = 'xy4xm5wGlHYEZ-NkU'
/* ─────────────────────────────────────────────────────── */

const MAP_CENTER = [51.5074, -0.1278]
const MAP_ZOOM = 11

const PROJECT_TYPES = ['Software Platform Development', 'System Integration', 'Technology Consultancy', 'Platform Architecture Review', 'Other Enquiry']
const TIMELINES = ['Immediate', 'Within 3 Months', 'Within 6 Months', 'Exploratory Discussion']

export default function Contact() {
    const formRef = useRef(null)
    const [form, setForm] = useState({ name: '', company: '', email: '', projectType: '', timeline: '', message: '' })
    const [status, setStatus] = useState(null)

    const heroRef = useHeroGsap()
    const formArea = useGsapReveal()
    const sidebarRef = useGsapStagger({ stagger: 0.12 })
    const mapRef = useGsapReveal({ delay: 0.1 })
    const ctaRef = useGsapReveal()

    const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

    const handleSubmit = async e => {
        e.preventDefault()
        setStatus('loading')
        try {
            await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, EMAILJS_PUBLIC_KEY)
            setStatus('success')
            setForm({ name: '', company: '', email: '', projectType: '', timeline: '', message: '' })
        } catch (err) {
            console.error('EmailJS error:', err)
            setStatus('error')
        }
    }

    return (
        <>
            <section className="hero">
                <div className="hero-bg">
                    {/* PLACEHOLDER: Insert your custom contact page background image here */}
                    <img src="/assets/contact-bg.jpg" alt="Contact Us Background" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div className="hero-grid-lines" />
                <div className="hero-overlay" />
                <div className="container hero-inner" ref={heroRef}>
                    <div className="hero-content">
                        <span className="eyebrow hero-eyebrow-anim"><span className="pulse-dot" />Contact Ironclad Systems</span>
                        <h1 className="hero-title hero-title-anim">
                            Discuss Your Platform
                            <span className="hero-title-accent">Engineering Requirements</span>
                        </h1>
                        <p className="hero-sub hero-sub-anim">
                            If your organisation is planning a software platform project, system integration, or
                            technology modernisation initiative, Ironclad Systems would be pleased to discuss your requirements.
                        </p>
                    </div>
                </div>
                <div className="hero-fade-bottom" />
            </section>

            {/* MAIN */}
            <section className="section section-dark">
                <div className="container">
                    <div className="split" style={{ alignItems: 'start' }}>

                        {/* ── FORM ── */}
                        <div ref={formArea}>
                            <span className="section-label">Send an Enquiry</span>
                            <h2 className="section-title">Get in Touch</h2>
                            <div className="divider" />
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.8', marginBottom: '2rem' }}>
                                Complete the form below. Our engineering team responds within two business days.
                            </p>

                            <form ref={formRef} onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                                <div className="form-grid">
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="name">Full Name *</label>
                                        <input id="name" name="name" type="text" className="form-input" placeholder="John Smith" value={form.name} onChange={handleChange} required />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="company">Company *</label>
                                        <input id="company" name="company" type="text" className="form-input" placeholder="Organisation Name" value={form.company} onChange={handleChange} required />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label" htmlFor="email">Email Address *</label>
                                    <input id="email" name="email" type="email" className="form-input" placeholder="you@organisation.com" value={form.email} onChange={handleChange} required />
                                </div>

                                <div className="form-grid">
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="projectType">Project Type</label>
                                        <select id="projectType" name="projectType" className="form-select" value={form.projectType} onChange={handleChange}>
                                            <option value="">Select type…</option>
                                            {PROJECT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="timeline">Timeline</label>
                                        <select id="timeline" name="timeline" className="form-select" value={form.timeline} onChange={handleChange}>
                                            <option value="">Select timeline…</option>
                                            {TIMELINES.map(t => <option key={t} value={t}>{t}</option>)}
                                        </select>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label" htmlFor="message">Message *</label>
                                    <textarea id="message" name="message" className="form-textarea" placeholder="Describe your technology requirements, project goals, or questions…" value={form.message} onChange={handleChange} required />
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-accent"
                                    disabled={status === 'loading'}
                                    style={{ opacity: status === 'loading' ? 0.65 : 1, cursor: status === 'loading' ? 'not-allowed' : 'pointer' }}
                                >
                                    {status === 'loading' ? 'Sending…' : <><MessageSquare size={16} /> Submit Enquiry</>}
                                </button>

                                {status === 'success' && (
                                    <div className="alert alert-success">
                                        <CheckCircle size={16} />
                                        Enquiry sent. We'll respond within two business days.
                                    </div>
                                )}
                                {status === 'error' && (
                                    <div className="alert alert-error">
                                        <XCircle size={16} />
                                        Send failed. Email us directly at{' '}
                                        <a href="mailto:contact@ironcladsystems.co.uk" style={{ color: 'var(--blue-light)' }}>
                                            contact@ironcladsystems.co.uk
                                        </a>
                                    </div>
                                )}
                            </form>
                        </div>

                        {/* ── SIDEBAR ── */}
                        <div ref={sidebarRef} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                            <div className="card">
                                <div className="card-icon-wrap"><Mail size={22} /></div>
                                <h3 className="card-title">Email Direct</h3>
                                <p className="card-text" style={{ marginBottom: '0.85rem' }}>
                                    Prefer to send an email directly? Our engineering team will respond within two business days.
                                </p>
                                <a href="mailto:contact@ironcladsystems.co.uk" className="link-arrow">
                                    contact@ironcladsystems.co.uk <ChevronRight size={16} />
                                </a>
                            </div>

                            <div className="card">
                                <div className="card-icon-wrap"><Clock size={22} /></div>
                                <h3 className="card-title">Response Commitment</h3>
                                <p className="card-text">
                                    Ironclad Systems aims to respond to all enquiries within two business days. For significant
                                    platform projects, we typically begin with an initial discussion to understand requirements.
                                </p>
                            </div>

                            <div className="card">
                                <h3 className="card-title" style={{ marginBottom: '1rem' }}>What to Expect</h3>
                                <div className="numbered-list">
                                    {['Initial response within 2 business days', 'Discovery call to understand your requirements', 'Technical assessment and approach document', 'Proposal with timeline and engagement details'].map((step, i) => (
                                        <div key={step} className="numbered-item">
                                            <div className="num-badge">{i + 1}</div>
                                            <p>{step}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* MAP */}
                    {/* <div ref={mapRef} style={{ marginTop: 'clamp(2.5rem,6vw,4rem)', height: '400px', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
                        <MapContainer center={MAP_CENTER} zoom={MAP_ZOOM} style={{ height: '100%', width: '100%' }} scrollWheelZoom={false}>
                            <TileLayer
                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            />
                            <Marker position={MAP_CENTER}>
                                <Popup><strong>Ironclad Systems</strong><br />contact@ironcladsystems.co.uk</Popup>
                            </Marker>
                        </MapContainer>
                    </div> */}
                </div>
            </section>

            <section className="cta-section">
                <div className="cta-grid-lines" />
                <div className="container">
                    <div ref={ctaRef} className="cta-content">
                        <span className="section-label" style={{ display: 'block', marginBottom: '0.5rem' }}>Reliable Technology</span>
                        <h2 className="section-title">Reliable Technology Platforms Begin With Structured Engineering</h2>
                        <p className="section-subtitle" style={{ margin: '1rem auto 2.25rem' }}>
                            If you are considering a new platform project, Ironclad Systems would be pleased to discuss your objectives.
                        </p>
                        <a href="mailto:contact@ironcladsystems.co.uk" className="btn btn-accent">
                            <Mail size={16} /> Email Us Directly
                        </a>
                    </div>
                </div>
            </section>
        </>
    )
}
