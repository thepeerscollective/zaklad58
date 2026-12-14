import { href } from '@/lib/base';
import { LOFTS } from '@/lib/data';
import { Img } from '@/components/ui';
import Tuner from '@/components/Tuner';

export default function Home() {
  return (
    <>
      <Tuner />

      <section className="sec crate">
        <div className="wrap crate-in">
          <div className="crate-txt">
            <p className="spray" aria-hidden data-notr>HALA B</p>
            <h2>Tu produkowano radia</h2>
            <p className="lead">Przez 40 lat z hali przy Fabrycznej wyjeżdżały odbiorniki Taraban. Zostawiliśmy cegłę z numerami partii, stalowe okna i lastryko na klatce schodowej. Radio, które stroisz wyżej, stoi w każdym lofcie i naprawdę gra.</p>
            <a className="link" href={href('/fabryka/')}>Historia fabryki, od lampy do loftu</a>
          </div>
          <figure className="arch"><Img n="z04" alt="Hala fabryki radia w latach 60., robotnice przy taśmie" style={{ filter: 'grayscale(1) contrast(1.05)' }} /><figcaption>hala B, około 1962</figcaption></figure>
          <dl className="ratingplate" aria-label="Tabliczka znamionowa">
            <dt>Zakład</dt><dd>Zakłady Radiowe Taraban</dd>
            <dt>Typ</dt><dd>Taraban 58, lampowy</dd>
            <dt>Produkcja</dt><dd>1958–1998</dd>
            <dt>Wyprodukowano</dt><dd>1,2 mln odbiorników</dd>
            <dt>Dziś</dt><dd>6 loftów i bar</dd>
          </dl>
        </div>
      </section>

      <section className="sec bar" id="bar">
        <div className="wrap bar-in">
          <div>
            <p className="neon" aria-hidden data-notr><span>Radiowa 58</span><span>Radiowa 58</span></p>
            <h2>Bar na parterze</h2>
            <p className="lead">Listening bar w dawnej hali montażowej. Wieczorem jazz z winyli, koktajle nazwane jak płyty z półki. Goście loftów siadają bez rezerwacji i płacą 10% mniej.</p>
            <p className="mono">czwartek–sobota 18:00–1:00, niedziela do 23:00</p>
          </div>
          <Img n="z05" alt="Wnętrze listening baru: półki z winylami, ciepłe światło" className="bar-ph" />
        </div>
      </section>

      <section className="sec fobs">
        <div className="wrap fobs-in">
          <div>
            <h2>Klucz w kolorze loftu</h2>
            <p className="lead">Recepcji nie ma. Dzień przed przyjazdem dostajesz SMS z kodem do bramy. Brelok czeka w skrytce: otwiera drzwi, a kod wybity na nim otwiera skrzynkę z płytami.</p>
            <p className="lead">Rezerwując tutaj, płacisz o 12% mniej niż przez portale i dostajesz playlistę loftu mailem.</p>
            <a className="btn b-or" href={href('/rezerwacja/')}>Wybierz daty</a>
          </div>
          <ul className="fobrow" aria-label="Breloki do loftów">
            {LOFTS.map((l, i) => (
              <li key={l.id} style={{ ['--c' as string]: l.hex, ['--k' as string]: l.ink, ['--r' as string]: `${[-6, 4, -2, 7, -5, 3][i]}deg` } as React.CSSProperties}>
                <a href={href(`/lofty/${l.id}/`)} aria-label={`Loft ${l.id}, ${l.name}`}><b>{l.id}</b><span>{l.name}</span></a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
