import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { createBook } from '../services/bookApi';
import type { BookFormProps, BookFormState, BookStatus } from '../types/book';

const INITIAL_FORM_STATE: BookFormState = {
  title: '',
  author: '',
  status: 'Não lido',
};

export function BookForm({ onBookAdded, disabled = false }: BookFormProps) {
  const [formData, setFormData] = useState<BookFormState>(INITIAL_FORM_STATE);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ): void => {
    const { name, value } = event.target;
    setError(null);
    setSuccessMessage(null);

    if (name === 'status') {
      setFormData((prev) => ({
        ...prev,
        status: value as BookStatus,
      }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ): Promise<void> => {
    event.preventDefault();

    const trimmedTitle = formData.title.trim();
    const trimmedAuthor = formData.author.trim();

    if (!trimmedTitle || !trimmedAuthor) {
      setError('Preencha o título e o autor do livro.');
      return;
    }

    setIsSubmitting(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const createdBook = await createBook({
        title: trimmedTitle,
        author: trimmedAuthor,
        status: formData.status,
      });
      onBookAdded(createdBook);
      setFormData(INITIAL_FORM_STATE);
      setSuccessMessage('Livro adicionado ao catálogo com sucesso!');
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Erro ao cadastrar o livro.';
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isDisabled = disabled || isSubmitting;

  return (
    <section className="card form-card" aria-labelledby="form-title">
      <h2 id="form-title" className="section-title">
        Adicionar novo livro
      </h2>

      <form className="book-form" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="book-title">Título</label>
          <input
            id="book-title"
            name="title"
            type="text"
            placeholder="Ex: Clean Code"
            value={formData.title}
            onChange={handleChange}
            disabled={isDisabled}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="book-author">Autor</label>
          <input
            id="book-author"
            name="author"
            type="text"
            placeholder="Ex: Robert C. Martin"
            value={formData.author}
            onChange={handleChange}
            disabled={isDisabled}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="book-status">Status de leitura</label>
          <select
            id="book-status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            disabled={isDisabled}
          >
            <option value="Não lido">Não lido</option>
            <option value="Lido">Lido</option>
          </select>
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={isDisabled}
        >
          {isSubmitting ? 'Salvando...' : 'Adicionar livro'}
        </button>
      </form>

      {error && (
        <p className="feedback feedback-error" role="alert">
          {error}
        </p>
      )}

      {successMessage && (
        <p className="feedback feedback-success" role="status">
          {successMessage}
        </p>
      )}
    </section>
  );
}
