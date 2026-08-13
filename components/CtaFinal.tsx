'use client';

import Image from 'next/image';
import { useRef, useState, FormEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useIsMobile, WordsPullUpMulti } from '@/components/Motion';
import { IMG, ALT, WHATSAPP } from '@/lib/data';

/* PATRON CTA FINAL: pantalla completa con imagen a sangre y tarjeta de reserva
   flotante que reacciona levemente al raton (parallax con springs). Formulario en
   dos pasos inline dentro de la tarjeta de vidrio. En movil la tarjeta se fija
   debajo de la imagen, sin parallax. */

export default function CtaFinal() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState('Textura y rojez');
  const [slot, setSlot] = useState('Manana');
  const [sent, setSent] = useState(false);

  const mobile = useIsMobile(1024);
  const wrap = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 18 });

  function onMove(e: React.MouseEvent) {
    const el = wrap.current;
    if (!el || mobile) return;
    const r = el.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
      return;
    }
    setSent(true);
  }

  return (
    <section
      id="cta"
      ref={wrap}
      onMouseMove={onMove}
      className="grain-soft relative flex min-h-[92vh] w-full items-center overflow-hidden px-3 py-16 md:px-6"
    >
      <div className="absolute inset-0">
        <Image src={IMG.ctaBg} alt={ALT.ctaBg} fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-ink/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/50 to-ink/25" />
      </div>

      <div className="relative mx-auto grid w-full max-w-[1500px] gap-8 lg:grid-cols-[1fr_460px] lg:items-center">
        <div className="text-mist">
          <p className="font-display text-xs uppercase tracking-[0.18em] text-apricot">
            Ultimo paso / 3 huecos esta semana
          </p>
          <h2 className="mt-5 max-w-3xl font-display text-[12vw] font-medium leading-[0.94] tracking-tight2 md:text-[5vw]">
            <WordsPullUpMulti
              segments={[{ text: 'Empieza por' }, { text: 'saber como', italic: true }, { text: 'esta tu piel' }]}
            />
          </h2>
          <p className="mt-6 max-w-lg font-serif text-lg leading-relaxed text-mist/85">
            Cincuenta minutos, sin coste y sin compromiso. Sales con el mapa de tu piel impreso y
            con el plan valorado, decidas o no seguir con nosotros.
          </p>

          <div className="mt-9 grid max-w-xl gap-3 sm:grid-cols-3">
            {[
              { k: 'Donde', v: 'Carrer de la Llum 22, Barcelona' },
              { k: 'Cuando', v: 'Lun-Vie 09:00-20:00 / Sab 10:00-14:00' },
              { k: 'Metro', v: 'L3 Fontana, 4 min andando' }
            ].map((x) => (
              <div key={x.k} className="glass-dark rounded-bento border border-mist/12 p-4 text-mist">
                <p className="font-display text-[11px] uppercase tracking-[0.16em] text-apricot/90">
                  {x.k}
                </p>
                <p className="mt-1 font-serif text-[15px] leading-snug text-mist/90">{x.v}</p>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          style={mobile ? undefined : { rotateX: rx, rotateY: ry, transformPerspective: 1200 }}
          className="liquid-glass rounded-bento p-7 md:p-9"
        >
          {sent ? (
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
              <p className="font-display text-3xl font-medium tracking-tight2 text-ink">
                Reserva anotada
              </p>
              <p className="mt-3 font-serif text-[16px] leading-relaxed text-ink/70">
                Gracias {name || ''}. Te confirmamos por telefono la franja de {slot.toLowerCase()}{' '}
                para trabajar sobre {goal.toLowerCase()}. Es un prototipo: no se envia ningun dato
                real.
              </p>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-block rounded-pill bg-jade px-6 py-3 font-display text-sm text-mist"
              >
                Escribir mientras tanto
              </a>
            </motion.div>
          ) : (
            <form onSubmit={submit}>
              <div className="flex items-center justify-between">
                <p className="font-display text-xs uppercase tracking-[0.16em] text-ink/55">
                  Paso {step} de 2
                </p>
                <div className="flex gap-1">
                  {[1, 2].map((s) => (
                    <span
                      key={s}
                      className={`block h-1.5 w-8 rounded-pill ${step >= s ? 'bg-jade' : 'bg-ink/15'}`}
                    />
                  ))}
                </div>
              </div>

              {step === 1 ? (
                <motion.div initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} className="mt-6">
                  <p className="font-display text-2xl font-medium tracking-tight2 text-ink">
                    Que quieres trabajar?
                  </p>
                  <div className="mt-4 grid gap-2">
                    {['Textura y rojez', 'Manchas y tono', 'Firmeza y ovalo', 'No lo se aun'].map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setGoal(g)}
                        className={`rounded-pill px-5 py-3 text-left font-display text-sm transition-colors ${
                          goal === g ? 'bg-ink text-mist' : 'bg-ink/6 text-ink/70 hover:bg-ink/12'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} className="mt-6">
                  <p className="font-display text-2xl font-medium tracking-tight2 text-ink">
                    Como te llamamos?
                  </p>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nombre"
                    className="mt-4 w-full rounded-pill bg-ink/6 px-5 py-3 font-display text-sm text-ink outline-none placeholder:text-ink/40"
                  />
                  <input
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Telefono"
                    inputMode="tel"
                    className="mt-2 w-full rounded-pill bg-ink/6 px-5 py-3 font-display text-sm text-ink outline-none placeholder:text-ink/40"
                  />
                  <div className="mt-3 flex gap-2">
                    {['Manana', 'Tarde'].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSlot(s)}
                        className={`flex-1 rounded-pill px-4 py-3 font-display text-sm transition-colors ${
                          slot === s ? 'bg-jade text-mist' : 'bg-ink/6 text-ink/70'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              <button
                type="submit"
                className="group mt-6 flex w-full items-center justify-between rounded-pill bg-ink py-2 pl-7 pr-2 font-display text-base text-mist"
              >
                {step === 1 ? 'Continuar' : 'Reservar diagnostico'}
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-apricot text-ink">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </span>
              </button>

              {step === 2 && (
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="mt-3 w-full font-display text-xs text-ink/50 underline underline-offset-4"
                >
                  Volver al paso anterior
                </button>
              )}
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
