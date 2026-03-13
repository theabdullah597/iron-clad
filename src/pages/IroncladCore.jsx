import { Link } from 'react-router-dom'
import { Layers, Rocket, Activity, GitBranch, Database, Globe, Settings2, Cloud, Server, Cpu, ChevronRight, ArrowRight } from 'lucide-react'
import { useGsapReveal, useGsapStagger, useHeroGsap } from '../hooks/useGsap'

const components = [
    { Icon: Layers, title: 'Platform Architecture Layer', desc: 'Defines the structural blueprint for software platforms ensuring they remain structured and maintainable as they evolve.', items: ['Service architecture patterns', 'API design standards', 'System integration frameworks', 'Scalable database architectures'] },
    { Icon: Rocket, title: 'Automation & Deployment', desc: 'Incorporates automation principles that simplify system deployment and management, reducing operational complexity.', items: ['Automated deployment pipelines', 'Infrastructure provisioning', 'Configuration management', 'Release management workflows'] },
    { Icon: Activity, title: 'Observability & Monitoring', desc: 'Integrates observability principles enabling engineering teams to quickly identify and resolve issues.', items: ['System metrics', 'Logging frameworks', 'Alerting mechanisms', 'Operational dashboards'] },
    { Icon: GitBranch, title: 'Integration Framework', desc: 'Modern platforms rarely operate in isolation. Ironclad Core supports seamless integration with external and internal services.', items: ['Third-party API integrations', 'Payment and data systems', 'Internal service communication', 'Event-driven architecture'] },
]

const benefits = [
    [Cpu, 'Improved system reliability'],
    [Rocket, 'Faster development cycles'],
    [Settings2, 'Consistent engineering practices'],
    [ChevronRight, 'Easier long-term maintenance'],
    [Activity, 'Built-in observability'],
    [Layers, 'Structured security practices'],
]

const archLayers = [
    { Icon: Globe, label: 'API Gateway' },
    { Icon: Settings2, label: 'Application Services' },
    { Icon: GitBranch, label: 'Integration Services' },
    { Icon: Database, label: 'Data Storage' },
    { Icon: Cloud, label: 'Cloud Infrastructure' },
]

