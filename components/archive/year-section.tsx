'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { photosByYear, type Photo } from '@/lib/data'
import { PhotoCard } from './photo-card'

// wraps each card with its own scroll-linked drift — depth varies by
// column so the grid reads as layered rather than moving in lockstep
function ParallaxPhoto({
  photo,
  tilt,
  index,
  className,
}: {
  photo: Photo
  tilt: number
  index: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const depth = 26 + (index % 3) * 16
  const y = useTransform(scrollYProgress, [0, 1], [depth, -depth])

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      initial={{ opacity: 0, scale: 0.92, rotate: tilt * 1.6 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.75, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      <PhotoCard photo={photo} tilt={tilt} />
    </motion.div>
  )
}

export function YearSection({ year, tone }: { year: number; tone: string }) {
  const ref = useRef<HTMLElement>(null)
  const photos = photosByYear(year)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const numberX = useTransform(scrollYProgress, [0, 1], ['-4%', '10%'])
  const numberOpacity = useTransform(scrollYProgress, [0, 0.25, 0.8, 1], [0, 0.12, 0.12, 0])

  const tilts = [-2.5, 1.8, -1.2, 2.2, -1.8, 1.4]

  return (
    <section
      ref={ref}
      id={`year-${year}`}
      className="relative scroll-mt-24 border-t border-border/60 py-20 sm:py-28"
    >
      {/* giant ghosted year that drifts with scroll */}
      <motion.span
        aria-hidden
        style={{ x: numberX, opacity: numberOpacity }}
        className="pointer-events-none absolute -top-6 left-0 select-none font-serif text-[28vw] font-medium leading-none text-foreground sm:text-[22vw]"
      >
        {year}
      </motion.span>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5"
        >
          <div>
            <p className="mb-1 text-[11px] uppercase tracking-[0.3em] text-primary">The Archive</p>
            <h2 className="font-serif text-5xl italic text-foreground sm:text-7xl">{year}</h2>
          </div>
          <p className="max-w-xs text-right text-xs uppercase leading-relaxed tracking-widest text-muted-foreground">
            {tone}
            <span className="mt-1 block text-foreground">
              {photos.length} candid{photos.length === 1 ? '' : 's'} on file
            </span>
          </p>
        </motion.header>

        <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo, i) => (
            <ParallaxPhoto
              key={photo.id}
              photo={photo}
              tilt={tilts[i % tilts.length]}
              index={i}
              className={i % 3 === 1 ? 'sm:mt-10' : ''}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
