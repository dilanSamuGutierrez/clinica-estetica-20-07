'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { motion, Reveal } from '@/components/Motion';
import { IMG, ALT } from '@/lib/data';

/* PATRON SECCION VISUAL DEL NICHO: comparador ANTES/DESPUES con cortina VERTICAL
   arrastrable, en formato panoramico a sangre completa (edge-to-edge), mas una
   tira inferior de miniaturas que cambia de caso. La cortina se arrastra de arriba
   a abajo, no de izquierda a derecha. Funciona con raton y con dedo. */

const CASES = [
  {
    id: 'r1',
    name: 'Textura y poro / 44 anos',
    protocol: 'Renovacion fraccionada, 4 sesiones',
    span: '5 meses',
    metric: '+38% textura',
    before: IMG.before,
    after: IMG.after,
    altB: ALT.before,
    altA: ALT.after
  },
  {
    id: 'r2',
    name: 'Manchas post-solares / 51 anos',
    protocol: 'Despigmentacion progresiva, 6 sesiones',
    span: '7 meses',
    metric: '-52% indice melanina',
    before: IMG.before2,
    after: IMG.after2,
    altB: ALT.before2,
    altA: ALT.after2
  }
];

export default function Resultados() {
  const [idx, setIdx] = useState(0);
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const c = CASES[idx];

  function move(clientY: number) {
    const el = box.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const p = ((clientY - r.top) / r.height) * 100;
    setPos(Math.min(96, Math.max(4, p)));
  }

  return (
    <section id="resultados" className="bg-mist py-16 md:py-24">
      <div className="mx-auto mb-8 max-w-[1500px] px-3 md:px-6">
        <Reveal>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <h2 className="font-display text-[10vw] font-medium leading-[0.95] tracking-tight2 md:text-[4.4vw]">
              Antes y despues,
              <br />
              <span className="font-serif italic text-jade">medidos</span>
            </h2>
            <p className="max-w-sm font-serif text-[15px] leading-relaxed text-ink/65">
              Arrastra la cortina hacia arriba o hacia abajo. Misma luz, misma distancia focal y
              cero maquillaje en ambas fotos.
            </p>
          </div>
        </Reveal>
      </div>

      {/* Comparador vertical a sangre completa */}
      <div
        ref={box}
        onMouseMove={(e) => e.buttons === 1 && move(e.clientY)}
        onMouseDown={(e) => move(e.clientY)}
        onTouchMove={(e) => move(e.touches[0].clientY)}
        className="bleed-full relative h-[70vh] cursor-ns-resize select-none overflow-hidden md:h-[86vh]"
      >
        <Image src={c.after} alt={c.altA} fill priority sizes="100vw" className="object-cover" />

        <div className="absolute inset-0" style={{ clipPath: `inset(0 0 ${100 - pos}% 0)` }}>
          <Image src={c.before} alt={c.altB} fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-ink/10" />
        </div>

        {/* Manilla de la cortina */}
        <div className="pointer-events-none absolute inset-x-0" style={{ top: `${pos}%` }}>
          <div className="h-px w-full bg-mist/90" />
          <div className="mx-auto -mt-5 flex h-10 w-28 items-center justify-center gap-2 rounded-pill bg-mist text-ink shadow-lg">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M12 4v16M6 9l6-5 6 5M6 15l6 5 6-5" stroke="currentColor" strokeWidth="2" />
            </svg>
            <span className="font-display text-[11px]">arrastra</span>
          </div>
        </div>

        <span className="pointer-events-none absolute left-4 top-5 rounded-pill bg-ink/70 px-4 py-2 font-display text-xs text-mist md:left-10">
          Antes
        </span>
        <span className="pointer-events-none absolute bottom-24 right-4 rounded-pill bg-mist/85 px-4 py-2 font-display text-xs text-ink md:right-10">
          Despues
        </span>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-4 md:p-10">
          <div className="mx-auto flex max-w-[1500px] flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="text-mist">
              <p className="font-display text-2xl font-medium tracking-tight2 md:text-4xl">{c.name}</p>
              <p className="mt-1 font-serif text-[15px] italic text-mist/75">{c.protocol}</p>
            </div>
            <div className="flex gap-2">
              <span className="rounded-pill bg-mist/15 px-4 py-2 font-display text-xs text-mist">
                {c.span}
              </span>
              <span className="rounded-pill bg-apricot px-4 py-2 font-display text-xs text-ink">
                {c.metric}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Tira de casos */}
      <div className="mx-auto mt-4 flex max-w-[1500px] gap-3 px-3 md:px-6">
        {CASES.map((x, i) => (
          <button
            key={x.id}
            onClick={() => {
              setIdx(i);
              setPos(50);
            }}
            className={`relative h-24 flex-1 overflow-hidden rounded-bento transition-all md:h-32 ${
              idx === i ? 'ring-2 ring-jade' : 'opacity-60 hover:opacity-100'
            }`}
          >
            <Image src={x.after} alt={x.altA} fill sizes="50vw" className="object-cover" />
            <span className="absolute bottom-2 left-3 rounded-pill bg-mist/90 px-3 py-1 font-display text-[11px] text-ink">
              Caso 0{i + 1}
            </span>
          </button>
        ))}
        <div className="hidden flex-1 items-center rounded-bento bg-mist2 px-6 md:flex">
          <p className="font-serif text-[15px] leading-relaxed text-ink/60">
            Todos los casos publicados cuentan con consentimiento firmado y ficha de metricas
            disponible en consulta.
          </p>
        </div>
      </div>

      {/* Equipo, banda a sangre */}
      <div className="bleed-full mt-12 h-[36vh] overflow-hidden md:h-[52vh]">
        <div className="relative h-full w-full">
          <Image src={IMG.team} alt={ALT.team} fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-ink/40" />
          <div className="absolute inset-0 flex items-center px-5 md:px-14">
            <div className="text-mist">
              <p className="font-display text-xs uppercase tracking-[0.18em] text-mist/60">
                Equipo medico
              </p>
              <p className="mt-3 max-w-2xl font-display text-[7vw] font-medium leading-[0.98] tracking-tight2 md:text-[3.2vw]">
                Cinco profesionales colegiados. Cada protocolo lleva nombre y firma.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
