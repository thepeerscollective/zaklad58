'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { href, img } from '@/lib/base';
import { LOFTS } from '@/lib/data';

const MIN = 87.5, MAX = 106.5;
const ST = LOFTS.map(l => ({ l, f: parseFloat(l.freq) }));
const CHORDS = [[196, 247, 294], [220, 277, 330], [175, 220, 262], [247, 311, 370], [165, 208, 247], [131, 165, 196]];
const TICKS = Array.from({ length: (MAX - MIN) * 2 + 1 }, (_, i) => MIN + i / 2);
const clampF = (v: number) => +Math.min(MAX, Math.max(MIN, v)).toFixed(1);
const pct = (v: number) => ((v - MIN) / (MAX - MIN)) * 100;
const os = (n: number) => `${n} ${n === 1 ? 'osoby' : 'osób'}`;

/** The home page is the radio. Taraban 58 was made in this building: tune the dial, and each station is a loft.
 *  Between stations there is static and the grille cloth; on a station the cloth clears and you see the room.
 *  Six piano keys jump straight to a loft. Sound only after you switch it on. */
export default function Tuner() {
  const [f, setF] = useState(MIN);
  const [vol, setVol] = useState(0.6);
  const [on, setOn] = useState(false);
  const dial = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const ac = useRef<{ ctx: AudioContext; master: GainNode; noise: GainNode; tone: GainNode; oscs: OscillatorNode[] } | null>(null);
  const offT = useRef<ReturnType<typeof setTimeout> | null>(null);

  const near = ST.reduce((b, s) => Math.abs(s.f - f) < Math.abs(b.f - f) ? s : b, ST[0]);
  const sig = Math.max(0, 1 - Math.abs(near.f - f) / 0.9);
  const lock = sig > 0.55;
  const idx = ST.indexOf(near);
  const L = near.l;

  /** on load the needle sweeps in from the left end and settles on loft 03 */
  useEffect(() => {
    const goal = ST[2].f;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setF(goal); return; }
    let raf = 0; const t0 = performance.now();
    const step = (t: number) => { const p = Math.min(1, (t - t0) / 1400); const e = 1 - Math.pow(1 - p, 3); setF(+(MIN + (goal - MIN) * e).toFixed(1)); if (p < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);
  useEffect(() => { const el = root.current; if (!el) return; const h = (e: WheelEvent) => { if ((e.target as HTMLElement).closest('.knob,.glass')) e.preventDefault(); }; el.addEventListener('wheel', h, { passive: false }); return () => el.removeEventListener('wheel', h); }, []);

  // audio: three soft triangle tones per loft through a wobble and a low-pass, plus band-passed noise between stations
  const start = useCallback(() => {
    if (offT.current) { clearTimeout(offT.current); offT.current = null; }
    if (ac.current) { ac.current.ctx.resume(); return; }
    const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate); const d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2400; bp.Q.value = .6;
    const noise = ctx.createGain(); noise.gain.value = 0; src.connect(bp).connect(noise).connect(master); src.start();
    const tone = ctx.createGain(); tone.gain.value = 0; const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1400; tone.connect(lp).connect(master);
    const trem = ctx.createGain(); trem.gain.value = 1; trem.connect(tone);
    const lfo = ctx.createOscillator(); lfo.frequency.value = .25; const lg = ctx.createGain(); lg.gain.value = .2; lfo.connect(lg).connect(trem.gain); lfo.start();
    const oscs = [0, 1, 2].map(() => { const o = ctx.createOscillator(); o.type = 'triangle'; const g = ctx.createGain(); g.gain.value = .33; o.connect(g).connect(trem); o.start(); return o; });
    ac.current = { ctx, master, noise, tone, oscs };
  }, []);
  useEffect(() => {
    const a = ac.current; if (!a) return;
    const t = a.ctx.currentTime;
    a.master.gain.cancelScheduledValues(t);
    a.master.gain.setTargetAtTime(on ? 1 : 0, t, .03);
    a.noise.gain.setTargetAtTime((1 - sig) * vol * .09, t, .05);
    a.tone.gain.setTargetAtTime(sig * vol * .1, t, .08);
    CHORDS[idx].forEach((hz, i) => a.oscs[i].frequency.setTargetAtTime(hz * (1 + (f - near.f) * .02), t, .05));
    if (!on) { if (offT.current) clearTimeout(offT.current); offT.current = setTimeout(() => { a.master.gain.value = 0; a.ctx.suspend(); }, 200); }
  }, [f, vol, on, sig, idx, near.f]);
  useEffect(() => () => { if (offT.current) clearTimeout(offT.current); ac.current?.ctx.close(); }, []);
  useEffect(() => { const h = () => { if (document.hidden) setOn(false); }; document.addEventListener('visibilitychange', h); return () => document.removeEventListener('visibilitychange', h); }, []);

  const fromX = (x: number) => { const r = track.current!.getBoundingClientRect(); const p = Math.min(1, Math.max(0, (x - r.left) / r.width)); return MIN + p * (MAX - MIN); };
  const drag = (e: React.PointerEvent) => { if (e.buttons !== 1 && e.type !== 'pointerdown') return; setF(+fromX(e.clientX).toFixed(1)); };
  const acc = useRef(0);
  const knobDrag = (e: React.PointerEvent) => {
    const el = e.currentTarget as HTMLElement; el.setPointerCapture(e.pointerId);
    let lx = e.clientX, ly = e.clientY;
    const mv = (ev: PointerEvent) => { const dx = ev.clientX - lx, dy = ly - ev.clientY; lx = ev.clientX; ly = ev.clientY; acc.current += (Math.abs(dy) >= Math.abs(dx) ? dy : dx) * .04; const s = Math.trunc(acc.current * 10) / 10; if (s) { acc.current -= s; setF(v => clampF(v + s)); } };
    const up = () => { el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); };
    el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  };
  const jump = (dir: 1 | -1) => setF(v => { const list = dir > 0 ? ST.filter(s => s.f > v + .05) : ST.filter(s => s.f < v - .05).reverse(); return list[0] ? list[0].f : v; });
  const keys = (e: React.KeyboardEvent, d: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { setF(v => clampF(v + d)); e.preventDefault(); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { setF(v => clampF(v - d)); e.preventDefault(); }
  };
  const ang = ((f - MIN) / (MAX - MIN)) * 300 - 150;

  return (
    <section className="tuner" ref={root}>
      <div className="wrap">
        <div className="cab">
          <div className="glass" ref={dial} role="slider" tabIndex={0} aria-label="Strojenie radia" aria-valuemin={MIN} aria-valuemax={MAX} aria-valuenow={f}
            aria-valuetext={`${f.toFixed(1)} MHz${lock ? `, loft ${L.id}, ${L.name}` : ', szum'}`}
            onPointerDown={e => { (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); drag(e); }} onPointerMove={drag}
            onKeyDown={e => keys(e, .2)} onWheel={e => setF(v => clampF(v + (e.deltaY > 0 ? .2 : -.2)))}>
            <div className="track" ref={track}>
            <div className="ticks" aria-hidden>{TICKS.map(t => <i key={t} className={t % 2 === 0 ? 'big' : ''} style={{ left: `${pct(t)}%` }}>{t % 2 === 0 && <span>{t}</span>}</i>)}</div>
            <div className="stations">{ST.map(s => (
              <button key={s.l.id} type="button" tabIndex={-1} onPointerDown={e => e.stopPropagation()} onClick={() => setF(s.f)} className={s === near && lock ? 'on' : ''} style={{ left: `${pct(s.f)}%` }}>
                <b>{s.l.id}</b><span>{s.l.name}</span>
              </button>))}</div>
            <div className="needle" style={{ left: `${pct(f)}%` }} aria-hidden />
            </div>
            <span className="mhz" aria-hidden>MHz</span>
          </div>

          <div className="body">
            <a className="screen" href={href(`/lofty/${L.id}/`)} tabIndex={lock ? 0 : -1} aria-label={lock ? `Loft ${L.id}, ${L.title}` : 'Szum między stacjami'} style={{ ['--c' as string]: L.hex } as React.CSSProperties}>
              {LOFTS.map((l, i) => <img key={l.id} src={img(l.img)} alt="" className={i === idx ? 'on' : ''} style={{ opacity: i === idx ? sig : 0 }} loading={i === 2 ? 'eager' : 'lazy'} />)}
              <span className="cloth" style={{ opacity: 1 - sig * .92 }} aria-hidden />
              <span className="static" style={{ opacity: Math.max(0, .75 - sig) }} aria-hidden />
              <span className="scr-n" aria-hidden style={{ opacity: lock ? 1 : .25 }}>{L.id}</span>
            </a>

            <div className="side">
              <p className="plate" aria-hidden data-notr>Taraban 58</p>
              <h1>Sześć loftów w dawnej fabryce radia</h1>
              <div className="now" aria-live="polite">
                {lock ? <>
                  <p className="st"><span>{L.freq} MHz</span>{L.name}</p>
                  <p className="d">{L.short}</p>
                  <p className="sp">{`${L.m2} m², dla ${os(L.guests)}, od ${L.price} zł za noc`}</p>
                  <p className="pl">{`na gramofonie: ${L.artist}, „${L.album}”`}</p>
                </> : <>
                  <p className="st"><span>{f.toFixed(1)} MHz</span>szum</p>
                  <p className="d">Między stacjami nic nie gra. Kręć dalej albo wciśnij klawisz z numerem loftu.</p>
                </>}
              </div>
              <div className="row">
                <a className="btn b-paper" href={href(`/lofty/${L.id}/`)} aria-disabled={!lock} tabIndex={lock ? 0 : -1}>Zajrzyj do loftu {L.id}</a>
                <a className="btn b-ln-l" href={href(lock ? `/rezerwacja/?loft=${L.id}` : '/rezerwacja/')}>Rezerwacja</a>
              </div>
            </div>
          </div>

          <div className="deck">
            <div className="pkeys" role="group" aria-label="Klawisze stacji">
              {ST.map(s => (
                <button key={s.l.id} type="button" aria-pressed={s === near && lock} onClick={() => setF(s.f)} style={{ ['--c' as string]: s.l.hex, ['--k' as string]: s.l.ink } as React.CSSProperties} aria-label={`Loft ${s.l.id}, ${s.l.name}`}>
                  <b>{s.l.id}</b>
                </button>
              ))}
            </div>
            <div className="ctl">
              <button type="button" className="sm" onClick={() => jump(-1)} aria-label="Poprzednia stacja">‹</button>
              <div className="knob" style={{ transform: `rotate(${ang}deg)` }} onPointerDown={knobDrag} onWheel={e => setF(v => clampF(v + (e.deltaY < 0 ? .1 : -.1)))}
                role="slider" tabIndex={0} aria-label="Gałka strojenia" aria-valuemin={MIN} aria-valuemax={MAX} aria-valuenow={f} onKeyDown={e => keys(e, .1)} />
              <button type="button" className="sm" onClick={() => jump(1)} aria-label="Następna stacja">›</button>
            </div>
            <div className="snd">
              <button type="button" className={`pwr${on ? ' on' : ''}`} onClick={() => { if (!on) start(); setOn(!on); }} aria-pressed={on}><i aria-hidden />{on ? 'wyłącz dźwięk' : 'włącz dźwięk'}</button>
              {on && <label className="vol"><span>głośność</span><input type="range" min={0} max={1} step={.05} value={vol} onChange={e => setVol(+e.target.value)} /></label>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
