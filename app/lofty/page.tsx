import type { Metadata } from 'next';
import { LOFTS } from '@/lib/data';
import LoftGrid from '@/components/LoftGrid';
import { Tag } from '@/components/ui';

export const metadata: Metadata = { title: 'Lofty', description: 'Sześć loftów w dawnej fabryce radia: biblioteka, wanna, gramofon, taras, antresola i penthouse. Metraż, liczba osób i ceny w jednym miejscu.' };

const ROWS: [string, (l: (typeof LOFTS)[number]) => React.ReactNode][] = [
  ['Metraż', l => `${l.m2} m²`], ['Goście', l => l.guests], ['Mebel z epoki', l => l.piece], ['Kuchnia', l => l.kitchen], ['Pies', l => l.dog ? 'tak' : 'nie'], ['Cena od', l => `${l.price} zł`],
];

export default function Lofts() {
  return (
    <>
      <section className="ph-head"><div className="wrap">
        <h1>Sześć loftów</h1>
        <p className="lead">Każdy ma swój kolor, swoją stację w radiu i jeden mebel z epoki, wokół którego go urządziliśmy. Wybierz, czego potrzebujesz, a reszta zszarzeje.</p>
      </div></section>
      <section style={{ paddingBottom: 'var(--secpad)' }}><div className="wrap"><LoftGrid /></div></section>
      <section className="sec" style={{ background: 'var(--paper)' }}>
        <div className="wrap">
          <div className="head"><h2>Obok siebie</h2></div>
          <div style={{ overflowX: 'auto' }}>
            <table className="cmp">
              <thead><tr><th scope="col"><span className="sr">Cecha</span></th>{LOFTS.map(l => <th key={l.id} scope="col"><Tag n={l.id} c={l.hex} dark={l.ink === '#151311'} /></th>)}</tr></thead>
              <tbody>{ROWS.map(([k, fn]) => <tr key={k}><td>{k}</td>{LOFTS.map(l => <td key={l.id}>{fn(l)}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
