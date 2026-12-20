import { useEffect, useState } from 'react';
import { getBooks } from '../services/bookApi';
import type { Book, BookListProps } from '../types/book';
import { BookItem } from './BookItem';

export function BookList({ refreshKey, onFilterCountChange }: BookListProps) {
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [manualReload, setManualReload] = useState<number>(0);

  useEffect(() => {
    let cancelled = false;

    const loadBooks = async (): Promise<void> => {
      try {
        const data = await getBooks();
        if (!cancelled) {
          setBooks(data);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          const message =
            err instanceof Error ? err.message : 'Erro ao carregar os livros.';
          setError(message);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    void loadBooks();

    return () => {
      cancelled = true;
    };
  }, [refreshKey, manualReload]);

  useEffect(() => {
    if (!onFilterCountChange) {
      return;
    }
    const readCount = books.filter((book) => book.status === 'Lido').length;
    onFilterCountChange(books.length, readCount);
  }, [books, onFilterCountChange]);

  const handleReload = (): void => {
    setIsLoading(true);
    setError(null);
    setManualReload((prev) => prev + 1);
  };

  const handleBookDeleted = (id: string): void => {
    setBooks((prev) => prev.filter((book) => book._id !== id));
  };

  const handleBookUpdated = (updatedBook: Book): void => {
    setBooks((prev) =>
      prev.map((book) => (book._id === updatedBook._id ? updatedBook : book))
    );
  };

  return (
    <section className="card list-card" aria-labelledby="list-title">
      <div className="list-header">
        <h2 id="list-title" className="section-title">
          Meus livros
        </h2>
        {!isLoading && (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={handleReload}
          >
            Atualizar lista
          </button>
        )}
      </div>

      {isLoading && (
        <p className="state-message" role="status">
          Carregando livros...
        </p>
      )}

      {!isLoading && error && (
        <div className="error-state" role="alert">
          <p>{error}</p>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleReload}
          >
            Tentar novamente
          </button>
        </div>
      )}

      {!isLoading && !error && books.length === 0 && (
        <div className="empty-state">
          <p className="empty-title">Nenhum livro cadastrado ainda</p>
          <p className="empty-description">
            Use o formulário acima para adicionar o primeiro livro ao catálogo.
          </p>
        </div>
      )}

      {!isLoading && !error && books.length > 0 && (
        <ul className="book-list">
          {books.map((book) => (
            <BookItem
              key={book._id}
              book={book}
              onBookDeleted={handleBookDeleted}
              onBookUpdated={handleBookUpdated}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
