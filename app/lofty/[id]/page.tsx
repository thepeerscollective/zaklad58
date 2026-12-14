import type { Metadata } from 'next';
import { href } from '@/lib/base';
import { LOFTS, loft } from '@/lib/data';
import { Img } from '@/components/ui';
import FloorPlan from '@/components/FloorPlan';

export function generateStaticParams() { return LOFTS.map(l => ({ id: l.id })); }
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params; const l = loft(id); return { title: `Loft ${l.id}, ${l.name}`, description: l.desc };
}
const os = (n: number) => `${n} ${n === 1 ? 'osoby' : 'osób'}`;
const beds = (n: number) => `${n} ${n === 1 ? 'sypialnia' : n < 5 ? 'sypialnie' : 'sypialni'}`;

export default async function Loft({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; const l = loft(id);
  const others = LOFTS.filter(o => o.id !== l.id);
  const g = [...l.gallery, ...others.map(o => o.img)].slice(0, 5);
  return (
    <>
      <section className="lhero">
        <div className="wrap">
          <div className="lhero-in" style={{ ['--c' as string]: l.hex, ['--k' as string]: l.ink } as React.CSSProperties}>
            <div className="lpanel">
              <p className="crumb"><a href={href('/lofty/')}>Lofty</a> / {`stacja ${l.freq} MHz`}</p>
              <div>
                <p className="big" aria-hidden>{l.id}</p>
                <h1>{l.title}</h1>
              </div>
              <p className="lead">{l.desc}</p>
              <p className="sp">{`${l.m2} m², ${beds(l.bedrooms)}, dla ${os(l.guests)}, ${l.dog ? 'z psem też' : 'bez zwierząt'}`}</p>
              <div className="price"><b>{`od ${l.price} zł za noc`}</b><a className="btn b-bk" href={href(`/rezerwacja/?loft=${l.id}`)}>Zarezerwuj</a></div>
            </div>
            <Img n={l.img} alt={l.title} eager />
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 'clamp(28px,5vh,56px)' }}>
        <div className="wrap">
          <div className="head"><h2>Zdjęcia</h2><p className="muted">{`Piętro ${l.floor}, okna: ${l.windows}`}</p></div>
          <div className="gal">{g.map((n, i) => <Img key={n + i} n={n} alt={i < l.gallery.length ? `${l.title}, zdjęcie ${i + 1}` : 'Inny loft w Zakładzie 58'} />)}</div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="head"><h2>Co jest w środku</h2></div>
          <dl className="inside">{l.drawers.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
        </div>
      </section>

      <section className="sec" style={{ background: 'var(--paper)' }}>
        <div className="wrap plan">
          <div><h2>Rzut</h2><FloorPlan id={l.id} hex={l.hex} ink={l.ink} /></div>
          <dl><dt>Piętro</dt><dd>{l.floor}</dd><dt>Okna</dt><dd>{l.windows}</dd><dt>Przyjazd</dt><dd>od 15:00, kod z breloka</dd><dt>Wyjazd</dt><dd>do 11:00</dd><dt>Parking</dt><dd>w podwórzu, 40 zł za dobę</dd><dt>Płyta</dt><dd>{`${l.artist}, „${l.album}”`}</dd></dl>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="head"><h2>Inne stacje</h2></div>
          <div className="others">{others.map(o => (
            <a key={o.id} href={href(`/lofty/${o.id}/`)}><Img n={o.img} alt={o.title} /><span><b>{`${o.id} ${o.name}`}</b><span className="mono">{`${o.freq} MHz, od ${o.price} zł`}</span></span></a>
          ))}</div>
        </div>
      </section>
    </>
  );
}
