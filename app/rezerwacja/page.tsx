import type { Metadata } from 'next';
import Booking from '@/components/Booking';

export const metadata: Metadata = { title: 'Rezerwacja', description: 'Zarezerwuj loft w Zakładzie 58 bezpośrednio: o 12% taniej niż przez portale, z playlistą loftu w mailu.' };

export default function Book() {
  return (
    <>
      <section className="ph-head"><div className="wrap">
        <h1>Rezerwacja</h1>
        <p className="lead">Tutaj płacisz o 12% mniej niż przez portale. Wybierz daty, potem loft. Zajęte noce są przekreślone.</p>
      </div></section>
      <section style={{ paddingBottom: 'var(--secpad)' }}><div className="wrap"><Booking /></div></section>
    </>
  );
}
