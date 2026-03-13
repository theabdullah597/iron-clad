import { Link } from 'react-router-dom'
import { ChevronRight, Mail } from 'lucide-react'
import logoSvg from '../assets/logo.png'
import footerBg from '../assets/footer_background.jpg'

const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Platform Eng.', to: '/platform-engineering' },
    { label: 'Ironclad Core', to: '/ironclad-core' },
]

const serviceLinks = [
    { label: 'Services', to: '/services' },
    { label: 'Case Studies', to: '/case-studies' },
    { label: 'Security', to: '/security' },
]

const companyLinks = [
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
]

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-bg" style={{ backgroundImage: `url(${footerBg})` }} />
            <div className="footer-overlay" />
            <div className="footer-content">
                <div className="container">
                    <div className="footer-grid">
                        {/* Brand */}
                        <div className="footer-brand">
                            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem', textDecoration: 'none', marginBottom: '0.5rem' }}>
                                <img src={logoSvg} alt="Ironclad Systems" style={{ height: '32px', filter: 'drop-shadow(0 0 6px rgba(67,149,255,0.35))' }} />
                                <div>
                                    <div style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 900, fontSize: '0.85rem', color: '#fff', letterSpacing: '0.1em' }}>IRONCLAD</div>
                                    <div style={{ fontSize: '0.56rem', color: 'var(--blue-light)', letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 600 }}>Systems</div>
                                </div>
                            </Link>
                            <p className="footer-brand-desc">
                                Engineering reliable software platforms for organisations that require dependable technology foundations.
                            </p>
                            <a href="mailto:contact@ironcladsystems.co.uk" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--blue-light)', fontSize: '0.83rem', marginTop: '1.1rem', transition: 'color 0.3s', textDecoration: 'none' }}>
                                <Mail size={14} />
                                contact@ironcladsystems.co.uk
                            </a>
                        </div>

                        {/* Platform */}
                        <div className="footer-col">
                            <h4>Platform</h4>
                            <div className="footer-links">
                                {navLinks.map(({ label, to }) => (
                                    <Link key={to} to={to}>
                                        <ChevronRight size={12} />
                                        {label}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* Services */}
                        <div className="footer-col">
                            <h4>Services</h4>
                            <div className="footer-links">
                                {serviceLinks.map(({ label, to }) => (
                                    <Link key={to} to={to}>
                                        <ChevronRight size={12} />
                                        {label}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* Company */}
                        <div className="footer-col">
                            <h4>Company</h4>
                            <div className="footer-links">
                                {companyLinks.map(({ label, to }) => (
                                    <Link key={to} to={to}>
                                        <ChevronRight size={12} />
                                        {label}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Bottom bar */}
                    <div className="footer-bottom">
                        <p>© {new Date().getFullYear()} Ironclad Systems. All rights reserved.</p>
                        <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: '0.75rem', color: 'var(--text-dim)', letterSpacing: '0.08em' }}>
                            Engineering Reliable Software Platforms
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}
