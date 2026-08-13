'use client';

/* Marquee de tecnologias/certificaciones con tipografia distinta por item (Halo) */
const ITEMS = [
  { t: 'Multiespectral', c: 'font-display font-medium text-2xl md:text-4xl tracking-tight2' },
  { t: 'Fraccionado', c: 'font-serif italic text-3xl md:text-5xl' },
  { t: 'ISO 13485', c: 'font-display font-bold text-xl md:text-3xl tracking-[0.22em]' },
  { t: 'Dermatologia', c: 'font-serif text-2xl md:text-4xl' },
  { t: 'RADIOFRECUENCIA', c: 'font-display text-lg md:text-2xl tracking-[0.3em]' },
  { t: 'Bioestimulacion', c: 'font-serif italic text-3xl md:text-5xl text-jade2' }
];

export default function MarqueeLab() {
  const track = [...ITEMS, ...ITEMS];
  return (
    <div className="overflow-hidden border-y border-ink/10 bg-mist2 py-6">
      <div className="flex w-max animate-marquee-lab items-center gap-12 whitespace-nowrap px-6">
        {track.map((it, i) => (
          <span key={i} className="flex items-center gap-12 text-ink/75">
            <span className={it.c}>{it.t}</span>
            <span className="block h-1.5 w-1.5 rounded-full bg-apricot" />
          </span>
        ))}
      </div>
    </div>
  );
}
