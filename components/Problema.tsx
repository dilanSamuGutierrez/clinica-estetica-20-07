'use client';

import Image from 'next/image';
import { motion, useInView, Reveal, EASE } from '@/components/Motion';
import { useRef } from 'react';
import { IMG, ALT } from '@/lib/data';

/* PATRON PROBLEMA: "capas de la piel" que se revelan al entrar en pantalla.
   Cuatro planos apilados con profundidad que suben en secuencia (stagger) cuando
   la seccion entra en el viewport. La animacion se dispara pronto (margin
   negativo) y los planos quedan siempre legibles, sin depender del scrub. En
   movil son tarjetas apiladas verticales sin perspectiva. */

const LAYERS = [
  { t: 'Lo que ves', d: 'Rojez, poro abierto, tono apagado. Es la capa donde actua la cosmetica de bano.', c: 'bg-mist2 text-ink', n: '01' },
  { t: 'Lo que se mide', d: 'Perdida de agua transepidermica y densidad de melanina. Ya no se ve a simple vista.', c: 'bg-lilac text-ink', n: '02' },
  { t: 'Lo que falla', d: 'Colageno tipo I degradado y microinflamacion sostenida. Aqui empieza la flacidez.', c: 'bg-jade2 text-mist', n: '03' },
  { t: 'Lo que decide', d: 'Habitos, sueno, sol acumulado y genetica. Ningun laser compensa esto solo.', c: 'bg-ink text-mist', n: '04' }
];

export default function Problema() {
  const stack = useRef<HTMLDivElement>(null);
  const inView = useInView(stack, { once: true, margin: '-20% 0px -20% 0px' });

  return (
    <section className="bg-mist px-3 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-[1500px]">
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
            <h2 className="font-display text-[10vw] font-medium leading-[0.95] tracking-tight2 md:text-[4.4vw]">
              El problema no esta
              <br />
              <span className="font-serif italic text-jade">donde lo miras</span>
            </h2>
            <p className="self-end font-serif text-lg leading-relaxed text-ink/65">
              El 70% de las consultas llegan pidiendo algo para la superficie cuando el marcador que
              esta cayendo es otro. Por eso el mapeo precede siempre al tratamiento.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch">
          {/* Planos apilados que se revelan en secuencia */}
          <div ref={stack} className="flex flex-col gap-4">
            {LAYERS.map((l, i) => (
              <motion.div
                key={l.t}
                initial={{ opacity: 0, y: 46, rotateX: 8 }}
                animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                transition={{ duration: 0.7, ease: EASE, delay: i * 0.16 }}
                style={{ transformPerspective: 1000 }}
                className={`rounded-bento p-6 shadow-[0_24px_50px_-38px_rgba(17,26,22,0.7)] md:p-7 ${l.c}`}
              >
                <div className="flex items-baseline justify-between">
                  <p className="font-display text-xl font-medium tracking-tight2 md:text-2xl">{l.t}</p>
                  <span className="font-display text-xs opacity-45">{l.n}</span>
                </div>
                <p className="mt-2 max-w-md font-serif text-[15px] leading-relaxed opacity-80">{l.d}</p>
              </motion.div>
            ))}
          </div>

          {/* Macro de piel a sangre por el borde derecho */}
          <div className="relative -mr-3 h-[46vh] overflow-hidden rounded-l-bento md:-mr-6 lg:h-auto lg:min-h-[560px]">
            <Image src={IMG.skinMacro} alt={ALT.skinMacro} fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
            <div className="glass-dark absolute bottom-5 left-5 right-5 rounded-bento p-5 text-mist">
              <p className="font-display text-xs uppercase tracking-[0.16em] text-mist/60">
                Macro sin retoque
              </p>
              <p className="mt-2 font-serif text-lg italic leading-snug">
                Esta es la textura real de una piel de 44 anos antes de empezar. Ninguna foto de esta
                web lleva suavizado.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
