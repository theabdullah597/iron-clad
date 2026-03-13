import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const defaultVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
}

export default function AnimatedSection({
    children,
    className = '',
    delay = 0,
    variants = defaultVariants,
    once = true,
    threshold = 0.12,
}) {
    const [ref, inView] = useInView({ triggerOnce: once, threshold })

    return (
        <motion.div
            ref={ref}
            className={className}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={variants}
            transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </motion.div>
    )
}

/* Stagger children animation */
export function StaggerContainer({ children, className = '', staggerDelay = 0.12 }) {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: staggerDelay,
            },
        },
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
    }

    return (
        <motion.div
            ref={ref}
            className={className}
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
        >
            {Array.isArray(children)
                ? children.map((child, i) => (
                    <motion.div key={i} variants={itemVariants}>
                        {child}
                    </motion.div>
                ))
                : <motion.div variants={itemVariants}>{children}</motion.div>
            }
        </motion.div>
    )
}
