'use client';

import { useState } from 'react';
import { motion, Reveal, ArrowPill } from '@/components/Motion';
import { FAQS, WHATSAPP } from '@/lib/data';

/* PATRON FAQ: dos columnas independientes.
   Las preguntas se reparten en dos columnas que abren de forma autonoma (se puede
   tener una abierta en cada columna), con una celda de contacto al final. En movil
   colapsa a una sola columna manteniendo el mismo comportamiento. */

export default function Faq() {
  const [openA, setOpenA] = useState(0);
  const [openB, setOpenB] = useState(-1);
  const half = Math.ceil(FAQS.length / 2);
  const colA = FAQS.slice(0, half);
  const colB = FAQS.slice(half);

  const Col = ({
    items,
    open,
    setOpen,
    offset
  }: {
    items: typeof FAQS;
    open: number;
    setOpen: (n: number) => void;
    offset: number;
  }) => (
    <div className="grid gap-3">
      {items.map((f, i) => {
        const on = open === i;
        return (
          <div
            key={f.q}
            className={`rounded-bento transition-colors ${on ? 'bg-ink text-mist' : 'bg-mist2 text-ink'}`}
          >
            <button
              onClick={() => setOpen(on ? -1 : i)}
              aria-expanded={on}
              className="flex w-full items-start justify-between gap-5 p-6 text-left"
            >
              <span className="flex gap-4">
                <span className={`font-display text-xs ${on ? 'text-apricot' : 'text-ink/35'}`}>
                  {String(offset + i + 1).padStart(2, '0')}
                </span>
                <span className="font-display text-lg font-medium leading-snug tracking-tight2 md:text-xl">
                  {f.q}
                </span>
              </span>
              <span
                className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-transform ${
                  on ? 'rotate-45 bg-apricot text-ink' : 'bg-ink/8 text-ink'
                }`}
              >
                +
              </span>
            </button>
            <motion.div
              initial={false}
              animate={{ height: on ? 'auto' : 0, opacity: on ? 1 : 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <p className="px-6 pb-6 pl-[52px] font-serif text-[16px] leading-relaxed text-mist/75">
                {f.a}
              </p>
            </motion.div>
          </div>
        );
      })}
    </div>
  );

  return (
    <section id="faq" className="bg-mist px-3 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-[1500px]">
        <Reveal>
          <h2 className="max-w-2xl font-display text-[10vw] font-medium leading-[0.95] tracking-tight2 md:text-[4.4vw]">
            Lo que preguntan <span className="font-serif italic text-jade">antes de entrar</span>
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-3 lg:grid-cols-2">
          <Col items={colA} open={openA} setOpen={setOpenA} offset={0} />
          <div className="grid gap-3">
            <Col items={colB} open={openB} setOpen={setOpenB} offset={half} />
            <div className="dotgrid flex flex-col justify-between gap-5 rounded-bento bg-mist2 p-7">
              <p className="font-serif text-xl italic leading-snug text-ink/80">
                Si tu duda no esta aqui, escribe. Contesta el equipo clinico, no un formulario
                automatico.
              </p>
              <ArrowPill href={WHATSAPP} tone="jade">
                Preguntar por WhatsApp
              </ArrowPill>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
