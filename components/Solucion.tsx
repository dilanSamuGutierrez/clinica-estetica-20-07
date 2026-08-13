'use client';

import Image from 'next/image';
import { useState } from 'react';
import { motion, AnimatePresence, Reveal, ArrowPill } from '@/components/Motion';
import { IMG, ALT, WHATSAPP } from '@/lib/data';

/* PATRON SOLUCION: bento filtrable con reordenado animado.
   Tres objetivos (chips) filtran y REORDENAN las celdas con layout animation
   de Framer Motion; los tamanos de celda cambian segun relevancia, de modo que
   la composicion del bento se reconstruye en cada filtro. */

type Item = {
  id: string;
  title: string;
  desc: string;
  tags: string[];
  span: string;
  img?: string;
  alt?: string;
  tone: string;
};

const ITEMS: Item[] = [
  {
    id: 'i1',
    title: 'Mapeo multiespectral',
    desc: 'Cinco longitudes de onda para leer pigmento, vascular y textura por separado. Es el punto cero de todo plan.',
    tags: ['textura', 'manchas', 'firmeza'],
    span: 'md:col-span-2 md:row-span-2',
    img: IMG.device,
    alt: ALT.device,
    tone: 'bg-ink text-mist'
  },
  {
    id: 'i2',
    title: 'Renovacion fraccionada',
    desc: 'Laser por columnas microscopicas: renueva sin desactivar la barrera. Dos dias de rojez controlada.',
    tags: ['textura', 'manchas'],
    span: '',
    tone: 'bg-mist2 text-ink'
  },
  {
    id: 'i3',
    title: 'Bioestimulacion dirigida',
    desc: 'Induce colageno tipo I en las zonas donde el mapa marca perdida, no en toda la cara por defecto.',
    tags: ['firmeza'],
    span: '',
    tone: 'bg-jade text-mist'
  },
  {
    id: 'i4',
    title: 'Protocolo de rojez',
    desc: 'Combinacion vascular y antiinflamatoria pautada por fases, con control de disparadores en casa.',
    tags: ['textura'],
    span: 'md:col-span-2',
    img: IMG.ritual,
    alt: ALT.ritual,
    tone: 'bg-mist2 text-ink'
  },
  {
    id: 'i5',
    title: 'Despigmentacion progresiva',
    desc: 'Sin rebote estacional: se calibra la dosis segun el indice de melanina medido cada tres semanas.',
    tags: ['manchas'],
    span: '',
    tone: 'bg-lilac text-ink'
  },
  {
    id: 'i6',
    title: 'Mantenimiento anual',
    desc: 'Cuatro visitas al ano y dos mapeos de control. Lo que sostiene el resultado cuando ya se ha logrado.',
    tags: ['textura', 'manchas', 'firmeza'],
    span: '',
    tone: 'bg-apricot text-ink'
  }
];

const FILTERS = [
  { id: 'todo', label: 'Ver todo' },
  { id: 'textura', label: 'Textura y rojez' },
  { id: 'manchas', label: 'Manchas y tono' },
  { id: 'firmeza', label: 'Firmeza' }
];

export default function Solucion() {
  const [f, setF] = useState('todo');
  const list = f === 'todo' ? ITEMS : ITEMS.filter((i) => i.tags.includes(f));

  return (
    <section id="solucion" className="bg-mist px-3 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-[1500px]">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-2xl font-display text-[10vw] font-medium leading-[0.95] tracking-tight2 md:text-[4.4vw]">
              Un metodo que <span className="font-serif italic text-jade">se reordena</span> segun tu
              objetivo
            </h2>
            <ArrowPill href={WHATSAPP} tone="ink">
              Pedir mi plan
            </ArrowPill>
          </div>
        </Reveal>

        <div className="mt-9 flex flex-wrap gap-2">
          {FILTERS.map((x) => (
            <button
              key={x.id}
              onClick={() => setF(x.id)}
              className={`rounded-pill px-5 py-3 font-display text-sm transition-colors ${
                f === x.id ? 'bg-ink text-mist' : 'bg-mist2 text-ink/65 hover:bg-ink/10'
              }`}
            >
              {x.label}
            </button>
          ))}
        </div>

        <motion.div layout className="mt-6 grid auto-rows-[190px] grid-cols-1 gap-3 md:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((it) => (
              <motion.article
                key={it.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -5 }}
                className={`group relative overflow-hidden rounded-bento p-6 ${it.span} ${it.tone}`}
              >
                {it.img && (
                  <div className="absolute inset-0">
                    <Image
                      src={it.img}
                      alt={it.alt || ''}
                      fill
                      sizes="(max-width:768px) 100vw, 50vw"
                      className="object-cover opacity-45 transition-transform duration-700 group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
                  </div>
                )}
                <div className="relative flex h-full flex-col justify-end">
                  <p className="font-display text-2xl font-medium leading-tight tracking-tight2">
                    {it.title}
                  </p>
                  <p className="mt-2 max-w-md font-serif text-[15px] leading-relaxed opacity-80">
                    {it.desc}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
