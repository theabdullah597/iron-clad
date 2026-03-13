import { Link } from 'react-router-dom'
import { Truck, BarChart2, LineChart, RefreshCw, GitBranch, Layers, Zap, Cloud, ArrowRight, ChevronRight } from 'lucide-react'
import { useGsapReveal, useGsapStagger, useHeroGsap } from '../hooks/useGsap'

const caseStudies = [
    {
        Icon: Truck,
        industry: 'Logistics & Operations',
        title: 'Operational Workflow Platform',
        accentColor: '#E87722',
        challenge: 'A logistics organisation relied on multiple disconnected software systems, creating inefficiencies, data inconsistencies, and limited operational visibility.',
        solution: 'Designed a unified workflow platform connecting existing systems through a structured API architecture, including dashboards, automation tools, and centralised data management.',
        outcome: 'The organisation gained a single platform for managing workflows, improving efficiency and providing clear visibility across systems.',
    },
    {
        Icon: BarChart2,
        industry: 'Professional Services',
        title: 'Data Integration Platform',
        accentColor: '#1B56D2',
        challenge: 'Several internal and third-party systems did not communicate effectively, requiring manual data transfers that led to delays and inconsistencies.',
        solution: 'Designed a data integration platform using a service-based architecture enabling automated synchronisation, structured API integrations, and real-time data updates.',
        outcome: 'Achieved consistent and reliable data flow between platforms, significantly reducing manual processes.',
    },
    {
        Icon: LineChart,
        industry: 'Technology & Services',
        title: 'Operations Dashboard System',
        accentColor: '#4895FF',
        challenge: 'The organisation lacked a centralised system for monitoring operational metrics. Key data was scattered across several internal tools.',
        solution: 'Developed a custom operational dashboard consolidating metrics from multiple sources with real-time dashboards, automated reporting, and data aggregation services.',
        outcome: 'Leadership gained immediate visibility into operational performance and system health.',
    },
]

const typical = [
    { Icon: RefreshCw, text: 'Modernising legacy technology systems' },
    { Icon: GitBranch, text: 'Integrating multiple operational platforms' },
    { Icon: Layers, text: 'Building internal business software platforms' },
    { Icon: Zap, text: 'Implementing workflow automation systems' },
    { Icon: Cloud, text: 'Designing scalable backend infrastructure' },
]

