import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { gsap } from 'gsap'
import {
    Monitor, Wrench, Shield, BookOpen,
    Users, Mail, LayoutGrid, ChevronRight, Menu, X
} from 'lucide-react'
import logoSvg from '../assets/logo.png'

const navItems = [
    { to: '/', label: 'Home', icon: LayoutGrid },
    { to: '/services', label: 'Services', icon: Wrench },
    { to: '/platform-engineering', label: 'Platform Eng.', icon: Monitor },
    { to: '/ironclad-core', label: 'Ironclad Core', icon: LayoutGrid },
    { to: '/case-studies', label: 'Case Studies', icon: BookOpen },
    { to: '/security', label: 'Security', icon: Shield },
    { to: '/about', label: 'About', icon: Users },
]

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    const navRef = useRef(null)
    const location = useLocation()

    // Close mobile menu on route change
    useEffect(() => { setMenuOpen(false) }, [location])

    // Scroll detection
    useEffect(() => {
        const handler = () => setScrolled(window.scrollY > 30)
        window.addEventListener('scroll', handler, { passive: true })
        return () => window.removeEventListener('scroll', handler)
    }, [])

    // GSAP intro animation on mount
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.nav-logo', { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.8, delay: 0.2, ease: 'power3.out' })
            gsap.fromTo('.nav-link-item', { opacity: 0, y: -12 }, {
                opacity: 1, y: 0, duration: 0.6, delay: 0.35, stagger: 0.07, ease: 'power3.out'
            })
            gsap.fromTo('.nav-cta', { opacity: 0, scale: 0.88 }, { opacity: 1, scale: 1, duration: 0.6, delay: 0.75, ease: 'back.out(1.7)' })
        }, navRef)
        return () => ctx.revert()
    }, [])

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : ''
        return () => { document.body.style.overflow = '' }
    }, [menuOpen])

    return (
        <>
            <nav
                ref={navRef}
                className={`navbar ${scrolled ? 'navbar-scrolled' : 'navbar-transparent'}`}
                role="navigation"
                aria-label="Main navigation"
            >
                <div className="navbar-inner">
                    {/* Logo */}
                    <Link to="/" className="nav-logo" aria-label="Ironclad Systems — Home">
                        <img src={logoSvg} alt="Ironclad Systems" className="nav-logo-img" />
                        <div className="nav-logo-text">
                            <span className="nav-logo-primary">IRONCLAD</span>
                            <span className="nav-logo-secondary">Systems</span>
                        </div>
                    </Link>

                    {/* Desktop links */}
                    <ul className="nav-links" role="list">
                        {navItems.map(({ to, label }) => (
                            <li key={to} className="nav-link-item">
                                <NavLink
                                    to={to}
                                    end={to === '/'}
                                    className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                                >
                                    {label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>

                    {/* Desktop CTA */}
                    <Link to="/contact" className="nav-cta" aria-label="Contact us">
                        Contact
                        <ChevronRight size={14} aria-hidden="true" />
                    </Link>

                    {/* Hamburger */}
                    <button
                        className={`hamburger${menuOpen ? ' open' : ''}`}
                        onClick={() => setMenuOpen(o => !o)}
                        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-menu"
                    >
                        <span aria-hidden="true" />
                        <span aria-hidden="true" />
                        <span aria-hidden="true" />
                    </button>
                </div>
            </nav>

            {/* Mobile drawer */}
            <div
                id="mobile-menu"
                className={`mobile-nav${menuOpen ? ' open' : ''}`}
                aria-hidden={!menuOpen}
            >
                {navItems.map(({ to, label, icon: Icon }) => (
                    <NavLink
                        key={to}
                        to={to}
                        end={to === '/'}
                        className={({ isActive }) => `mobile-nav-link${isActive ? ' active' : ''}`}
                        onClick={() => setMenuOpen(false)}
                    >
                        <Icon size={18} aria-hidden="true" />
                        {label}
                    </NavLink>
                ))}
                <Link
                    to="/contact"
                    className="mobile-nav-cta"
                    onClick={() => setMenuOpen(false)}
                >
                    Contact Ironclad Systems
                </Link>
            </div>
        </>
    )
}
