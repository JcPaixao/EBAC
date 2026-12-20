import { useCallback, useState } from 'react';
import { BookForm } from './components/BookForm';
import { BookList } from './components/BookList';
import { isApiConfigured } from './services/bookApi';
import type { Book } from './types/book';
import './App.css';

interface CatalogStats {
  total: number;
  read: number;
}

export function App() {
  const [refreshKey, setRefreshKey] = useState<number>(0);
  const [stats, setStats] = useState<CatalogStats>({ total: 0, read: 0 });

  const apiReady = isApiConfigured();

  const handleBookAdded = (_book: Book): void => {
    setRefreshKey((prev) => prev + 1);
  };

  const handleCountChange = useCallback(
    (total: number, readCount: number): void => {
      setStats({ total, read: readCount });
    },
    []
  );

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="app-eyebrow">React + TypeScript + crudcrud.com</p>
          <h1 className="app-title">Catálogo de Livros</h1>
          <p className="app-subtitle">
            Gerencie sua biblioteca pessoal com cadastro, listagem, atualização
            de status e remoção de livros.
          </p>
        </div>

        <div className="stats-group" aria-label="Resumo do catálogo">
          <div className="stat-pill">
            <span className="stat-value">{stats.total}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-pill stat-pill-read">
            <span className="stat-value">{stats.read}</span>
            <span className="stat-label">Lidos</span>
          </div>
        </div>
      </header>

      <main className="app-main">
        {!apiReady && (
          <div className="mode-banner" role="note">
            <strong>Modo local ativo:</strong> os dados estão sendo salvos no{' '}
            <code>localStorage</code> do navegador porque nenhuma URL de API foi
            configurada (o <code>crudcrud.com</code> está redirecionando/fora do
            ar). Para conectar a uma API REST externa (ex.:{' '}
            <a href="https://mockapi.io/" target="_blank" rel="noreferrer">
              MockAPI
            </a>{' '}
            ou <code>crudcrud.com</code>), defina{' '}
            <code>VITE_CRUDCRUD_API_URL</code> no arquivo <code>.env</code>.
          </div>
        )}
        <BookForm onBookAdded={handleBookAdded} />
        <BookList
          refreshKey={refreshKey}
          onFilterCountChange={handleCountChange}
        />
      </main>
    </div>
  );
}

export default App;
