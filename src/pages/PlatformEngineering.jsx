import { Link } from 'react-router-dom'
import { Monitor, Server, Database, Globe, Cpu, Zap, Activity, Shield, ArrowRight, ChevronRight, GitBranch, Settings2, Cloud, BarChart2, RefreshCw } from 'lucide-react'
import { useGsapReveal, useGsapStagger, useHeroGsap } from '../hooks/useGsap'

const layers = [
    { Icon: Monitor, title: 'Client Layer', desc: 'Applications and interfaces used by users and operational teams.', examples: ['Web applications', 'Mobile interfaces', 'Operational dashboards'] },
    { Icon: Globe, title: 'API Gateway', desc: 'Manages communication between external applications and internal services.', examples: ['Request routing', 'Authentication', 'Rate limiting', 'Service orchestration'] },
    { Icon: Settings2, title: 'Application Services', desc: 'Contains the core logic of the platform.', examples: ['Workflow processing', 'Business logic', 'Automation services', 'Integration services'] },
    { Icon: Database, title: 'Data Layer', desc: 'Manages persistent storage and data processing.', examples: ['Relational databases', 'Data pipelines', 'Event streams', 'Analytics storage'] },
]

const projects = [
    { Icon: RefreshCw, title: 'Platform Modernisation', text: 'Replacing legacy software systems with maintainable modern architectures.' },
    { Icon: GitBranch, title: 'System Integration', text: 'Connecting multiple business systems into a unified platform.' },
    { Icon: Zap, title: 'Workflow Automation', text: 'Designing systems that automate operational processes and data flows end-to-end.' },
    { Icon: BarChart2, title: 'Data Platforms', text: 'Building structured systems for data processing, storage, and reporting.' },
]

