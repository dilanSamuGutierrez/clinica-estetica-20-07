'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { motion, useInView, Counter, Reveal } from '@/components/Motion';
import { IMG, ALT } from '@/lib/data';

/* PATRON VALIDACION 1: panel de metricas en vivo con sparklines SVG.
   Cada celda bento incluye una micro-grafica cuyo trazo se dibuja
   (stroke-dashoffset) al entrar en viewport, mas un contador. */

const CARDS = [
  { label: 'Pacientes con mapeo', value: 3140, sfx: '', path: 'M0,28 L14,24 L28,26 L42,17 L56,19 L70,10 L84,6' },
  { label: 'Mejora media de textura', value: 41, sfx: '%', path: 'M0,30 L14,27 L28,22 L42,20 L56,13 L70,9 L84,4' },
  { label: 'Continuan al ano', value: 87, sfx: '%', path: 'M0,22 L14,20 L28,21 L42,15 L56,14 L70,8 L84,7' },
  { label: 'Valoracion media', value: 4.9, sfx: '/5', dec: 1, path: 'M0,18 L14,16 L28,17 L42,12 L56,11 L70,7 L84,5' }
];

function Spark({ d, delay }: { d: string; delay: number }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  return (
    <svg ref={ref} viewBox="0 0 84 34" className="h-9 w-full" fill="none" aria-hidden>
      <motion.path
        d={d}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={inView ? { pathLength: 1, opacity: 1 } : {}}
        transition={{ duration: 1.4, delay, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

export default function Metricas() {
  return (
    <section className="bg-mist px-3 py-14 md:px-6 md:py-20">
      <div className="mx-auto max-w-[1500px]">
        <Reveal>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <h2 className="max-w-xl font-display text-3xl font-medium leading-tight tracking-tight2 md:text-[2.6vw]">
              Datos del laboratorio, no promesas de folleto
            </h2>
            <p className="flex items-center gap-2 rounded-pill bg-ink/5 px-4 py-2 font-display text-[11px] text-ink/60">
              <span className="block h-1.5 w-1.5 rounded-full bg-jade2" />
              Actualizado a junio de 2026
            </p>
          </div>
        </Reveal>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="flex h-full flex-col justify-between rounded-bento bg-mist2 p-6"
              >
                <p className="font-display text-[11px] uppercase tracking-[0.16em] text-ink/50">
                  {c.label}
                </p>
                <p className="mt-6 font-display text-5xl font-medium tracking-tight2 md:text-6xl">
                  <Counter to={c.value} decimals={c.dec ?? 0} />
                  <span className="text-2xl text-jade2">{c.sfx}</span>
                </p>
                <div className="mt-5 text-jade">
                  <Spark d={c.path} delay={0.2 + i * 0.1} />
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>

        {/* Banda full-bleed del laboratorio */}
        <div className="bleed-full mt-12 h-[40vh] overflow-hidden md:h-[56vh]">
          <div className="relative h-full w-full">
            <Image src={IMG.lab} alt={ALT.lab} fill sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-ink/35" />
            <div className="absolute inset-0 flex items-end p-6 md:p-14">
              <p className="max-w-3xl font-display text-[8vw] font-medium leading-[0.95] tracking-tight2 text-mist md:text-[3.6vw]">
                Una sala, cinco sensores y ninguna prisa por venderte una sesion
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
