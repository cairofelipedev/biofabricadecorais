import { motion } from 'framer-motion'
import { AnimatePresence } from 'framer-motion';
import style from './Inner.module.scss'
import Lenis from 'lenis'
import { useEffect } from 'react'
import { usePage } from '@inertiajs/react';

export default function Inner({children, blueBackgorund, Component, router}) {

    let blueClass = ''
    if (blueBackgorund == true) {
        blueClass = 'blueBackground'
    } else {
        blueClass = ''
    }

    const anim = (variants) => {
        return {
            initial: "initial",
            animate: "enter",
            exit: "exit",
            variants
        }
    }

    const opacity = {
        initial: {
            opacity: 0,
            transition: {
                duration: 2
            }
        },
        enter: {
            opacity: 1,
            transition: {
                duration: 2
            }
        },
        exit: {
            opacity: 1,
            transition: {
                duration: 2
            }
        }
    }

    const slide = {
        initial: {
            top: "0vh",
        },
        enter: {
            top: "100vh",
        },
        exit: {
            top: "0",
            transition: {
                duration: 4,
                // ease: [0.76, 0, 0.24, 1]
            }
        }
    }

    const lenis = new Lenis()

    useEffect(() => {
        lenis.on('scroll', (e) => {
            
        })

        function raf(time) {
            lenis.raf(time)
            requestAnimationFrame(raf)
        }

        requestAnimationFrame(raf)

        return () => {
            lenis.destroy()
        }
    }, [lenis])

    const { url } = usePage()


    return (
            <div key={url} className={style.mainContainer}>
                <motion.div {...anim(slide)} className={style.slide}></motion.div>
                <motion.div  className={`${style.inner} ${blueClass}`}>
                    {children}
                </motion.div>
            </div>
        // <AnimatePresence>
        // </AnimatePresence>

    )
}