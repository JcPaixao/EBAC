import Link from 'next/link';
import type { Destino } from '@/types/destino';
import styles from './CardDestino.module.css';

interface CardDestinoProps {
  destino: Destino;
}

export function CardDestino({ destino }: CardDestinoProps) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <img
          src={destino.imagem}
          alt={destino.nome}
          className={styles.image}
        />
        <span className={styles.badge}>{destino.pais}</span>
      </div>

      <div className={styles.content}>
        <h2 className={styles.title}>{destino.nome}</h2>
        <p className={styles.description}>{destino.descricao}</p>

        <div className={styles.meta}>
          <span>{destino.duracao}</span>
          <span>{destino.melhorEpoca}</span>
        </div>

        <Link href={`/destinos/${destino.id}`} className={styles.link}>
          Ver detalhes
        </Link>
      </div>
    </article>
  );
}
