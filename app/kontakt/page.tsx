import type { Metadata } from 'next';
import { href, PHONE, WA, MAIL } from '@/lib/base';
import { Img } from '@/components/ui';

export const metadata: Metadata = { title: 'Kontakt i pytania', description: 'Telefon, WhatsApp i mail do Oli, która prowadzi Zakład 58. Jak wejść bez recepcji i odpowiedzi na najczęstsze pytania.' };
const STEPS: [string, string][] = [['Dzień przed przyjazdem', 'dostajesz SMS z kodem do bramy i numerem skrytki'], ['Brama od Fabrycznej', 'wpisujesz kod, skręcasz w prawo do czerwonych drzwi z numerem 58'], ['Skrytka', 'w skrytce czeka brelok w kolorze Twojego loftu'], ['Drzwi loftu', 'brelok otwiera drzwi, a kod wybity na nim skrzynkę z płytami']];
const FAQ: [string, string][] = [
  ['Czy mogę przyjechać z psem?', 'Tak, do loftów 01, 03, 04 i 06. Za psa nie płacisz, dostaje miskę i smaczki.'], ['Czy płyt można słuchać głośno?', 'Do 22:00 tak. Po 22:00 są słuchawki, a w barze na dole muzyka gra do 1:00.'],
  ['Czy jest parking?', 'Tak, sześć miejsc w podwórzu fabryki, 40 zł za dobę. Najlepiej zarezerwować razem z loftem.'], ['Co, jeśli się spóźnię?', 'Nic się nie stanie, wejście jest bez recepcji. Kod działa do 3:00 w nocy.'],
  ['Czy meble są prawdziwe?', 'Tak, każdy ma metryczkę: rok, kraj i historię. Prosimy tylko nie siadać na stole Ład.'],
];

export default function Contact() {
  return (
    <>
      <section><div className="wrap khero">
        <div>
          <h1>Recepcji nie ma. Jest Ola.</h1>
          <p className="lead" style={{ marginTop: 18 }}>Odbiera telefon od 8 do 22, na WhatsAppie odpisuje w kwadrans i wie, gdzie na Kazimierzu jest najlepsza zapiekanka.</p>
          <div className="contacts">
            <div><span className="lb">telefon</span><b><a href="tel:+48123333333">{PHONE}</a></b><span className="mono">8:00–22:00</span></div>
            <div><span className="lb">WhatsApp</span><b><a href="https://wa.me/48600058058" rel="noopener">{WA}</a></b><span className="mono">odpowiedź w 15 minut</span></div>
            <div><span className="lb">e-mail</span><b><a href={`mailto:${MAIL}`}>{MAIL}</a></b><span className="mono">odpowiedź w ciągu doby</span></div>
            <div><span className="lb">adres</span><b>ul. Fabryczna 58</b><span className="mono">Kraków, Grzegórzki</span></div>
          </div>
        </div>
        <Img n="z30" alt="Ola w drzwiach loftu, z brelokiem w dłoni" eager />
      </div></section>
      <section className="sec" style={{ background: 'var(--paper)' }}>
        <div className="wrap">
          <div className="head"><h2>Jak wejść bez recepcji</h2></div>
          <ol className="steps">{STEPS.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </div>
      </section>
      <section className="sec" id="faq">
        <div className="wrap faq">
          <div><h2>Pytania</h2><a className="btn b-or" style={{ marginTop: 22 }} href={href('/rezerwacja/')}>Rezerwacja</a></div>
          <div>{FAQ.map(([q, a]) => <details className="q" key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </div>
      </section>
    </>
  );
}
