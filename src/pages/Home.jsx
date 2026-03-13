import { Link } from 'react-router-dom'
import {
    Code2, Cpu, Cloud, Zap, Globe, ArrowRight, ChevronRight,
    Layers, GitBranch, BarChart2, Settings2, Monitor, RefreshCw,
    Rocket, DatabaseZap, Activity
} from 'lucide-react'
import { useGsapReveal, useGsapStagger, useHeroGsap } from '../hooks/useGsap'

/* ──────────────────────────────────────────────────────── */
/*  DATA                                                     */
/* ──────────────────────────────────────────────────────── */
const capabilities = [
    {
        Icon: Code2,
        title: 'Software Development',
        text: 'Custom software platforms designed for reliability, performance, and long-term maintainability.',
        items: ['Operational dashboards', 'Workflow automation platforms', 'Internal business systems', 'Client portals', 'Data processing pipelines'],
    },
    {
        Icon: Layers,
        title: 'IT Consultancy',
        text: 'Strategic advisory and architectural guidance to help organisations modernise and stabilise their technology environments.',
        items: ['System architecture reviews', 'Cloud infrastructure design', 'Performance optimisation', 'System integration planning'],
    },
    {
        Icon: Settings2,
        title: 'Technology Services',
        text: 'Ongoing support and optimisation of deployed systems to ensure stability and performance.',
        items: ['System monitoring', 'Infrastructure management', 'Deployment pipelines', 'Performance optimisation'],
    },
]

const whatWeDo = [
    { Icon: Monitor, title: 'Platform Engineering', sub: 'Foundational system design & architecture' },
    { Icon: Globe, title: 'API Integrations', sub: 'Connecting services and third-party systems' },
    { Icon: Cloud, title: 'Cloud-Native Infrastructure', sub: 'Scalable, resilient cloud environments' },
    { Icon: Zap, title: 'Workflow Automation', sub: 'End-to-end process automation' },
    { Icon: Cpu, title: 'System Architecture', sub: 'Structured, maintainable system blueprints' },
]

const approaches = [
    { Icon: Layers, title: 'Architecture First', text: 'Systems are designed with long-term scalability and operational clarity from the very beginning — before any code is written.' },
    { Icon: Settings2, title: 'Practical Engineering', text: 'Technology solutions are built to support real operational environments rather than theoretical designs.' },
    { Icon: Activity, title: 'Operational Reliability', text: 'Platforms are engineered with monitoring, logging, and performance analysis built in from the start.' },
]

const engagements = [
    { Icon: Rocket, text: 'Building a new internal platform from the ground up' },
    { Icon: RefreshCw, text: 'Replacing legacy systems with modern architectures' },
    { Icon: GitBranch, text: 'Integrating multiple business tools into a unified system' },
    { Icon: Layers, text: 'Designing scalable backend infrastructure' },
    { Icon: Zap, text: 'Implementing automation across operational workflows' },
]

const archLayers = [
    { Icon: Globe, label: 'API Gateway' },
    { Icon: Settings2, label: 'Application Services' },
    { Icon: GitBranch, label: 'Integration Services' },
    { Icon: DatabaseZap, label: 'Data Storage' },
    { Icon: Cloud, label: 'Cloud Infrastructure' },
]

