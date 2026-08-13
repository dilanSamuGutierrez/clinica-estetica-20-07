'use client';

import Image from 'next/image';
import { useState } from 'react';
import { motion, AnimatePresence, Reveal, Counter, ArrowPill } from '@/components/Motion';
import { IMG, ALT, WHATSAPP } from '@/lib/data';

/* PATRON OFERTA: configurador con resumen sticky.
   El paciente compone su plan anadiendo modulos; el panel lateral se mantiene
   pegado, lista lo elegido y actualiza el total con contador animado. Incluye la
   ficha de la doctora con retrato a sangre en el borde de la celda. */

const MODULES = [
  { id: 'm1', name: 'Mapeo multiespectral', price: 0, note: 'Obligatorio y gratuito', fixed: true },
  { id: 'm2', name: 'Renovacion fraccionada (4 sesiones)', price: 890, note: 'Textura, poro y cicatriz' },
  { id: 'm3', name: 'Despigmentacion progresiva (6 sesiones)', price: 740, note: 'Manchas y tono' },
  { id: 'm4', name: 'Bioestimulacion de colageno (3 sesiones)', price: 960, note: 'Firmeza y ovalo' },
  { id: 'm5', name: 'Protocolo domiciliario 6 meses', price: 210, note: 'Formulacion propia' },
  { id: 'm6', name: 'Mantenimiento anual + 2 mapeos', price: 480, note: 'Sostiene el resultado' }
];

export default function Oferta() {
  const [sel, setSel] = useState<string[]>(['m1', 'm2']);
  const total = MODULES.filter((m) => sel.includes(m.id)).reduce((a, b) => a + b.price, 0);
  const monthly = Math.round(total / 12);

  function toggle(id: string, fixed?: boolean) {
    if (fixed) return;
    setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  }

  return (
    <section id="oferta" className="bg-mist px-3 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-[1500px]">
        <Reveal>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-2xl font-display text-[10vw] font-medium leading-[0.95] tracking-tight2 md:text-[4.4vw]">
              Construye tu plan y <span className="font-serif italic text-jade">mira el precio</span>{' '}
              cambiar
            </h2>
            <p className="max-w-xs font-serif text-[15px] leading-relaxed text-ink/65">
              Sin paquetes cerrados. Aqui esta todo lo que cobramos, con el precio a la vista antes
              de pisar la consulta.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-3 lg:grid-cols-[1.35fr_0.85fr] lg:items-start">
          <div className="grid gap-3">
            {MODULES.map((m, i) => {
              const on = sel.includes(m.id);
              return (
                <Reveal key={m.id} delay={i * 0.05}>
                  <button
                    onClick={() => toggle(m.id, m.fixed)}
                    className={`flex w-full items-center justify-between gap-5 rounded-bento p-6 text-left transition-colors ${
                      on ? 'bg-jade text-mist' : 'bg-mist2 text-ink hover:bg-ink/8'
                    } ${m.fixed ? 'cursor-default' : ''}`}
                    aria-pressed={on}
                  >
                    <span className="flex items-center gap-5">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${
                          on ? 'border-mist/50 bg-mist text-jade' : 'border-ink/25 text-transparent'
                        }`}
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
                          <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.4" />
                        </svg>
                      </span>
                      <span>
                        <span className="block font-display text-lg font-medium tracking-tight2 md:text-xl">
                          {m.name}
                        </span>
                        <span className={`block font-serif text-sm ${on ? 'text-mist/70' : 'text-ink/55'}`}>
                          {m.note}
                        </span>
                      </span>
                    </span>
                    <span className="shrink-0 font-display text-xl font-medium tracking-tight2 md:text-2xl">
                      {m.price === 0 ? 'Gratis' : `${m.price} EUR`}
                    </span>
                  </button>
                </Reveal>
              );
            })}
          </div>

          {/* Resumen sticky */}
          <div className="lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-bento bg-ink text-mist">
              <div className="p-7">
                <p className="font-display text-xs uppercase tracking-[0.18em] text-apricot">
                  Tu plan
                </p>
                <p className="mt-5 font-display text-6xl font-medium tracking-tight2 md:text-7xl">
                  <Counter to={total} key={total} />
                  <span className="text-2xl text-mist/60"> EUR</span>
                </p>
                <p className="mt-1 font-serif text-[15px] text-mist/60">
                  o {monthly} EUR al mes en 12 cuotas sin intereses
                </p>

                <ul className="mt-6 space-y-2 border-t border-mist/12 pt-5">
                  <AnimatePresence initial={false}>
                    {MODULES.filter((m) => sel.includes(m.id)).map((m) => (
                      <motion.li
                        key={m.id}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 12 }}
                        className="flex justify-between gap-4 font-serif text-[15px] text-mist/75"
                      >
                        <span>{m.name}</span>
                        <span className="shrink-0">{m.price === 0 ? '0' : m.price}</span>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>

                <div className="mt-7">
                  <ArrowPill href={WHATSAPP} tone="light">
                    Reservar diagnostico
                  </ArrowPill>
                </div>
              </div>

              {/* Ficha de la doctora, retrato a sangre en el borde inferior */}
              <div className="relative mt-4 h-56 w-full">
                <Image src={IMG.doctor} alt={ALT.doctor} fill sizes="400px" className="object-cover object-top" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />
                <div className="absolute bottom-4 left-6 right-6">
                  <p className="font-display text-lg font-medium tracking-tight2">Dra. Elena Prat</p>
                  <p className="font-serif text-sm italic text-mist/65">
                    Directora medica / col. 08-2214. Firma todos los diagnosticos.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
