'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IMG, ALT } from '@/lib/data';

/* Banda full-bleed con parallax GSAP ScrollTrigger y zoom de imagen ligado al scrub */

export default function GsapBand() {
  const root = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        layer.current,
        { yPercent: -10, scale: 1.12 },
        {
          yPercent: 10,
          scale: 1,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true }
        }
      );
      gsap.fromTo(
        text.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: root.current, start: 'top 70%' }
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="relative h-[44vh] w-full overflow-hidden md:h-[62vh]">
      <div ref={layer} className="absolute inset-0 h-[125%] -translate-y-[10%]">
        <Image src={IMG.ritual} alt={ALT.ritual} fill sizes="100vw" className="object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/35 to-transparent" />
      <div className="relative flex h-full items-center px-5 md:px-14">
        <p
          ref={text}
          className="max-w-3xl font-display text-[8vw] font-medium leading-[0.98] tracking-tight2 text-mist md:text-[3.4vw]"
        >
          Ninguna sesion se vende sin un numero que la justifique.
        </p>
      </div>
    </div>
  );
}
