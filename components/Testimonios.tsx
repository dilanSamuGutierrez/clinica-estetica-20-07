'use client';

import Image from 'next/image';
import { useState } from 'react';
import { motion, Reveal } from '@/components/Motion';
import { IMG, ALT } from '@/lib/data';

/* PATRON VALIDACION 2: reel de audio-testimonios simulados.
   Cada testimonio es una pista con forma de onda animada (barras); al pulsar
   play la onda se activa y se resalta la transcripcion. Retratos circulares. */

const TRACKS = [
  {
    id: 't1',
    name: 'Marta Ibarra',
    meta: '38 anos / textura y rojez',
    dur: '0:47',
    img: IMG.patient1,
    alt: ALT.patient1,
    quote:
      'Venia de dos clinicas donde me vendieron sesiones sueltas. Aqui lo primero que hicieron fue decirme que la mitad de lo que me habian hecho no me hacia falta.'
  },
  {
    id: 't2',
    name: 'Rosa Puig',
    meta: '52 anos / manchas',
    dur: '1:12',
    img: IMG.patient2,
    alt: ALT.patient2,
    quote:
      'Lo que mas me sorprendio fue la revision de los noventa dias con los numeros al lado de las fotos. No hubo que fiarse de la impresion de nadie.'
  },
  {
    id: 't3',
    name: 'Jordi Sala',
    meta: '45 anos / firmeza',
    dur: '0:39',
    img: IMG.patient3,
    alt: ALT.patient3,
    quote:
      'Entre pensando que esto no era para hombres y sali con un plan de cuatro visitas al ano que puedo mantener sin que se entere nadie.'
  }
];

const BARS = 34;

export default function Testimonios() {
  const [playing, setPlaying] = useState<string | null>('t1');

  return (
    <section className="bg-mist px-3 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-[1500px]">
        <Reveal>
          <div className="mb-9 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 className="font-display text-[10vw] font-medium leading-[0.95] tracking-tight2 md:text-[4.4vw]">
              Escuchalo <span className="font-serif italic text-jade">de ellos</span>
            </h2>
            <p className="max-w-sm font-serif text-[15px] leading-relaxed text-ink/60">
              Tres conversaciones grabadas en la revision de los noventa dias, con permiso expreso.
              En el prototipo el audio esta simulado.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-3">
          {TRACKS.map((t, i) => {
            const on = playing === t.id;
            return (
              <Reveal key={t.id} delay={i * 0.07}>
                <div
                  className={`grid gap-6 rounded-bento p-6 transition-colors md:grid-cols-[auto_1fr_auto] md:items-center md:p-8 ${
                    on ? 'bg-ink text-mist' : 'bg-mist2 text-ink'
                  }`}
                >
                  <div className="flex items-center gap-5">
                    <button
                      onClick={() => setPlaying(on ? null : t.id)}
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full transition-colors ${
                        on ? 'bg-apricot text-ink' : 'bg-ink text-mist'
                      }`}
                      aria-label={`${on ? 'Pausar' : 'Reproducir'} testimonio de ${t.name}`}
                    >
                      {on ? (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                          <rect x="6" y="5" width="4" height="14" />
                          <rect x="14" y="5" width="4" height="14" />
                        </svg>
                      ) : (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                          <path d="M8 5l12 7-12 7z" />
                        </svg>
                      )}
                    </button>
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full">
                      <Image src={t.img} alt={t.alt} fill sizes="56px" className="object-cover" />
                    </div>
                    <div className="min-w-[150px]">
                      <p className="font-display text-lg font-medium tracking-tight2">{t.name}</p>
                      <p className={`font-serif text-sm ${on ? 'text-mist/60' : 'text-ink/55'}`}>
                        {t.meta}
                      </p>
                    </div>
                  </div>

                  <div>
                    <div className="flex h-10 items-center gap-[3px]" aria-hidden>
                      {Array.from({ length: BARS }).map((_, b) => (
                        <motion.span
                          key={b}
                          className={`block w-full rounded-pill ${on ? 'bg-apricot' : 'bg-ink/20'}`}
                          style={{
                            height: `${18 + ((b * 37) % 62)}%`,
                            transformOrigin: 'center',
                            animation: on ? `wave-bar 1s ease-in-out ${b * 0.045}s infinite` : 'none'
                          }}
                        />
                      ))}
                    </div>
                    <p
                      className={`mt-4 max-w-2xl font-serif text-[16px] leading-relaxed transition-opacity ${
                        on ? 'text-mist/85 opacity-100' : 'text-ink/60 opacity-70'
                      }`}
                    >
                      &laquo;{t.quote}&raquo;
                    </p>
                  </div>

                  <span
                    className={`font-display text-sm ${on ? 'text-mist/50' : 'text-ink/40'}`}
                  >
                    {t.dur}
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
