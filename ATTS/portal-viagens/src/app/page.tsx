import Link from 'next/link';
import styles from './page.module.css';

export default function HomePage() {
  return (
    <>
      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>Portal de Viagens</span>
          <h1 className={styles.title}>
            Planeje sua próxima viagem inesquecível
          </h1>
          <p className={styles.subtitle}>
            Explore destinos selecionados no Brasil e no mundo, descubra a
            melhor época para visitar cada lugar e encontre inspiração para seu
            próximo roteiro.
          </p>
          <Link href="/destinos" className={styles.cta}>
            Explorar destinos
          </Link>
        </div>

        <div className={styles.heroImageWrapper}>
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80"
            alt="Praia paradisíaca ao pôr do sol"
            className={styles.heroImage}
          />
        </div>
      </section>

      <section className={styles.features}>
        <article className={styles.featureCard}>
          <h2 className={styles.featureTitle}>Destinos selecionados</h2>
          <p className={styles.featureText}>
            Curadoria com praias, cidades históricas e paisagens icônicas para
            todos os perfis de viajante.
          </p>
        </article>

        <article className={styles.featureCard}>
          <h2 className={styles.featureTitle}>Melhor época</h2>
          <p className={styles.featureText}>
            Informações práticas sobre o período ideal do ano e a duração
            sugerida de cada roteiro.
          </p>
        </article>

        <article className={styles.featureCard}>
          <h2 className={styles.featureTitle}>Navegação simples</h2>
          <p className={styles.featureText}>
            Encontre rapidamente os detalhes de cada destino com rotas rápidas e
            interface responsiva.
          </p>
        </article>
      </section>
    </>
  );
}
