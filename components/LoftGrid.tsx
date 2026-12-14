'use client';
import { useState } from 'react';
import { href } from '@/lib/base';
import { FILTERS, LOFTS } from '@/lib/data';
import { Img, Tag } from './ui';

const os = (n: number) => `${n} ${n === 1 ? 'osoby' : 'osób'}`;

/** All six lofts, filtered by what matters to you. Nothing is filtered until you pick. */
export default function LoftGrid() {
  const [f, setF] = useState<string | null>(null);
  const ok = (t: string[], g: number) => !f || (f === '2' ? g === 2 : t.includes(f));
  const n = LOFTS.filter(l => ok(l.tags, l.guests)).length;
  return (
    <>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <div className="chips" role="group" aria-label="Filtr">{FILTERS.filter(([k]) => k !== 'all').map(([k, l]) => <button key={k} className="chip" aria-pressed={f === k} onClick={() => setF(f === k ? null : k)}>{l}</button>)}</div>
        <span className="lb" aria-live="polite">{f ? `pasuje ${n} z 6` : 'wszystkie 6'}</span>
      </div>
      <div className="lofts">{LOFTS.map(l => (
        <a key={l.id} href={href(`/lofty/${l.id}/`)} className={`lcard${ok(l.tags, l.guests) ? '' : ' off'}`} aria-hidden={!ok(l.tags, l.guests)} tabIndex={ok(l.tags, l.guests) ? 0 : -1} style={{ ['--c' as string]: l.hex, ['--k' as string]: l.ink } as React.CSSProperties}>
          <div style={{ position: 'relative' }}><Img n={l.wide} alt={`${l.title}, ujęcie szerokie`} /><span className="fq">{l.freq} MHz</span></div>
          <div className="t"><Tag n={l.id} c={l.hex} dark={l.ink === '#151311'} /><div><h3>{l.name}</h3><p>{l.desc}</p><p className="sp">{`${l.m2} m², dla ${os(l.guests)}, od ${l.price} zł za noc`}</p></div></div>
        </a>
      ))}</div>
    </>
  );
}
