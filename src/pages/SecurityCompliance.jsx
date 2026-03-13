import { Link } from 'react-router-dom'
import { ShieldCheck, Lock, Activity, Server, FileText, Cpu, ChevronRight, ArrowRight } from 'lucide-react'
import { useGsapReveal, useGsapStagger, useHeroGsap } from '../hooks/useGsap'

const practices = [
    { Icon: Lock, title: 'Access Control', desc: 'Systems implement structured access control mechanisms to restrict system access appropriately.', items: ['Role-based access control', 'Authentication frameworks', 'Session management', 'Secure credential storage'] },
    { Icon: Activity, title: 'Monitoring & Observability', desc: 'Operational monitoring provides full visibility into system behaviour and allows issues to be identified quickly.', items: ['System metrics collection', 'Application logging', 'Automated alerting', 'Operational dashboards'] },
    { Icon: Server, title: 'Infrastructure Management', desc: 'Structured environment separation ensures system stability and consistent behaviour across all deployment stages.', items: ['Development environments', 'Testing environments', 'Staging environments', 'Production environments'] },
    { Icon: FileText, title: 'Documentation & Procedures', desc: 'Clear documentation and operational procedures support reliable system management and long-term maintainability.', items: ['System architecture docs', 'Deployment procedures', 'Operational workflows', 'Incident response guidance'] },
]

export default function SecurityCompliance() {
    const heroRef = useHeroGsap()
    const introLeft = useGsapReveal()
    const introRight = useGsapReveal({ delay: 0.18 })
    const pracRef = useGsapReveal()
    const pracGrid = useGsapStagger({ stagger: 0.12 })
    const respRef = useGsapReveal()
    const ctaRef = useGsapReveal()

    return (
        <>
            <section className="hero">
                <div className="hero-bg">
                    {/* PLACEHOLDER: Insert your custom security/compliance background image here */}
                    <img src="/assets/security.jpg" alt="Security Background" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div className="hero-grid-lines" />
                <div className="hero-overlay" />
                <div className="container hero-inner" ref={heroRef}>
                    <div className="hero-content">
                        <span className="eyebrow hero-eyebrow-anim"><span className="pulse-dot" />Security & Compliance</span>
                        <h1 className="hero-title hero-title-anim">
                            Building Software Systems
                            <span className="hero-title-accent">With Security in Mind</span>
                        </h1>
                        <p className="hero-sub hero-sub-anim">
                            Ironclad Systems incorporates security considerations throughout the software engineering
                            lifecycle — ensuring systems are designed with structured access control, monitoring, and
                            operational safeguards.
                        </p>
                        <div className="hero-actions">
                            <Link to="/contact" className="btn btn-primary hero-btn-anim">Discuss Requirements <ArrowRight size={16} /></Link>
                            <Link to="/platform-engineering" className="btn btn-outline hero-btn-anim">Platform Engineering</Link>
                        </div>
                    </div>
                </div>
                <div className="hero-fade-bottom" />
            </section>

            {/* INTRO */}
            <section className="section section-dark">
                <div className="container">
                    <div className="split">
                        <div ref={introLeft}>
                            <span className="section-label">Engineering Approach</span>
                            <h2 className="section-title">Security Built Into Every System</h2>
                            <div className="divider" />
                            <p className="section-subtitle" style={{ marginBottom: '1.25rem' }}>
                                While Ironclad Systems is not positioned as a cybersecurity firm, security
                                considerations form part of all system design. Engineering practices incorporate
                                security from the start.
                            </p>
                            <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', lineHeight: '1.8' }}>
                                Security considerations are integrated during architecture design and throughout the
                                development process, ensuring systems operate reliably and securely in real-world environments.
                            </p>
                        </div>
                        <div ref={introRight}>
                            <div className="card" style={{ padding: '2rem' }}>
                                <div className="card-icon-wrap" style={{ marginBottom: '1.25rem' }}><ShieldCheck size={22} /></div>
                                <span className="section-label" style={{ marginBottom: '1rem', display: 'block' }}>Engineering Practices Include</span>
                                <ul className="feature-list">
                                    {['Secure coding standards', 'Structured authentication frameworks', 'Controlled access management', 'Environment separation (dev/prod)', 'Regular system monitoring', 'Audit-friendly documentation'].map(p => (
                                        <li key={p}><ChevronRight size={14} />{p}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* PRACTICE CARDS */}
            <section className="section section-darker">
                <div className="container">
                    <div ref={pracRef} style={{ textAlign: 'center', marginBottom: 'clamp(2rem,5vw,3.5rem)' }}>
                        <span className="section-label">Security Practices</span>
                        <h2 className="section-title">How We Incorporate Security</h2>
                    </div>
                    <div ref={pracGrid} className="grid-2">
                        {practices.map(({ Icon, title, desc, items }) => (
                            <div key={title} className="card">
                                <div className="card-icon-wrap"><Icon size={22} /></div>
                                <h3 className="card-title">{title}</h3>
                                <p className="card-text" style={{ marginBottom: '1rem' }}>{desc}</p>
                                <ul className="card-list">
                                    {items.map(item => <li key={item}><ChevronRight size={14} />{item}</li>)}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* RESPONSIBLE TECH */}
            <section className="section section-dark">
                <div className="container">
                    <div ref={respRef} style={{ maxWidth: '740px', margin: '0 auto', textAlign: 'center' }}>
                        <span className="section-label">Our Philosophy</span>
                        <h2 className="section-title">Responsible Technology Practices</h2>
                        <div className="divider" style={{ margin: '1rem auto 1.5rem' }} />
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.85', marginBottom: '2rem' }}>
                            Ironclad Systems prioritises responsible engineering practices that support reliable and
                            predictable system behaviour. Our approach emphasises disciplined engineering processes,
                            structured system design, and operational transparency.
                        </p>
                        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                            {['Disciplined processes', 'Structured design', 'Operational transparency'].map(item => (
                                <span key={item} className="badge"><ShieldCheck size={12} />{item}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="cta-section">
                <div className="cta-grid-lines" />
                <div className="container">
                    <div ref={ctaRef} className="cta-content">
                        <span className="section-label" style={{ display: 'block', marginBottom: '0.5rem' }}>Contact Us</span>
                        <h2 className="section-title">Secure and Reliable Systems Begin With Careful Architecture</h2>
                        <p className="section-subtitle" style={{ margin: '1rem auto 2.5rem' }}>
                            Ironclad Systems designs platforms that support operational stability and long-term maintainability.
                        </p>
                        <Link to="/contact" className="btn btn-accent">Contact Ironclad Systems</Link>
                    </div>
                </div>
            </section>
        </>
    )
}
