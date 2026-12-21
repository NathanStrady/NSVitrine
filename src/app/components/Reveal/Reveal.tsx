"use client"

import React, {useEffect, useRef} from "react"
import {motion, useAnimation, useInView, useReducedMotion} from "framer-motion"

type Props = React.PropsWithChildren<{
    initialY?: number;
    duration?: number;
    delay?: number;
}>

const Reveal = ({children, initialY = 20, duration = 0.5, delay = 0}: Props) => {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, amount: 0.15 });
    const prefersReducedMotion = useReducedMotion();
    const controls = useAnimation();
    const verticalOffset = Math.min(Math.abs(initialY), 28);

    useEffect(() => {
        if (isInView) {
            controls.start("visible")
        }
    }, [isInView, controls]);

    return (
        <motion.div
            ref={ref}
            className="reveal-motion"
            initial="hidden"
            animate={controls}
            variants={{
                hidden: {
                    opacity: prefersReducedMotion ? 1 : 0,
                    y: prefersReducedMotion ? 0 : verticalOffset,
                },
                visible: { opacity: 1, y: 0 },
            }}
            transition={{
                duration: prefersReducedMotion ? 0 : duration,
                delay: prefersReducedMotion ? 0 : delay,
                ease: [0.22, 1, 0.36, 1],
            }}
        >
            {children}
        </motion.div>
    )
}

export default Reveal