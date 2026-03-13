import { Link } from 'react-router-dom'
import { Code2, Layers, Settings2, Zap, ArrowRight, ChevronRight, Activity, Server } from 'lucide-react'
import { useGsapReveal, useGsapStagger, useHeroGsap } from '../hooks/useGsap'

const services = [
    {
        Icon: Code2,
        num: '01',
        title: 'Software Development',
        desc: 'Design and development of custom software platforms tailored to the operational requirements of organisations. Each platform is designed with long-term maintainability and scalability in mind.',
        deliverables: ['Web platforms & portals', 'Operational dashboards', 'Backend services & APIs', 'Integration services', 'Automation systems'],
    },
    {
        Icon: Layers,
        num: '02',
        title: 'IT Consultancy',
        desc: 'Strategic technical guidance for organisations planning significant technology changes. Our goal is to help organisations build technology foundations that remain reliable over time.',
        deliverables: ['Architecture assessments', 'Platform redesign planning', 'System integration design', 'Infrastructure strategy', 'Performance reviews'],
    },
    {
        Icon: Settings2,
        num: '03',
        title: 'Technology Support',
        desc: 'Ongoing operational support for deployed platforms to ensure stability and performance as systems evolve in production environments.',
        deliverables: ['Monitoring & incident response', 'Infrastructure optimisation', 'Deployment management', 'Performance tuning', 'System optimisation'],
    },
]

function ServiceSection({ Icon, num, title, desc, deliverables, isEven }) {
    const sRef = useGsapReveal()
    const dRef = useGsapStagger({ stagger: 0.08 })
    return (
        <section className={`section ${isEven ? 'section-dark' : 'section-darker'}`}>
            <div className="container">
                <div className="split" style={{ gap: 'clamp(2rem,5vw,5rem)' }}>
                    {/* Content */}
                    <div ref={sRef} style={{ order: isEven ? 0 : 1 }}>
                        <span className="section-label">Service {num}</span>
                        <div className="card-icon-wrap" style={{ width: '60px', height: '60px', marginBottom: '1.25rem' }}>
                            <Icon size={26} aria-hidden="true" />
                        </div>
                        <h2 className="section-title">{title}</h2>
                        <div className="divider" />
                        <p className="section-subtitle" style={{ marginBottom: '2rem' }}>{desc}</p>
                        <Link to="/contact" className="btn btn-primary">
                            Enquire About This Service <ArrowRight size={16} />
                        </Link>
                    </div>

                    {/* Deliverables panel */}
                    <div ref={dRef} style={{ order: isEven ? 1 : 0 }}>
                        <div className="card" style={{ padding: '2rem' }}>
                            <span className="section-label" style={{ marginBottom: '1.1rem', display: 'block' }}>Deliverables</span>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                                {deliverables.map(d => (
                                    <div key={d} className="info-row">
                                        <ChevronRight size={18} aria-hidden="true" />
                                        <span style={{ color: 'var(--text-primary)', fontSize: '0.9rem' }}>{d}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default function Services() {
    const heroRef = useHeroGsap()
    const ctaRef = useGsapReveal()

    return (
        <>
            <section className="hero">
                <div className="hero-bg">
                    {/* PLACEHOLDER: Insert your custom services background image here */}
                    <img src="/assets/bg.jpg" alt="Services Background" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div className="hero-grid-lines" />
                <div className="hero-overlay" />
                <div className="container hero-inner" ref={heroRef}>
                    <div className="hero-content">
                        <span className="eyebrow hero-eyebrow-anim"><span className="pulse-dot" />Our Services</span>
                        <h1 className="hero-title hero-title-anim">
                            Engineering Services
                            <span className="hero-title-accent">Across the Full Technology Stack</span>
                        </h1>
                        <p className="hero-sub hero-sub-anim">
                            From custom software development to strategic IT consultancy and ongoing platform
                            support — Ironclad Systems delivers engineering services that support real operational demands.
                        </p>
                        <div className="hero-actions">
                            <Link to="/contact" className="btn btn-primary hero-btn-anim">Discuss Requirements <ArrowRight size={16} /></Link>
                            <Link to="/case-studies" className="btn btn-outline hero-btn-anim">View Case Studies</Link>
                        </div>
                    </div>
                </div>
                <div className="hero-fade-bottom" />
            </section>

            {services.map((service, idx) => (
                <ServiceSection key={service.title} {...service} isEven={idx % 2 === 0} />
            ))}

            <section className="cta-section">
                <div className="cta-grid-lines" />
                <div className="container">
                    <div ref={ctaRef} className="cta-content">
                        <span className="section-label" style={{ display: 'block', marginBottom: '0.5rem' }}>Get in Touch</span>
                        <h2 className="section-title">Discuss Your Technology Requirements</h2>
                        <p className="section-subtitle" style={{ margin: '1rem auto 2.5rem' }}>
                            Ironclad Systems works with organisations that require dependable technology foundations.
                        </p>
                        <div className="hero-actions" style={{ justifyContent: 'center' }}>
                            <Link to="/contact" className="btn btn-accent">Contact Ironclad Systems</Link>
                            <Link to="/about" className="btn btn-outline">About Us</Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
