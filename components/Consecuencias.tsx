'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { motion, useInView, Reveal } from '@/components/Motion';
import { IMG, ALT } from '@/lib/data';

/* PATRON CONSECUENCIAS: grafico de doble curva trazada al scroll.
   Un SVG dibuja dos trayectorias (con plan / sin plan) mediante pathLength ligado
   a useInView, sobre una banda fotografica a sangre completa. Los hitos aparecen
   escalonados sobre la curva descendente. */

const MILESTONES = [
  { x: 12, y: 62, t: 'Hoy', d: 'Marcadores estables, margen de maniobra amplio.' },
  { x: 38, y: 74, t: '+12 meses', d: 'La perdida de colageno se acelera un 8% anual tras los 40.' },
  { x: 64, y: 86, t: '+24 meses', d: 'El pigmento acumulado exige el doble de sesiones para el mismo resultado.' },
  { x: 88, y: 96, t: '+36 meses', d: 'Lo que era prevencion pasa a ser correccion: mas tiempo, mas coste.' }
];

export default function Consecuencias() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-15% 0px' });

  return (
    <section className="relative w-full overflow-hidden">
      <div className="bleed-full relative">
        <div className="absolute inset-0">
          <Image src={IMG.time} alt={ALT.time} fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-ink/88" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/45 to-ink/80" />
        </div>

        <div ref={ref} className="relative mx-auto max-w-[1500px] px-4 py-16 text-mist md:px-8 md:py-24">
          <Reveal>
            <p className="font-display text-xs uppercase tracking-[0.18em] text-apricot">
              Si lo dejas para el ano que viene
            </p>
            <h2 className="mt-4 max-w-3xl font-display text-[10vw] font-medium leading-[0.96] tracking-tight2 md:text-[4.2vw]">
              La piel no se queda como esta.{' '}
              <span className="font-serif italic text-lilac">Solo cambia mas despacio de lo que crees.</span>
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div className="relative">
              <svg viewBox="0 0 100 110" className="h-[300px] w-full md:h-[380px]" fill="none" aria-hidden>
                <g stroke="rgba(242,244,241,0.14)" strokeWidth="0.3">
                  {[20, 40, 60, 80, 100].map((y) => (
                    <line key={y} x1="0" y1={y} x2="100" y2={y} />
                  ))}
                </g>
                <motion.path
                  d="M2,60 C24,58 40,52 58,44 C74,37 88,32 98,28"
                  stroke="#FF9E6B"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={inView ? { pathLength: 1 } : {}}
                  transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.path
                  d="M2,60 C24,66 40,74 58,84 C74,92 88,98 98,102"
                  stroke="#DCD6F7"
                  strokeWidth="1.6"
                  strokeDasharray="3 2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={inView ? { pathLength: 1 } : {}}
                  transition={{ duration: 1.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                />
                {MILESTONES.map((m, i) => (
                  <motion.circle
                    key={m.t}
                    cx={m.x}
                    cy={m.y}
                    r="1.9"
                    fill="#DCD6F7"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.7 + i * 0.2, duration: 0.4 }}
                  />
                ))}
              </svg>

              <div className="mt-4 flex flex-wrap gap-5 font-display text-[12px]">
                <span className="flex items-center gap-2">
                  <span className="block h-[3px] w-7 rounded-pill bg-apricot" /> con plan medido
                </span>
                <span className="flex items-center gap-2 text-mist/60">
                  <span className="block h-[3px] w-7 rounded-pill bg-lilac" /> sin hacer nada
                </span>
              </div>
            </div>

            <div className="grid gap-3">
              {MILESTONES.map((m, i) => (
                <motion.div
                  key={m.t}
                  initial={{ opacity: 0, x: 22 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.14, duration: 0.6 }}
                  className="glass-dark rounded-bento border border-mist/12 p-5 text-mist"
                >
                  <p className="font-display text-lg font-medium tracking-tight2">{m.t}</p>
                  <p className="mt-1 font-serif text-[15px] leading-relaxed text-mist/90">{m.d}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
