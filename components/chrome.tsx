'use client';
import Lang from '@/components/Lang';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { href, ADDRESS, PHONE, MAIL } from '@/lib/base';

const NAV: [string, string][] = [['Lofty', '/lofty/'], ['Fabryka', '/fabryka/'], ['Okolica', '/okolica/'], ['Bar', '/#bar'], ['Kontakt', '/kontakt/']];

function usePath() {
  const p = usePathname() || '/';
  const base = process.env.NEXT_PUBLIC_BASE ?? '';
  const s = p.startsWith(base) ? p.slice(base.length) || '/' : p;
  return s.endsWith('/') ? s : s + '/';
}

export function Logo() {
  return <a className="logo" href={href('/')} aria-label="Zakład 58, strona główna"><b>ZAKŁAD 58</b><span>lofty w fabryce radia</span></a>;
}

export function Header() {
  const path = usePath();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  return (
    <header className={`nav${open ? ' open' : ''}`}>
      <div className="wrap">
        <Logo />
        <nav aria-label="Główna"><ul>{NAV.map(([l, h]) => <li key={h}><a href={href(h)} aria-current={h !== '/#bar' && path.startsWith(h) ? 'page' : undefined}>{l}</a></li>)}<li className="m-only"><a href={href('/rezerwacja/')}>Rezerwacja</a></li></ul></nav>
        <Lang />
        <a className="btn b-or" href={href('/rezerwacja/')}>Rezerwacja</a>
        <button className="burger" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Zamknij' : 'Menu'}</button>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <p className="foot-logo">ZAKŁAD 58</p>
            <p className="foot-addr">{ADDRESS}<br />self check-in od 15:00, wymeldowanie do 11:00<br /><a href="tel:+48123333333">{PHONE}</a><br /><a href={`mailto:${MAIL}`}>{MAIL}</a></p>
          </div>
          <ul><li><a href={href('/lofty/')}>Lofty</a></li><li><a href={href('/fabryka/')}>Fabryka</a></li><li><a href={href('/okolica/')}>Okolica</a></li></ul>
          <ul><li><a href={href('/#bar')}>Bar Radiowa 58</a></li><li><a href={href('/kontakt/')}>Kontakt</a></li><li><a href={href('/kontakt/#faq')}>Pytania</a></li></ul>
          <ul><li><a href={href('/rezerwacja/')}>Rezerwacja</a></li><li><a href="https://www.instagram.com/" rel="noopener">Instagram</a></li><li><a href={href('/polityka-prywatnosci/')}>Polityka prywatności</a></li></ul>
        </div>
        <small>Projekt koncepcyjny Peers Collective. Wnętrza: pracownia Moduł, meble z lat 50. i 60. zebrane z całej Europy.</small>
      </div>
    </footer>
  );
}
