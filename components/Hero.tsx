'use client';

import Image from 'next/image';
import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  WordsPullUpMulti,
  ArrowPill,
  useIsMobile
} from '@/components/Motion';
import { IMG, ALT, WHATSAPP } from '@/lib/data';

/* PATRON HERO: mosaico bento modular.
   Seis celdas de distinto peso que entran con clip-path desde direcciones
   distintas; la celda mayor es una foto que SANGRA por el borde derecho del
   viewport (sin radio en ese lado). En movil el mosaico se apila en una columna
   y la foto grande pasa a banda full-bleed superior. */

const cellIn = (dir: 'l' | 'r' | 't' | 'b') => {
  const map = {
    l: 'inset(0 100% 0 0)',
    r: 'inset(0 0 0 100%)',
    t: 'inset(100% 0 0 0)',
    b: 'inset(0 0 100% 0)'
  } as const;
  return {
    initial: { clipPath: map[dir], opacity: 0.4 },
    animate: { clipPath: 'inset(0 0 0 0)', opacity: 1 }
  };
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const mobile = useIsMobile();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.14]);
  const softY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section id="top" ref={ref} className="relative bg-mist px-3 pb-6 pt-24 md:px-6 md:pt-32">
      <div className="mx-auto grid max-w-[1500px] gap-3 lg:grid-cols-12 lg:grid-rows-[auto_auto]">
        {/* Celda titular */}
        <motion.div
          {...cellIn('l')}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-bento bg-mist2 p-7 md:p-11 lg:col-span-7 lg:row-span-2"
        >
          <p className="flex items-center gap-2 font-display text-xs uppercase tracking-[0.18em] text-jade2">
            <span className="block h-1.5 w-1.5 rounded-full bg-apricot" />
            Laboratorio de piel / Barcelona
          </p>

          <h1 className="mt-7 font-display text-[13vw] font-medium leading-[0.92] tracking-tight2 text-ink lg:text-[5.3vw]">
            <WordsPullUpMulti
              segments={[
                { text: 'Primero' },
                { text: 'medimos,', italic: true },
                { text: 'despues' },
                { text: 'tratamos.', italic: true }
              ]}
            />
          </h1>

          <p className="mt-7 max-w-lg font-serif text-lg leading-relaxed text-ink/65">
            Un mapeo multiespectral convierte tu piel en datos: hidratacion, rojez, textura,
            pigmento y elasticidad. Solo despues se decide el protocolo, y se revisa a los noventa
            dias con las mismas metricas.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <ArrowPill href={WHATSAPP} tone="jade">
              Diagnostico gratuito
            </ArrowPill>
            <a
              href="#resultados"
              className="font-display text-sm text-ink/60 underline decoration-ink/25 underline-offset-4 transition-colors hover:text-ink"
            >
              Ver resultados medidos
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-3 border-t border-ink/10 pt-6">
            {[
              { k: '50 min', v: 'de mapeo inicial' },
              { k: '90 dias', v: 'revision con datos' },
              { k: '0 EUR', v: 'primera sesion' }
            ].map((s) => (
              <div key={s.k}>
                <p className="font-display text-xl font-medium tracking-tight2 md:text-2xl">{s.k}</p>
                <p className="font-serif text-sm text-ink/55">{s.v}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Celda foto principal: sangra por el borde derecho del viewport */}
        <motion.div
          {...cellIn('r')}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="relative -mr-3 h-[52vh] overflow-hidden rounded-l-bento md:-mr-6 lg:col-span-5 lg:row-span-2 lg:h-auto lg:min-h-[74vh]"
        >
          <motion.div style={mobile ? undefined : { scale: imgScale }} className="absolute inset-0">
            <Image
              src={IMG.heroMain}
              alt={ALT.heroMain}
              fill
              priority
              sizes="(max-width:1024px) 100vw, 42vw"
              className="object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />

          {/* tarjetas flotantes de vidrio */}
          <motion.div
            style={mobile ? undefined : { y: softY }}
            className="liquid-glass absolute bottom-5 left-5 right-5 rounded-bento p-5 md:bottom-7 md:left-7 md:right-auto md:w-[300px]"
          >
            <p className="font-display text-xs uppercase tracking-[0.16em] text-ink/55">
              Mapa de piel / paciente 0421
            </p>
            <div className="mt-4 space-y-3">
              {[
                { l: 'Hidratacion', v: 74 },
                { l: 'Rojez', v: 38 },
                { l: 'Textura', v: 61 }
              ].map((b, i) => (
                <div key={b.l}>
                  <div className="flex justify-between font-display text-[11px] text-ink/70">
                    <span>{b.l}</span>
                    <span>{b.v}</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full rounded-pill bg-ink/12">
                    <motion.span
                      className="block h-full rounded-pill bg-jade"
                      initial={{ width: 0 }}
                      animate={{ width: `${b.v}%` }}
                      transition={{ delay: 0.8 + i * 0.15, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <span className="absolute right-5 top-5 hidden animate-float-soft rounded-pill bg-apricot px-4 py-2 font-display text-xs text-ink md:block">
            Sin retoque digital
          </span>
        </motion.div>
      </div>

      {/* Fila inferior del mosaico */}
      <div className="mx-auto mt-3 grid max-w-[1500px] gap-3 md:grid-cols-3">
        <motion.div
          {...cellIn('b')}
          transition={{ duration: 0.9, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-[210px] overflow-hidden rounded-bento"
        >
          <Image src={IMG.heroSide} alt={ALT.heroSide} fill sizes="33vw" className="object-cover" />
        </motion.div>

        <motion.div
          {...cellIn('t')}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex h-[210px] flex-col justify-between rounded-bento bg-jade p-7 text-mist"
        >
          <p className="font-serif text-xl italic leading-snug">
            &laquo;La estetica sin medicion es cosmetica cara.&raquo;
          </p>
          <p className="font-display text-xs uppercase tracking-[0.16em] text-mist/60">
            Dra. Elena Prat / directora medica
          </p>
        </motion.div>

        <motion.div
          {...cellIn('b')}
          transition={{ duration: 0.9, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-[210px] overflow-hidden rounded-bento bg-mist2"
        >
          <Image
            src={IMG.heroDetail}
            alt={ALT.heroDetail}
            fill
            sizes="33vw"
            className="object-cover opacity-90"
          />
          <span className="absolute bottom-4 left-4 rounded-pill bg-mist/90 px-4 py-2 font-display text-xs text-ink">
            Formulacion propia
          </span>
        </motion.div>
      </div>
    </section>
  );
}
