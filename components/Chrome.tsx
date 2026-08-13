'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WHATSAPP } from '@/lib/data';
import { ArrowPill } from '@/components/Motion';

const LINKS = [
  { label: 'Metodo', href: '#solucion' },
  { label: 'Resultados', href: '#resultados' },
  { label: 'Planes', href: '#oferta' },
  { label: 'Preguntas', href: '#faq' }
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[70] px-3 pt-3 md:px-6 md:pt-5">
        <div
          className={`mx-auto flex max-w-[1500px] items-center justify-between rounded-pill px-3 py-2 transition-all duration-300 md:px-4 ${
            scrolled ? 'liquid-glass' : 'bg-transparent'
          }`}
        >
          <a href="#top" className="flex items-center gap-2 pl-2" aria-label="LUMA LAB, inicio">
            <span className="block h-6 w-6 rounded-full bg-jade" />
            <span className="font-display text-lg font-medium tracking-tight2">
              LUMA<span className="text-jade2"> LAB</span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-pill px-4 py-2 font-display text-sm text-ink/70 transition-colors hover:bg-ink/5 hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-2 rounded-pill bg-ink/5 px-3 py-2 font-display text-[11px] text-ink/60 md:flex">
              <span className="block h-1.5 w-1.5 rounded-full bg-apricot" />
              3 huecos esta semana
            </span>
            <div className="hidden md:block">
              <ArrowPill href={WHATSAPP} tone="ink" className="!text-sm">
                Diagnostico gratis
              </ArrowPill>
            </div>
            <button
              onClick={() => setOpen(true)}
              className="rounded-pill bg-ink px-5 py-3 font-display text-sm text-mist lg:hidden"
              aria-label="Abrir menu"
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[90] flex flex-col bg-mist p-4 lg:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-medium">LUMA LAB</span>
              <button
                onClick={() => setOpen(false)}
                className="rounded-pill bg-ink px-5 py-3 font-display text-sm text-mist"
              >
                Cerrar
              </button>
            </div>
            <nav className="mt-8 grid gap-3">
              {LINKS.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.06 }}
                  className="rounded-bento bg-mist2 px-6 py-7 font-display text-3xl font-medium tracking-tight2"
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="mt-auto rounded-bento bg-jade px-6 py-6 text-center font-display text-xl text-mist"
            >
              Reservar diagnostico gratuito
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function FloatingUI() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 800);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <div className="fixed bottom-5 right-4 z-[75] flex flex-col items-end gap-3">
      <AnimatePresence>
        {show && (
          <motion.button
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="liquid-glass flex h-12 w-12 items-center justify-center rounded-full text-ink"
            aria-label="Volver arriba"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M12 19V5M12 5l-6 6M12 5l6 6" stroke="currentColor" strokeWidth="2" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href={WHATSAPP}
        target="_blank"
        rel="noreferrer"
        className="flex h-14 items-center gap-2 rounded-pill bg-jade px-5 font-display text-sm text-mist shadow-[0_16px_40px_-16px_rgba(15,77,60,0.8)] transition-transform hover:scale-105"
        aria-label="Escribir por WhatsApp"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.06c-.24.68-1.42 1.32-1.95 1.36-.5.04-.98.22-3.3-.69-2.78-1.09-4.54-3.95-4.68-4.13-.13-.18-1.11-1.48-1.11-2.82s.7-2 .95-2.28c.25-.27.54-.34.72-.34h.52c.17 0 .4-.06.62.47.24.57.8 1.98.87 2.12.07.14.12.3.02.48-.44.86-.91 1.06-.62 1.56.71 1.22 1.42 1.9 2.48 2.46.19.1.31.08.42-.05.12-.14.5-.58.63-.78.13-.2.26-.16.44-.1.18.07 1.16.55 1.36.65.2.1.33.15.38.23.05.09.05.5-.19 1.18Z" />
        </svg>
        WhatsApp
      </a>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-mist px-3 pb-6 pt-10 md:px-6">
      <div className="mx-auto max-w-[1500px] overflow-hidden rounded-bento bg-ink text-mist">
        <div className="grid gap-10 p-8 md:grid-cols-[1.5fr_1fr_1fr_1fr] md:p-12">
          <div>
            <p className="font-display text-3xl font-medium tracking-tight2">
              LUMA<span className="text-apricot"> LAB</span>
            </p>
            <p className="mt-4 max-w-xs font-serif text-[15px] leading-relaxed text-mist/60">
              Laboratorio de piel. Diagnostico medido, protocolos por objetivos y revision de
              resultados a los noventa dias.
            </p>
          </div>
          <div>
            <p className="font-display text-xs uppercase tracking-[0.18em] text-apricot">Clinica</p>
            <p className="mt-4 font-serif text-[15px] leading-relaxed text-mist/70">
              Carrer de la Llum 22
              <br />
              08006 Barcelona
              <br />
              +34 600 987 654
            </p>
          </div>
          <div>
            <p className="font-display text-xs uppercase tracking-[0.18em] text-apricot">Horario</p>
            <p className="mt-4 font-serif text-[15px] leading-relaxed text-mist/70">
              Lun a Vie 09:00 - 20:00
              <br />
              Sab 10:00 - 14:00
              <br />
              Diagnostico: cita previa
            </p>
          </div>
          <div>
            <p className="font-display text-xs uppercase tracking-[0.18em] text-apricot">Protocolos</p>
            <ul className="mt-4 space-y-1 font-serif text-[15px] text-mist/70">
              <li>Mapeo multiespectral</li>
              <li>Renovacion fraccionada</li>
              <li>Textura y rojez</li>
              <li>Mantenimiento anual</li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-2 border-t border-mist/12 px-8 py-5 font-display text-[11px] text-mist/45 md:flex-row md:items-center md:justify-between md:px-12">
          <span>Prototipo DILNIC Studio 2026 - contenido demostrativo</span>
          <span>Aviso legal / Privacidad / Cookies</span>
        </div>
      </div>
    </footer>
  );
}
