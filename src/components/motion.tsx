import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export const calm = [0.16, 1, 0.3, 1] as const

/** Satırı alttan maskeyle açar. Dolgu, Ç/ğ/ş gibi harflerin kesilmesini önler. */
export function MaskLine({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <span className={`-mt-[.12em] -mb-[.24em] block overflow-hidden pt-[.12em] pr-[.06em] pb-[.24em] ${className}`}>
      <motion.span className="block" initial={{ y: '125%' }} animate={{ y: 0 }} transition={{ duration: 1.2, delay, ease: calm }}>
        {children}
      </motion.span>
    </span>
  )
}

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -12% 0px' }} transition={{ duration: 1.1, ease: calm }}>
      {children}
    </motion.div>
  )
}