export default function CaseStudies() {
    const heroRef = useHeroGsap()
    const headRef = useGsapReveal()
    const gridRef = useGsapStagger({ stagger: 0.15 })
    const engLeft = useGsapReveal()
    const engRight = useGsapStagger({ stagger: 0.09 })
    const ctaRef = useGsapReveal()

    return (
      <>
        <section className="hero">
          <div className="hero-bg">
            {/* PLACEHOLDER: Insert your custom case studies background image here */}
            <img
              src="/assets/case-studies.jpg"
              alt="Case Studies Background"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <div className="hero-grid-lines" />
          <div className="hero-overlay" />
          <div className="container hero-inner" ref={heroRef}>
            <div className="hero-content">
              <span className="eyebrow hero-eyebrow-anim">
                <span className="pulse-dot" />
                Case Studies
              </span>
              <h1 className="hero-title hero-title-anim">
                Engineering Software Platforms
                <span className="hero-title-accent">
                  That Support Real Operations
                </span>
              </h1>
              <p className="hero-sub hero-sub-anim">
                Ironclad Systems works with organisations to design and deliver
                software platforms that support operational systems, automate
                workflows, and improve infrastructure reliability.
              </p>
              <div className="hero-actions">
                <Link to="/contact" className="btn btn-primary hero-btn-anim">
                  Start Your Project <ArrowRight size={16} />
                </Link>
                <Link to="/services" className="btn btn-outline hero-btn-anim">
                  Our Services
                </Link>
              </div>
            </div>
          </div>
          <div className="hero-fade-bottom" />
        </section>

        <section className="section section-dark">
          <div className="container">
            <div
              ref={headRef}
              style={{
                textAlign: "center",
                marginBottom: "clamp(2rem,5vw,3.5rem)",
              }}
            >
              <span className="section-label">Example Projects</span>
              <h2 className="section-title">Representative Engagements</h2>
              <p className="section-subtitle" style={{ margin: "0 auto" }}>
                Examples of typical platform engineering engagements across
                industries.
              </p>
            </div>
            <div ref={gridRef} className="grid-3">
              {caseStudies.map(
                ({
                  Icon,
                  industry,
                  title,
                  accentColor,
                  challenge,
                  solution,
                  outcome,
                }) => (
                  <div key={title} className="case-card">
                    <div
                      className="case-card-img"
                      style={{
                        position: "relative",
                        borderBottom: `2px solid ${accentColor}33`,
                      }}
                    >
                      {/* PLACEHOLDER: Insert your custom case study image here */}
                      <img
                        src="/assets/case1.jpg"
                        alt={title}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          opacity: 0.6,
                        }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          background: "rgba(7,14,26,0.5)",
                        }}
                      >
                        <Icon
                          style={{
                            color: accentColor,
                            width: 56,
                            height: 56,
                            opacity: 0.9,
                          }}
                        />
                      </div>
                    </div>
                    <div className="case-card-body">
                      <div className="case-industry">{industry}</div>
                      <h3 className="case-title">{title}</h3>
                      <div>
                        <div className="case-section-label">Challenge</div>
                        <p className="case-section-text">{challenge}</p>
                      </div>
                      <div>
                        <div className="case-section-label">Solution</div>
                        <p className="case-section-text">{solution}</p>
                      </div>
                      <div className="case-outcome">
                        <div className="case-section-label">Outcome</div>
                        <p
                          style={{
                            fontSize: "0.875rem",
                            color: "var(--text-primary)",
                            fontWeight: 500,
                            lineHeight: "1.6",
                          }}
                        >
                          {outcome}
                        </p>
                      </div>
                    </div>
                  </div>
                ),
              )}
            </div>
          </div>
        </section>

        <section className="section section-darker">
          <div className="container">
            <div className="split split-reverse">
              <div
                ref={engLeft}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "2rem",
                }}
              >
                <div>
                  <span className="section-label">Typical Engagements</span>
                  <h2 className="section-title">
                    Scenarios We Typically Support
                  </h2>
                  <div className="divider" />
                  <p
                    style={{
                      color: "var(--text-muted)",
                      fontSize: "0.92rem",
                      lineHeight: "1.8",
                    }}
                  >
                    Ironclad Systems typically supports organisations facing
                    specific technology challenges that require structured
                    engineering solutions and dependable delivery.
                  </p>
                </div>
                <div ref={engRight} className="engagement-list">
                  {typical.map(({ Icon, text }) => (
                    <div key={text} className="engagement-item">
                      <Icon size={18} />
                      <p>{text}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div
                className="image-wrapper"
                style={{
                  borderRadius: "var(--radius)",
                  overflow: "hidden",
                  height: "100%",
                  minHeight: "400px",
                  position: "relative",
                  boxShadow: "var(--shadow-md)",
                }}
              >
                {/* PLACEHOLDER: Insert your custom image here */}
                <img
                  src="/assets/engage.jpg"
                  alt="Typical Engagements"
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <div className="cta-grid-lines" />
          <div className="container">
            <div ref={ctaRef} className="cta-content">
              <span
                className="section-label"
                style={{ display: "block", marginBottom: "0.5rem" }}
              >
                Start Your Project
              </span>
              <h2 className="section-title">
                Engineering Reliable Software Platforms
              </h2>
              <p
                className="section-subtitle"
                style={{ margin: "1rem auto 2.5rem" }}
              >
                Ironclad Systems works with organisations that require
                dependable technology foundations.
              </p>
              <Link to="/contact" className="btn btn-accent">
                Contact Ironclad Systems
              </Link>
            </div>
          </div>
        </section>
      </>
    );
}
