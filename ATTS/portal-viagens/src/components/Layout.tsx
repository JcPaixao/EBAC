import type { ReactNode } from 'react';
import Link from 'next/link';
import styles from './Layout.module.css';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.brand}>
            <span className={styles.brandIcon} aria-hidden="true">
              V
            </span>
            <span>ViajaMais</span>
          </Link>

          <nav className={styles.nav} aria-label="Navegação principal">
            <Link href="/" className={styles.navLink}>
              Início
            </Link>
            <Link href="/destinos" className={styles.navLink}>
              Destinos
            </Link>
          </nav>
        </div>
      </header>

      <main className={styles.main}>{children}</main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <p>© 2026 ViajaMais — Portal de Viagens</p>
          <div className={styles.footerLinks}>
            <Link href="/">Início</Link>
            <Link href="/destinos">Destinos</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
