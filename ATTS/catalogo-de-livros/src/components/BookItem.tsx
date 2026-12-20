import { useState } from 'react';
import { deleteBook, updateBook } from '../services/bookApi';
import type { BookItemProps, BookStatus } from '../types/book';

export function BookItem({
  book,
  onBookDeleted,
  onBookUpdated,
}: BookItemProps) {
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const [isUpdating, setIsUpdating] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const isRead = book.status === 'Lido';
  const isBusy = isDeleting || isUpdating;

  const handleDelete = async (): Promise<void> => {
    setIsDeleting(true);
    setError(null);

    try {
      await deleteBook(book._id);
      onBookDeleted(book._id);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Erro ao remover o livro.';
      setError(message);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleToggleStatus = async (): Promise<void> => {
    const nextStatus: BookStatus = isRead ? 'Não lido' : 'Lido';
    setIsUpdating(true);
    setError(null);

    try {
      const updated = await updateBook(book._id, {
        title: book.title,
        author: book.author,
        status: nextStatus,
      });
      onBookUpdated(updated);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Erro ao atualizar o status do livro.';
      setError(message);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <li className="book-item">
      <div className="book-item-info">
        <div className="book-item-header">
          <h3 className="book-title">{book.title}</h3>
          <span
            className={`status-badge ${isRead ? 'status-read' : 'status-unread'}`}
          >
            {book.status}
          </span>
        </div>
        <p className="book-author">{book.author}</p>
        {error && (
          <p className="feedback feedback-error feedback-inline" role="alert">
            {error}
          </p>
        )}
      </div>

      <div className="book-item-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={handleToggleStatus}
          disabled={isBusy}
          aria-label={`Marcar "${book.title}" como ${isRead ? 'Não lido' : 'Lido'}`}
        >
          {isUpdating
            ? 'Atualizando...'
            : isRead
              ? 'Marcar como não lido'
              : 'Marcar como lido'}
        </button>

        <button
          type="button"
          className="btn btn-danger"
          onClick={handleDelete}
          disabled={isBusy}
          aria-label={`Remover "${book.title}"`}
        >
          {isDeleting ? 'Removendo...' : 'Remover'}
        </button>
      </div>
    </li>
  );
}