export default function PlatformEngineering() {
    const heroRef = useHeroGsap()
    const introLeft = useGsapReveal()
    const introRight = useGsapStagger({ stagger: 0.1 })
    const archRef = useGsapReveal()
    const archGrid = useGsapStagger({ stagger: 0.13 })
    const autoRef = useGsapReveal()
    const autoGrid = useGsapStagger({ stagger: 0.15 })
    const projRef = useGsapReveal()
    const projGrid = useGsapStagger({ stagger: 0.1 })
    const ctaRef = useGsapReveal()

    return (
        <>
            <section className="hero">
                <div className="hero-bg">
                    {/* PLACEHOLDER: Insert your custom platform background image here */}
                    <img src="/assets/platform-bg.jpg" alt="Platform Engineering Background" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div className="hero-grid-lines" />
                <div className="hero-overlay" />
                <div className="container hero-inner" ref={heroRef}>
                    <div className="hero-content">
                        <span className="eyebrow hero-eyebrow-anim"><span className="pulse-dot" />Platform Engineering</span>
                        <h1 className="hero-title hero-title-anim">
                            Platform Engineering
                            <span className="hero-title-accent">for Reliable Operations</span>
                        </h1>
                        <p className="hero-sub hero-sub-anim">
                            Modern organisations depend on software platforms that operate reliably at scale.
                            Ironclad Systems designs and builds systems that support operational clarity and long-term maintainability.
                        </p>
                        <div className="hero-actions">
                            <Link to="/contact" className="btn btn-primary hero-btn-anim">Discuss Your Project <ArrowRight size={16} /></Link>
                            <Link to="/ironclad-core" className="btn btn-outline hero-btn-anim">Explore Platform</Link>
                        </div>
                    </div>
                </div>
                <div className="hero-fade-bottom" />
            </section>

            {/* WHAT IS PLATFORM ENGINEERING */}
            <section className="section section-dark">
                <div className="container">
                    <div className="split split-reverse">
                        <div ref={introLeft} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <div>
                                <span className="section-label">Foundation</span>
                                <h2 className="section-title">What Is Platform Engineering?</h2>
                                <div className="divider" />
                                <p className="section-subtitle" style={{ marginBottom: '1.25rem' }}>
                                    Platform engineering focuses on designing the foundational technology systems that
                                    support applications and digital services — creating structured environments for efficiency.
                                </p>
                                <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', lineHeight: '1.8' }}>
                                    Rather than building isolated software tools, platform engineering creates structured
                                    environments where applications, services, and data systems can operate together efficiently.
                                </p>
                            </div>
                            <div ref={introRight} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                                {[
                                    [Monitor, 'Reliability', 'Systems that behave predictably under real operational conditions'],
                                    [Cpu, 'Scalability', 'Architectures designed to grow with organisational demands'],
                                    [Activity, 'Observability', 'Full visibility into system performance and behaviour'],
                                    [Settings2, 'Maintainability', 'Code and infrastructure that teams can understand and evolve'],
                                ].map(([Icon, title, sub]) => (
                                    <div key={title} className="info-row">
                                        <Icon size={20} aria-hidden="true" />
                                        <div>
                                            <div className="info-row-title">{title}</div>
                                            <div className="info-row-sub">{sub}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="image-wrapper" style={{ borderRadius: 'var(--radius)', overflow: 'hidden', height: '100%', minHeight: '400px', position: 'relative', boxShadow: 'var(--shadow-md)' }}>
                            {/* PLACEHOLDER: Insert your custom image here */}
                            <img src="/assets/foundation.jpg" alt="Platform Engineering" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                    </div>
                </div>
            </section>

            {/* ARCHITECTURE LAYERS */}
            <section className="section section-darker">
                <div className="container">
                    <div ref={archRef} style={{ marginBottom: 'clamp(2rem,5vw,3rem)' }}>
                        <span className="section-label">Architecture</span>
                        <h2 className="section-title">Platform Architecture Layers</h2>
                        <p className="section-subtitle">
                            Ironclad Systems designs layered software architectures that separate system responsibilities and simplify operational management.
                        </p>
                    </div>
                    <div ref={archGrid} className="grid-2">
                        {layers.map(({ Icon, title, desc, examples }) => (
                            <div key={title} className="card">
                                <div className="card-icon-wrap"><Icon size={22} aria-hidden="true" /></div>
                                <h3 className="card-title">{title}</h3>
                                <p className="card-text" style={{ marginBottom: '1rem' }}>{desc}</p>
                                <ul className="card-list">
                                    {examples.map(ex => <li key={ex}><ChevronRight size={14} />{ex}</li>)}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* AUTOMATION & OBSERVABILITY */}
            <section className="section section-dark">
                <div className="container">
                    <div ref={autoRef} style={{ marginBottom: 'clamp(2rem,5vw,3rem)' }}>
                        <span className="section-label">Engineering Practices</span>
                        <h2 className="section-title">Automation & Observability</h2>
                    </div>
                    <div ref={autoGrid} className="grid-2">
                        {[
                            { Icon: Zap, title: 'Automation & Deployment', desc: 'Modern deployment practices allow systems to evolve safely and efficiently.', items: ['Automated build pipelines', 'Continuous integration', 'Automated testing', 'Controlled production deployments'] },
                            { Icon: Activity, title: 'Observability', desc: 'Reliable platforms require visibility into how systems behave in production.', items: ['System metrics & monitoring', 'Performance analysis', 'Application logging', 'Alerting systems'] },
                        ].map(({ Icon, title, desc, items }) => (
                            <div key={title} className="card">
                                <div className="card-icon-wrap"><Icon size={22} aria-hidden="true" /></div>
                                <h3 className="card-title">{title}</h3>
                                <p className="card-text" style={{ marginBottom: '1rem' }}>{desc}</p>
                                <ul className="feature-list">
                                    {items.map(i => <li key={i}><ChevronRight size={14} />{i}</li>)}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* TYPICAL PROJECTS */}
            <section className="section section-darker">
                <div className="container">
                    <div ref={projRef} style={{ textAlign: 'center', marginBottom: 'clamp(2rem,5vw,3.5rem)' }}>
                        <span className="section-label">Typical Projects</span>
                        <h2 className="section-title">Common Platform Scenarios</h2>
                    </div>
                    <div ref={projGrid} className="grid-4">
                        {projects.map(({ Icon, title, text }) => (
                            <div key={title} className="card" style={{ textAlign: 'center', padding: '2rem 1.5rem' }}>
                                <div className="card-icon-wrap" style={{ margin: '0 auto 1.25rem' }}><Icon size={22} /></div>
                                <h3 className="card-title">{title}</h3>
                                <p className="card-text">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="cta-section">
                <div className="cta-grid-lines" />
                <div className="container">
                    <div ref={ctaRef} className="cta-content">
                        <span className="section-label" style={{ display: 'block', marginBottom: '0.5rem' }}>Start Your Project</span>
                        <h2 className="section-title">Reliable Platforms Begin With Structured Engineering</h2>
                        <p className="section-subtitle" style={{ margin: '1rem auto 2.5rem' }}>
                            Ironclad Systems helps organisations build technology foundations that remain dependable as systems grow.
                        </p>
                        <Link to="/contact" className="btn btn-accent">Contact Ironclad Systems</Link>
                    </div>
                </div>
            </section>
        </>
    )
}
