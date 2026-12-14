import { href } from '@/lib/base';
export default function NotFound() {
  return (
    <section style={{ minHeight: 'calc(100svh - var(--nav))', display: 'grid', placeItems: 'center', textAlign: 'center', padding: 24 }}>
      <div><p className="spray" aria-hidden data-notr>404</p><h1>Na tej częstotliwości nic nie gra</h1><p className="lead" style={{ margin: '16px auto 26px' }}>Ten adres nie istnieje albo się zmienił. Wróć do radia i złap któryś loft.</p><a className="btn b-or" href={href('/')}>Do radia</a></div>
    </section>
  );
}
