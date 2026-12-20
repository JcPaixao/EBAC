import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DESTINOS, buscarDestinoPorId } from '@/data/destinos';
import styles from './page.module.css';

interface DestinoDetalhePageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return DESTINOS.map((destino) => ({ id: destino.id }));
}

export default async function DestinoDetalhePage({
  params,
}: DestinoDetalhePageProps) {
  const { id } = await params;
  const destino = buscarDestinoPorId(id);

  if (!destino) {
    notFound();
  }

  return (
    <section>
      <Link href="/destinos" className={styles.backLink}>
        ← Voltar para destinos
      </Link>

      <article className={styles.card}>
        <img
          src={destino.imagem}
          alt={destino.nome}
          className={styles.image}
        />

        <div className={styles.content}>
          <span className={styles.country}>{destino.pais}</span>
          <h1 className={styles.title}>{destino.nome}</h1>
          <p className={styles.description}>{destino.descricao}</p>

          <div className={styles.infoGrid}>
            <div className={styles.infoBox}>
              <span className={styles.infoLabel}>Melhor época</span>
              <span className={styles.infoValue}>{destino.melhorEpoca}</span>
            </div>

            <div className={styles.infoBox}>
              <span className={styles.infoLabel}>Duração sugerida</span>
              <span className={styles.infoValue}>{destino.duracao}</span>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