/* ──────────────────────────────────────────────────────── */
export default function Home() {
    const heroRef = useHeroGsap()
    const wdoRef = useGsapReveal()
    const wdoListRef = useGsapStagger({ stagger: 0.1 })
    const capRef = useGsapReveal()
    const capGrid = useGsapStagger({ stagger: 0.15 })
    const coreLeft = useGsapReveal()
    const coreRight = useGsapReveal({ delay: 0.2 })
    const appRef = useGsapReveal()
    const appGrid = useGsapStagger({ stagger: 0.13 })
    const engLeft = useGsapReveal()
    const engRight = useGsapStagger({ stagger: 0.09 })
    const ctaRef = useGsapReveal()

    return (
        <>
            {/* ════ HERO ════ */}
            <section className="hero">
                <div className="hero-bg">
                    {/* PLACEHOLDER: Insert your custom home background image here */}
                    <img src="/assets/bg.jpg" alt="Home Background" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div className="hero-grid-lines" />
                <div className="hero-overlay" />

                {/* Glow orbs */}
                <div style={{ position: 'absolute', right: '15%', top: '25%', width: '420px', height: '420px', background: 'radial-gradient(circle,rgba(27,86,210,0.22) 0%,transparent 70%)', pointerEvents: 'none', zIndex: 1 }} />
                <div style={{ position: 'absolute', right: '30%', bottom: '20%', width: '260px', height: '260px', background: 'radial-gradient(circle,rgba(67,149,255,0.12) 0%,transparent 70%)', pointerEvents: 'none', zIndex: 1 }} />

                <div className="container hero-inner" ref={heroRef}>
                    <div className="hero-content">
                        <span className="eyebrow hero-eyebrow-anim">
                            <span className="pulse-dot" />
                            Platform Engineering
                        </span>
                        <h1 className="hero-title hero-title-anim">
                            IRONCLAD SYSTEMS
                            <span className="hero-title-accent">Engineering Reliable Software Platforms</span>
                        </h1>
                        <p className="hero-sub hero-sub-anim">
                            We design and deliver robust software systems for organisations that need
                            reliability, scalability, and clarity in their digital infrastructure.
                        </p>
                        <div className="hero-actions">
                            <Link to="/ironclad-core" className="btn btn-primary hero-btn-anim">
                                Explore Ironclad Core <ArrowRight size={16} />
                            </Link>
                            <Link to="/contact" className="btn btn-accent hero-btn-anim">
                                Contact Us
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="hero-fade-bottom" />
            </section>

            {/* ════ WHAT WE DO ════ */}
            <section className="section section-dark">
                <div className="container">
                    <div className="split">
                        <div ref={wdoRef} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <div>
                                <span className="section-label">What We Do</span>
                                <h2 className="section-title">Structured Technology Environments Built to Last</h2>
                                <div className="divider" />
                                <p className="section-subtitle" style={{ marginBottom: '1.25rem' }}>
                                    Ironclad Systems specialises in designing, building, and maintaining modern software
                                    platforms that enable organisations to operate efficiently and securely.
                                </p>
                                <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', lineHeight: '1.8' }}>
                                    Our focus is not simply on writing software, but on building structured technology
                                    environments that remain stable and manageable over time.
                                </p>
                            </div>
                            <div ref={wdoListRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                                {whatWeDo.map(({ Icon, title, sub }) => (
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
                            <img src="/assets/what_we.jpg" alt="What We Do" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                    </div>
                </div>
            </section>

            {/* ════ CORE CAPABILITIES ════ */}
            <section className="section section-darker">
                <div className="container">
                    <div ref={capRef} style={{ textAlign: 'center', marginBottom: 'clamp(2rem,5vw,3.5rem)' }}>
                        <span className="section-label">Core Capabilities</span>
                        <h2 className="section-title">What We Deliver</h2>
                        <p className="section-subtitle" style={{ margin: '0 auto' }}>
                            Three core service areas covering the full spectrum of platform engineering requirements.
                        </p>
                    </div>
                    <div ref={capGrid} className="grid-3">
                        {capabilities.map(({ Icon, title, text, items }) => (
                            <div key={title} className="card">
                                <div className="card-icon-wrap">
                                    <Icon size={22} aria-hidden="true" />
                                </div>
                                <h3 className="card-title">{title}</h3>
                                <p className="card-text">{text}</p>
                                <ul className="card-list">
                                    {items.map(item => (
                                        <li key={item}>
                                            <ChevronRight size={14} aria-hidden="true" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ════ IRONCLAD CORE ════ */}
            <section className="section section-dark">
                <div className="container">
                    <div className="split">
                        <div ref={coreLeft}>
                            <span className="section-label">Ironclad Core</span>
                            <h2 className="section-title">The Engineering Framework Behind Every System We Build</h2>
                            <div className="divider" />
                            <p className="section-subtitle" style={{ marginBottom: '2rem' }}>
                                Ironclad Core is the internal platform architecture used by Ironclad Systems to design,
                                deploy, and operate reliable software systems — combining structured architecture,
                                automation tooling, and observability practices.
                            </p>
                            <Link to="/ironclad-core" className="btn btn-primary">
                                Explore Platform <ArrowRight size={16} />
                            </Link>
                        </div>
                        <div ref={coreRight}>
                            <div className="arch-box">
                                <div className="arch-header">Platform Architecture</div>
                                <div style={{ background: 'rgba(67,149,255,0.1)', border: '1px solid rgba(67,149,255,0.28)', borderRadius: 'var(--radius-sm)', padding: '0.7rem 1.2rem', textAlign: 'center', fontWeight: 600, color: 'var(--white)', fontSize: '0.875rem', marginBottom: '0.75rem', fontFamily: "'Space Grotesk',sans-serif" }}>
                                    Client Applications
                                </div>
                                <div className="arch-layers">
                                    {archLayers.map(({ Icon, label }) => (
                                        <div key={label} className="arch-layer">
                                            <Icon size={16} aria-hidden="true" />
                                            <span className="arch-layer-title">{label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ════ OUR APPROACH ════ */}
            <section className="section section-darker">
                <div className="container">
                    <div ref={appRef} style={{ textAlign: 'center', marginBottom: 'clamp(2rem,5vw,3.5rem)' }}>
                        <span className="section-label">Our Approach</span>
                        <h2 className="section-title">Disciplined Engineering, Clear Processes</h2>
                        <p className="section-subtitle" style={{ margin: '0 auto' }}>
                            We believe reliable systems come from disciplined engineering and clear processes.
                        </p>
                    </div>
                    <div ref={appGrid} className="grid-3">
                        {approaches.map(({ Icon, title, text }) => (
                            <div key={title} className="approach-card">
                                <div className="card-icon-wrap" style={{ marginBottom: '1.25rem' }}>
                                    <Icon size={22} aria-hidden="true" />
                                </div>
                                <h3 className="card-title" style={{ marginBottom: '0.7rem' }}>{title}</h3>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.75' }}>{text}</p>
                                <div className="approach-card-accent" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ════ TYPICAL ENGAGEMENTS ════ */}
            <section className="section section-dark">
                <div className="container">
                    <div className="split split-reverse">
                        <div ref={engLeft} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <div>
                                <span className="section-label">Typical Engagements</span>
                                <h2 className="section-title">Scenarios We Work In</h2>
                                <div className="divider" />
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: '1.8', marginBottom: '1.75rem' }}>
                                    Ironclad Systems typically works with organisations facing specific technology challenges
                                    that require structured engineering solutions and dependable delivery.
                                </p>
                                <Link to="/case-studies" className="link-arrow">
                                    View Case Studies <ChevronRight size={16} />
                                </Link>
                            </div>
                            <div ref={engRight} className="engagement-list">
                                {engagements.map(({ Icon, text }) => (
                                    <div key={text} className="engagement-item">
                                        <Icon size={18} aria-hidden="true" />
                                        <p>{text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="image-wrapper" style={{ borderRadius: 'var(--radius)', overflow: 'hidden', height: '100%', minHeight: '400px', position: 'relative', boxShadow: 'var(--shadow-md)' }}>
                            {/* PLACEHOLDER: Insert your custom image here */}
                            <img src="/assets/engage.jpg" alt="Typical Engagements" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                    </div>
                </div>
            </section>

            {/* ════ CTA ════ */}
            <section className="cta-section">
                <div className="cta-grid-lines" />
                <div className="container">
                    <div ref={ctaRef} className="cta-content">
                        <span className="section-label" style={{ display: 'block', marginBottom: '0.5rem' }}>Get Started</span>
                        <h2 className="section-title" style={{ fontSize: 'clamp(1.8rem,4vw,2.6rem)', marginBottom: '1rem' }}>
                            Ready to Strengthen Your Technology Foundation?
                        </h2>
                        <p className="section-subtitle" style={{ margin: '0 auto 2.5rem' }}>
                            Contact Ironclad Systems to discuss your platform engineering requirements.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <Link to="/contact" className="btn btn-accent">Contact Ironclad Systems</Link>
                            <Link to="/services" className="btn btn-outline">View Our Services</Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
