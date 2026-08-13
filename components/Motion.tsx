'use client';

import { useEffect, useRef, useState, ReactNode } from 'react';
import {
  motion,
  AnimatePresence,
  useInView,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionValueEvent
} from 'framer-motion';

export const EASE = [0.22, 1, 0.36, 1] as const;

/* WordsPullUp multi-estilo (Prisma): mezcla sans y serif italica palabra a palabra */
export function WordsPullUpMulti({
  segments,
  className = '',
  stagger = 0.075
}: {
  segments: { text: string; italic?: boolean }[];
  className?: string;
  stagger?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  let idx = 0;

  return (
    <span ref={ref} className={className}>
      {segments.map((seg, si) => (
        <span key={si}>
          {seg.text.split(' ').map((w, wi) => {
            const d = idx++ * stagger;
            return (
              <span key={`${si}-${wi}`} className="inline-block overflow-hidden align-bottom">
                <motion.span
                  className={`inline-block ${seg.italic ? 'font-serif italic' : ''}`}
                  initial={{ y: '110%' }}
                  animate={inView ? { y: 0 } : { y: '110%' }}
                  transition={{ duration: 0.8, ease: EASE, delay: d }}
                >
                  {w}&nbsp;
                </motion.span>
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}

export function Reveal({
  children,
  delay = 0,
  y = 30,
  scale = 0.97,
  className = ''
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  scale?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-8% 0px' });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y, scale, filter: 'blur(8px)' }}
      animate={inView ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' } : {}}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

export function Magnetic({
  children,
  className = '',
  strength = 0.28
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 15 });
  const sy = useSpring(y, { stiffness: 180, damping: 15 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ x: sx, y: sy }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Counter({
  to,
  duration = 1.8,
  decimals = 0,
  className = ''
}: {
  to: number;
  duration?: number;
  decimals?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / (duration * 1000), 1);
      setVal(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);

  return (
    <span ref={ref} className={className}>
      {val.toLocaleString('es-ES', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
    </span>
  );
}

/* Boton pill negro con circulo interior y flecha (Halo) */
export function ArrowPill({
  href,
  children,
  tone = 'ink',
  className = ''
}: {
  href: string;
  children: ReactNode;
  tone?: 'ink' | 'jade' | 'light';
  className?: string;
}) {
  const tones = {
    ink: 'bg-ink text-mist',
    jade: 'bg-jade text-mist',
    light: 'bg-mist text-ink'
  } as const;
  const dot = {
    ink: 'bg-mist text-ink',
    jade: 'bg-apricot text-ink',
    light: 'bg-ink text-mist'
  } as const;

  return (
    <Magnetic strength={0.2} className="inline-block">
      <a
        href={href}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel="noreferrer"
        className={`group inline-flex items-center gap-5 rounded-pill py-2 pl-8 pr-2 font-display text-base font-medium tracking-tight2 transition-transform hover:scale-[1.02] ${tones[tone]} ${className}`}
      >
        {children}
        <span className={`flex h-11 w-11 items-center justify-center rounded-full ${dot[tone]}`}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M5 12h14M13 6l6 6-6 6"
              stroke="currentColor"
              strokeWidth="2"
              className="transition-transform duration-300 group-hover:translate-x-[2px]"
            />
          </svg>
        </span>
      </a>
    </Magnetic>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 130, damping: 26, restDelta: 0.001 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[80] h-[2px] w-full origin-left bg-jade"
    />
  );
}

export function useIsMobile(bp = 768) {
  const [m, setM] = useState(false);
  useEffect(() => {
    const q = window.matchMedia(`(max-width:${bp}px)`);
    const on = () => setM(q.matches);
    on();
    q.addEventListener('change', on);
    return () => q.removeEventListener('change', on);
  }, [bp]);
  return m;
}

export {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useInView,
  useMotionValue,
  useSpring,
  useMotionValueEvent
};