export default function IroncladCore() {
    const heroRef = useHeroGsap()
    const ovLeft = useGsapReveal()
    const ovRight = useGsapReveal({ delay: 0.2 })
    const compRef = useGsapReveal()
    const compGrid = useGsapStagger({ stagger: 0.13 })
    const benLeft = useGsapReveal()
    const benRight = useGsapStagger({ stagger: 0.1 })
    const ctaRef = useGsapReveal()

    return (
        <>
            <section className="hero">
                <div className="hero-bg">
                    {/* PLACEHOLDER: Insert your custom architecture background image here */}
                    <img src="/assets/core.jpg" alt="Ironclad Core Background" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div className="hero-grid-lines" />
                <div className="hero-overlay" />
                <div className="container hero-inner" ref={heroRef}>
                    <div className="hero-content">
                        <span className="eyebrow hero-eyebrow-anim"><span className="pulse-dot" />Internal Engineering Framework</span>
                        <h1 className="hero-title hero-title-anim">
                            Ironclad Core
                            <span className="hero-title-accent">The Platform Behind Every System</span>
                        </h1>
                        <p className="hero-sub hero-sub-anim">
                            Ironclad Core is the engineering framework used by Ironclad Systems to build modern
                            software platforms — combining structured architecture, deployment automation, and
                            operational monitoring.
                        </p>
                        <div className="hero-actions">
                            <Link to="/contact" className="btn btn-primary hero-btn-anim">Discuss Your Project <ArrowRight size={16} /></Link>
                            <Link to="/platform-engineering" className="btn btn-outline hero-btn-anim">Platform Engineering</Link>
                        </div>
                    </div>
                </div>
                <div className="hero-fade-bottom" />
            </section>

            {/* OVERVIEW */}
            <section className="section section-dark">
                <div className="container">
                    <div className="split">
                        <div ref={ovLeft}>
                            <span className="section-label">Platform Overview</span>
                            <h2 className="section-title">A Structured Foundation for Reliable Software</h2>
                            <div className="divider" />
                            <p className="section-subtitle" style={{ marginBottom: '1.25rem' }}>
                                Ironclad Core provides a structured foundation for building scalable systems that prioritise
                                operational clarity, performance, and maintainability.
                            </p>
                            <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', lineHeight: '1.8' }}>
                                It combines modern software architecture practices with automation, monitoring, and
                                integration capabilities to ensure systems operate predictably under real operational demands.
                            </p>
                        </div>
                        <div ref={ovRight}>
                            <div className="arch-box">
                                <div className="arch-header">Ironclad Core Layers</div>
                                <div style={{ background: 'rgba(67,149,255,0.1)', border: '1px solid rgba(67,149,255,0.3)', borderRadius: 'var(--radius-sm)', padding: '0.7rem 1.2rem', textAlign: 'center', fontWeight: 600, color: 'var(--white)', fontSize: '0.875rem', marginBottom: '0.75rem', fontFamily: "'Space Grotesk',sans-serif" }}>
                                    Client Applications
                                </div>
                                <div className="arch-layers">
                                    {archLayers.map(({ Icon, label }) => (
                                        <div key={label} className="arch-layer">
                                            <Icon size={16} />
                                            <span className="arch-layer-title">{label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* KEY COMPONENTS */}
            <section className="section section-darker">
                <div className="container">
                    <div ref={compRef} style={{ textAlign: 'center', marginBottom: 'clamp(2rem,5vw,3.5rem)' }}>
                        <span className="section-label">Key Components</span>
                        <h2 className="section-title">What Ironclad Core Includes</h2>
                        <p className="section-subtitle" style={{ margin: '0 auto' }}>
                            Four core components working together to deliver reliable, observable, and integrated software systems.
                        </p>
                    </div>
                    <div ref={compGrid} className="grid-2">
                        {components.map(({ Icon, title, desc, items }) => (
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

            {/* BENEFITS */}
            <section className="section section-dark">
                <div className="container">
                    <div className="split">
                        <div ref={benLeft}>
                            <span className="section-label">Benefits</span>
                            <h2 className="section-title">What Organisations Gain</h2>
                            <div className="divider" />
                            <p className="section-subtitle" style={{ marginBottom: '2rem' }}>
                                Organisations using systems built on Ironclad Core benefit from a consistent engineering
                                foundation that supports long-term operational stability.
                            </p>
                            <Link to="/contact" className="btn btn-primary">Start a Conversation <ArrowRight size={16} /></Link>
                        </div>
                        <div ref={benRight} className="grid-2" style={{ gap: '1rem', alignContent: 'start' }}>
                            {benefits.map(([Icon, label]) => (
                                <div key={label} className="card" style={{ textAlign: 'center', padding: '1.5rem 1rem' }}>
                                    <div className="card-icon-wrap" style={{ margin: '0 auto 0.75rem' }}><Icon size={20} /></div>
                                    <p style={{ color: 'var(--text-primary)', fontSize: '0.82rem', fontWeight: 500, lineHeight: '1.45' }}>{label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="cta-section">
                <div className="cta-grid-lines" />
                <div className="container">
                    <div ref={ctaRef} className="cta-content">
                        <span className="section-label" style={{ display: 'block', marginBottom: '0.5rem' }}>Ironclad Core</span>
                        <h2 className="section-title">Ready to Build on a Reliable Foundation?</h2>
                        <p className="section-subtitle" style={{ margin: '1rem auto 2.5rem' }}>
                            Contact Ironclad Systems to discuss how Ironclad Core can support your platform engineering requirements.
                        </p>
                        <Link to="/contact" className="btn btn-accent">Contact Ironclad Systems</Link>
                    </div>
                </div>
            </section>
        </>
    )
}
