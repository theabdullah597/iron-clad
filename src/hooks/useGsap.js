import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Attach a GSAP ScrollTrigger fade-up reveal to an element.
 * Usage: const ref = useGsapReveal()  →  <div ref={ref}>
 */
export function useGsapReveal(options = {}) {
    const ref = useRef(null)
    useEffect(() => {
        const el = ref.current
        if (!el) return
        const ctx = gsap.context(() => {
            gsap.fromTo(el,
                { opacity: 0, y: options.y ?? 40 },
                {
                    opacity: 1,
                    y: 0,
                    duration: options.duration ?? 0.85,
                    delay: options.delay ?? 0,
                    ease: options.ease ?? 'power3.out',
                    scrollTrigger: {
                        trigger: el,
                        start: options.start ?? 'top 88%',
                        once: true,
                    },
                }
            )
        }, el)
        return () => ctx.revert()
    }, [])
    return ref
}

/**
 * Stagger-reveal children within a container.
 * Usage: const ref = useGsapStagger()  →  <div ref={ref} className="grid-3">
 */
export function useGsapStagger(options = {}) {
    const ref = useRef(null)
    useEffect(() => {
        const el = ref.current
        if (!el) return
        const children = gsap.utils.toArray(el.children)
        if (!children.length) return
        const ctx = gsap.context(() => {
            gsap.fromTo(children,
                { opacity: 0, y: options.y ?? 35 },
                {
                    opacity: 1,
                    y: 0,
                    duration: options.duration ?? 0.75,
                    ease: options.ease ?? 'power3.out',
                    stagger: options.stagger ?? 0.12,
                    scrollTrigger: {
                        trigger: el,
                        start: options.start ?? 'top 86%',
                        once: true,
                    },
                }
            )
        }, el)
        return () => ctx.revert()
    }, [])
    return ref
}

/**
 * Hero timeline animation — runs on mount, no scroll trigger.
 * Pass an array of { target, from, delay? } objects.
 */
export function useHeroGsap() {
    const ref = useRef(null)
    useEffect(() => {
        const el = ref.current
        if (!el) return
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
            tl.fromTo(el.querySelectorAll('.hero-eyebrow-anim'), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 })
                .fromTo(el.querySelectorAll('.hero-title-anim'), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8 }, '-=0.3')
                .fromTo(el.querySelectorAll('.hero-sub-anim'), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 }, '-=0.4')
                .fromTo(el.querySelectorAll('.hero-btn-anim'), { opacity: 0, y: 16 }, { opacity: 1, y: 0, stagger: 0.12, duration: 0.6 }, '-=0.35')
        }, el)
        return () => ctx.revert()
    }, [])
    return ref
}
