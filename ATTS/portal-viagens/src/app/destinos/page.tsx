import { CardDestino } from '@/components/CardDestino';
import { DESTINOS } from '@/data/destinos';
import styles from './page.module.css';

export default function DestinosPage() {
  return (
    <section>
      <div className={styles.header}>
        <h1 className={styles.title}>Destinos em destaque</h1>
        <p className={styles.subtitle}>
          Escolha um dos nossos destinos e confira mais detalhes sobre o
          roteiro.
        </p>
      </div>

      <div className={styles.grid}>
        {DESTINOS.map((destino) => (
          <CardDestino key={destino.id} destino={destino} />
        ))}
      </div>
    </section>
  );
}
