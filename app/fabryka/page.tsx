import type { Metadata } from 'next';
import { href } from '@/lib/base';
import { Img } from '@/components/ui';

export const metadata: Metadata = { title: 'Fabryka', description: 'Hala B Zakładów Radiowych Taraban: 40 lat produkcji radia, 20 lat ciszy i remont, w którym zostały cegła, stalowe okna, suwnica i lastryko.' };
const TL: [string, string, string, string][] = [
  ['1958', 'Otwarcie zakładu', 'pierwszy Taraban 58 zjeżdża z taśmy', 'z10'], ['1962', 'Rekord', '42 000 odbiorników w jednym roku', 'z11'],
  ['1976', 'Kolumny Tonsil', 'hala B robi też kolumny głośnikowe', 'z12'], ['1998', 'Ostatnia zmiana', 'zakład zamknięty, hala stoi pusta', 'z13'],
  ['2022', 'Remont', 'odzyskujemy cegłę, okna i suwnicę', 'z14'], ['2025', 'Zakład 58', 'sześć loftów i bar Radiowa 58', 'z15'],
];
const KEPT: [string, string, string][] = [
  ['Cegła', '68 000 cegieł oczyszczonych ręcznie. W loftach widać numery partii wybite w 1957.', 'z20'], ['Stalowe okna', '34 okna w oryginalnych ramach, z nowymi szybami i starymi klamkami.', 'z21'],
  ['Suwnica', 'Ośmiotonowa suwnica pod sufitem korytarza. Już nie jeździ, ale świeci.', 'z22'], ['Lastryko', 'Posadzka na klatce schodowej z 1958, sklejana kawałek po kawałku.', 'z23'],
];

export default function Factory() {
  return (
    <>
      <section className="fhero">
        <div className="wrap fhero-in">
          <div>
            <p className="spray" aria-hidden data-notr>1958</p>
            <h1>Tu produkowano radia</h1>
            <p className="lead">Zakłady Radiowe Taraban, hala B. Czterdzieści lat produkcji, 1,2 miliona odbiorników, potem dwadzieścia lat ciszy. Remont zaczęliśmy w 2022.</p>
            <a className="btn b-bk" href={href('/lofty/')}>Zobacz, co z tego wyszło</a>
          </div>
          <Img n="z06" alt="Hala fabryki radia w 1962, robotnice przy taśmie" eager style={{ filter: 'grayscale(1) contrast(1.05)' }} />
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <div className="head"><h2>Od lampy do loftu</h2><p className="muted">Najedź na zdjęcie, a wrócą kolory.</p></div>
          <div className="tl">{TL.map(([y, t, d, n]) => <div key={y}><p className="yr">{y}</p><h3>{t}</h3><p>{d}</p><Img n={n} alt={`Archiwum ${y}: ${t}`} /></div>)}</div>
        </div>
      </section>
      <section className="sec" style={{ background: 'var(--paper)' }}>
        <div className="wrap">
          <div className="head"><h2>Co zostawiliśmy</h2></div>
          <ul className="kept">{KEPT.map(([t, d, n]) => <li key={t}><Img n={n} alt={`${t} z bliska`} /><h3>{t}</h3><p className="lead">{d}</p></li>)}</ul>
        </div>
      </section>
    </>
  );
}
