'use client'

import { useEffect, useRef, useState } from 'react'
import { usePhotoLab } from './photo-lab'
import { Shuffle } from 'lucide-react'

const CHATTER = [
  "do you like that pic? i ain't nuthin but a hound dog.",
  "well bless my ears — take a look around, honey.",
  "found any good ones? i been sniffin' through these all day.",
  "go on, hold a photo real long. watch what happens.",
]

// critically-adjacent spring integrator — underdamped just enough to
// overshoot and settle, which is what gives squash/stretch its "life"
function springStep(pos: number, vel: number, target: number, stiffness: number, damping: number, dt: number) {
  const force = (target - pos) * stiffness - vel * damping
  const nvel = vel + force * dt
  const npos = pos + nvel * dt
  return [npos, nvel] as const
}

export function HoundDog() {
  const { surpriseMe } = usePhotoLab()
  const [grabbing, setGrabbing] = useState(false)
  const [line, setLine] = useState(CHATTER[0])
  const [ow, setOw] = useState(false)
  const startY = useRef(0)
  const startX = useRef(0)
  const idx = useRef(0)

  // physics "truth" lives in refs (no re-render cost); a tick counter forces paint
  const stretchTarget = useRef(0)
  const stretchPos = useRef(0)
  const stretchVel = useRef(0)
  const rotTarget = useRef(0)
  const rotPos = useRef(0)
  const rotVel = useRef(0)
  // secondary spring chases the primary stretch with a lag — overlapping
  // action for the ears/hat, so they keep moving a beat after the body stops
  const secPos = useRef(0)
  const secVel = useRef(0)

  const [, bump] = useState(0)
  const rafRef = useRef<number | null>(null)
  const lastT = useRef(0)

  useEffect(() => {
    const t = window.setInterval(() => {
      if (grabbing) return
      idx.current = (idx.current + 1) % CHATTER.length
      setLine(CHATTER[idx.current])
    }, 6000)
    return () => window.clearInterval(t)
  }, [grabbing])

  // main animation loop: runs only while something is still moving
  useEffect(() => {
    const loop = (t: number) => {
      const dt = Math.min((t - (lastT.current || t)) / 1000, 0.032)
      lastT.current = t

      const [sp, sv] = springStep(stretchPos.current, stretchVel.current, stretchTarget.current, 210, 15, dt)
      stretchPos.current = sp
      stretchVel.current = sv

      const [rp, rv] = springStep(rotPos.current, rotVel.current, rotTarget.current, 140, 12, dt)
      rotPos.current = rp
      rotVel.current = rv

      const [secp, secv] = springStep(secPos.current, secVel.current, stretchPos.current, 65, 8, dt)
      secPos.current = secp
      secVel.current = secv

      bump((n) => (n + 1) % 1_000_000)

      const settled =
        !grabbing &&
        Math.abs(stretchPos.current) < 0.002 &&
        Math.abs(stretchVel.current) < 0.01 &&
        Math.abs(rotPos.current) < 0.05 &&
        Math.abs(rotVel.current) < 0.05 &&
        Math.abs(stretchPos.current - secPos.current) < 0.003

      if (grabbing || !settled) {
        rafRef.current = requestAnimationFrame(loop)
      } else {
        stretchPos.current = 0
        stretchVel.current = 0
        rotPos.current = 0
        rotVel.current = 0
        secPos.current = 0
        secVel.current = 0
        rafRef.current = null
      }
    }
    if (rafRef.current == null) {
      lastT.current = 0
      rafRef.current = requestAnimationFrame(loop)
    }
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
  }, [grabbing])

  useEffect(() => {
    if (!grabbing) return
    const onMove = (e: PointerEvent) => {
      const dy = startY.current - e.clientY // up = positive
      const dx = e.clientX - startX.current
      const s = Math.min(Math.max(dy / 190, -0.25), 1.4)
      stretchTarget.current = s
      rotTarget.current = Math.min(Math.max(dx / 10, -9), 9) // arc: lean into the pull
      setOw(s > 0.85)
    }
    const onUp = () => {
      setGrabbing(false)
      stretchTarget.current = 0
      rotTarget.current = 0
      setOw(false)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
    }
  }, [grabbing])

  const stretch = stretchPos.current
  // squash & stretch with volume preservation: stretching narrows him,
  // squashing (the tiny anticipation dip) widens him
  const scaleY = Math.min(Math.max(1 + stretch, 0.55), 2.1)
  const scaleX = Math.min(Math.max(1 / Math.sqrt(scaleY), 0.6), 1.6)
  const arcRotate = rotPos.current
  // overlapping action: hat/ears keep a residual tilt after the body settles
  const secondaryTilt = (stretchPos.current - secPos.current) * 6

  return (
    <div className="pointer-events-none fixed bottom-4 left-4 z-50 flex flex-col items-start gap-2 sm:bottom-6 sm:left-6">
      {/* chat bubble */}
      <div className="pointer-events-auto relative ml-2 max-w-[15rem] rounded-2xl rounded-bl-sm border border-border bg-card px-3.5 py-2.5 shadow-lg transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]">
        <p className="font-serif text-sm italic leading-snug text-foreground">
          {ow ? 'OW! easy on the ears, pardner!' : line}
        </p>
        <span className="absolute -bottom-1.5 left-4 h-3 w-3 rotate-45 border-b border-r border-border bg-card" />
      </div>

      {/* surprise me */}
      <button
        onClick={surpriseMe}
        className="pointer-events-auto ml-2 flex items-center gap-1.5 rounded-full border border-border bg-primary px-3 py-1.5 text-[10px] uppercase tracking-widest text-primary-foreground shadow transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5"
      >
        <Shuffle className="h-3 w-3" />
        surprise me?
      </button>

      {/* the hound */}
      <button
        aria-label="Pet the hound dog — or grab and pull up to stretch him"
        onPointerDown={(e) => {
          startY.current = e.clientY
          startX.current = e.clientX
          // anticipation: a tiny squash-down beat before any pull registers
          stretchTarget.current = -0.1
          setGrabbing(true)
        }}
        className="pointer-events-auto relative mt-1 block cursor-grab touch-none select-none active:cursor-grabbing"
        style={{ width: 132 }}
      >
        <span
          className="block origin-bottom"
          style={{
            transform: `rotate(${(arcRotate + secondaryTilt).toFixed(2)}deg) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hound-dog.png"
            alt="A basset hound plush in an Elvis top hat, the archive's mascot"
            crossOrigin="anonymous"
            draggable={false}
            className="h-auto w-full drop-shadow-xl"
          />
        </span>
      </button>
    </div>
  )
}
