import type { Metadata } from 'next';
import { Img } from '@/components/ui';

export const metadata: Metadata = { title: 'Okolica', description: 'Grzegórzki spacerem i Kraków tramwajem: bar, palarnia, Hala Targowa, bulwary, Kazimierz, Nowa Huta i Zabłocie.' };
const A: [string, string, string][] = [
  ['Bar Radiowa 58', 'koktajle i winyle', 'parter'], ['Palarnia Fabryczna', 'kawa, którą masz w lofcie', '2 min'], ['Hala Targowa', 'sobotnie antyki i kiełbaski z budki', '6 min'],
  ['Bulwary Wisły', 'spacer, rower, zachód słońca', '8 min'], ['Teatr Pod Zegarem', 'wieczór, na który warto się ubrać', '9 min'], ['Bunkier Sztuki', 'a dalej Planty i Rynek', '10 min tramwajem'],
];
const B: [string, string, string, string][] = [
  ['15 min tramwajem nr 1', 'Kazimierz', 'zapiekanki na Nowym, synagogi, bary', 'o1'], ['20 min tramwajem nr 4', 'Nowa Huta', 'socrealizm, Plac Centralny, bary mleczne', 'o2'],
  ['12 min pieszo przez kładkę', 'Zabłocie', 'MOCAK, fabryka Schindlera, kawiarnie', 'o3'], ['25 min', 'Kopiec Krakusa', 'widok na całe miasto, najlepiej o świcie', 'o4'],
];

export default function Area() {
  return (
    <>
      <section className="sec" style={{ paddingTop: 'clamp(36px,6vh,72px)' }}>
        <div className="wrap sides">
          <div>
            <h1>Strona A, spacerem</h1>
            <p className="lead" style={{ marginTop: 16 }}>Okolicę podajemy jak płytę. Strona A to miejsca na piechotę, strona B to wycieczki tramwajem. Każde sprawdziliśmy osobiście.</p>
            <ol className="tracks">{A.map(([t, d, m], i) => <li key={t}><span className="n">A{i + 1}</span><span><b>{t}</b><span className="muted" style={{ display: 'block', fontSize: 15 }}>{d}</span></span><span className="m">{m}</span></li>)}</ol>
          </div>
          <div className="vinyl" aria-hidden><div className="lab"><span><b>58</b>strona A<br />spacerem</span></div></div>
        </div>
      </section>
      <section className="sec" style={{ background: 'var(--paper)' }}>
        <div className="wrap">
          <div className="head"><h2>Strona B, tramwajem</h2></div>
          <div className="bside">{B.map(([m, t, d, n], i) => <div className="bcard" key={t}><Img n={n} alt={t} /><div><span className="lb">B{i + 1}, {m}</span><h3>{t}</h3><p className="muted">{d}</p></div></div>)}</div>
        </div>
      </section>
    </>
  );
}
