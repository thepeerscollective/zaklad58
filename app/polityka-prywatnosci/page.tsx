import type { Metadata } from 'next';
import { MAIL } from '@/lib/base';

export const metadata: Metadata = { title: 'Polityka prywatności', description: 'Jakie dane zbieramy przy rezerwacji i co z nimi robimy.' };

export default function Privacy() {
  return (
    <section className="sec"><div className="wrap legal">
      <h1>Polityka prywatności</h1>
      <h2>Co zbieramy</h2>
      <p>Przy rezerwacji: imię i nazwisko, telefon (na SMS z kodem do bramy), e-mail i uwagi, jeśli je dopiszesz.</p>
      <h2>Po co</h2>
      <p>Żeby potwierdzić pobyt, wysłać kod do bramy i playlistę loftu. Nie wysyłamy newslettera i nie przekazujemy danych portalom rezerwacyjnym.</p>
      <h2>Jak długo</h2>
      <p>{`Dane rezerwacji trzymamy tak długo, jak wymagają przepisy podatkowe. Możesz poprosić o wgląd albo usunięcie danych pod adresem ${MAIL}.`}</p>
      <p className="muted" style={{ marginTop: 28 }}>To strona koncepcyjna przygotowana przez Peers Collective. Formularze niczego nie wysyłają.</p>
    </div></section>
  );
}
