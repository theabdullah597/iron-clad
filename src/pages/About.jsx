import { Link } from 'react-router-dom'
import { Layers, Settings2, Activity, Cpu, BarChart2, GitBranch, ArrowRight, ChevronRight } from 'lucide-react'
import { useGsapReveal, useGsapStagger, useHeroGsap } from '../hooks/useGsap'

const values = [
    { Icon: Cpu, title: 'Clarity', text: 'Systems should be understandable and maintainable by engineering teams throughout their lifecycle.' },
    { Icon: Activity, title: 'Reliability', text: 'Software platforms must behave predictably and support real operational demands under varied conditions.' },
    { Icon: Settings2, title: 'Practical Engineering', text: 'Technology should serve operational needs rather than theoretical ideals.' },
    { Icon: Layers, title: 'Long-Term Thinking', text: 'Systems should be designed with long-term sustainability and adaptability in mind from the beginning.' },
]

const research = [
    { Icon: Layers, title: 'Platform Architecture Patterns', text: 'Researching optimal structures for building scalable, resilient software platforms.' },
    { Icon: Activity, title: 'Distributed System Reliability', text: 'Investigating practices that improve reliability in distributed and cloud-native systems.' },
    { Icon: BarChart2, title: 'Observability Frameworks', text: 'Developing approaches to make system behaviour transparent and actionable.' },
    { Icon: GitBranch, title: 'Operational Automation', text: 'Exploring automation techniques that reduce operational overhead and improve consistency.' },
]

export default function About() {
    const heroRef = useHeroGsap()
    const focLeft = useGsapReveal()
    const focRight = useGsapStagger({ stagger: 0.1 })
    const valRef = useGsapReveal()
    const valGrid = useGsapStagger({ stagger: 0.12 })
    const coreRef = useGsapReveal()
    const resRef = useGsapReveal()
    const resGrid = useGsapStagger({ stagger: 0.12 })
    const ctaRef = useGsapReveal()

    return (
        <>
            <section className="hero">
                <div className="hero-bg">
                    {/* PLACEHOLDER: Insert your custom about page background image here */}
                    <img src="/assets/about.jpg" alt="About Us Background" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div className="hero-grid-lines" />
                <div className="hero-overlay" />
                <div className="container hero-inner" ref={heroRef}>
                    <div className="hero-content">
                        <span className="eyebrow hero-eyebrow-anim"><span className="pulse-dot" />About Ironclad Systems</span>
                        <h1 className="hero-title hero-title-anim">
                            Engineering Reliable
                            <span className="hero-title-accent">Software Platforms</span>
                        </h1>
                        <p className="hero-sub hero-sub-anim">
                            Ironclad Systems is a software engineering company focused on designing and delivering
                            reliable software platforms for organisations. Our work centres on building structured
                            technology systems that support operational processes and provide dependable infrastructure.
                        </p>
                        <div className="hero-actions">
                            <Link to="/contact" className="btn btn-primary hero-btn-anim">Contact Us <ArrowRight size={16} /></Link>
                            <Link to="/services" className="btn btn-outline hero-btn-anim">Our Services</Link>
                        </div>
                    </div>
                </div>
                <div className="hero-fade-bottom" />
            </section>

            {/* OUR FOCUS */}
            <section className="section section-dark">
                <div className="container">
                    <div className="split">
                        <div ref={focLeft} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <div>
                                <span className="section-label">Our Focus</span>
                                <h2 className="section-title">Structured Platforms for Operational Reliability</h2>
                                <div className="divider" />
                                <p className="section-subtitle" style={{ marginBottom: '1.25rem' }}>
                                    Ironclad Systems specialises in platform engineering, software development, and system architecture.
                                </p>
                                <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', lineHeight: '1.85' }}>
                                    Rather than building isolated software applications, we focus on designing structured
                                    platforms that allow organisations to operate their technology environments with clarity
                                    and reliability. Our work often involves building systems that integrate multiple services,
                                    automate operational tasks, and provide visibility into business processes.
                                </p>
                            </div>
                            <div ref={focRight} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                                {[
                                    [Cpu, 'Understandable', 'Systems that engineering teams can maintain'],
                                    [Settings2, 'Maintainable', 'Code and architecture that evolves cleanly over time'],
                                    [Activity, 'Reliable', 'Predictable behaviour under real operational conditions'],
                                ].map(([Icon, title, sub]) => (
                                    <div key={title} className="info-row">
                                        <Icon size={20} />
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
                            <img src="/assets/focus.jpg" alt="Our Focus" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                    </div>
                </div>
            </section>

            {/* ENGINEERING PHILOSOPHY */}
            <section className="section section-darker">
                <div className="container">
                    <div ref={valRef} style={{ textAlign: 'center', marginBottom: 'clamp(2rem,5vw,3.5rem)' }}>
                        <span className="section-label">Engineering Philosophy</span>
                        <h2 className="section-title">Principles That Guide Our Work</h2>
                    </div>
                    <div ref={valGrid} className="grid-2">
                        {values.map(({ Icon, title, text }) => (
                            <div key={title} className="card">
                                <div className="card-icon-wrap"><Icon size={22} /></div>
                                <h3 className="card-title">{title}</h3>
                                <p className="card-text">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* RESEARCH */}
            <section className="section section-dark">
                <div className="container">
                    <div ref={resRef} style={{ textAlign: 'center', marginBottom: 'clamp(2rem,5vw,3.5rem)' }}>
                        <span className="section-label">Research & Engineering</span>
                        <h2 className="section-title">Internal Research Programme</h2>
                        <p className="section-subtitle" style={{ margin: '0 auto' }}>
                            Ironclad Systems maintains an internal research programme focused on improving engineering practices for modern software platforms.
                        </p>
                    </div>
                    <div ref={resGrid} className="grid-2">
                        {research.map(({ Icon, title, text }) => (
                            <div key={title} className="card">
                                <div className="card-icon-wrap"><Icon size={22} /></div>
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
                        <span className="section-label" style={{ display: 'block', marginBottom: '0.5rem' }}>Work With Us</span>
                        <h2 className="section-title">Reliable Software Systems Require Thoughtful Architecture</h2>
                        <p className="section-subtitle" style={{ margin: '1rem auto 2.5rem' }}>
                            Ironclad Systems works with organisations seeking to build technology platforms that support long-term growth and operational stability.
                        </p>
                        <div className="hero-actions" style={{ justifyContent: 'center' }}>
                            <Link to="/contact" className="btn btn-accent">Contact Ironclad Systems</Link>
                            <Link to="/services" className="btn btn-outline">View Services</Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
