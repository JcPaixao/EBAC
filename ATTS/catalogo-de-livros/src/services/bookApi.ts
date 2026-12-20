import axios from 'axios';
import type { Book, NewBook } from '../types/book';

const RAW_API_URL = import.meta.env.VITE_CRUDCRUD_API_URL ?? '';
const API_URL = RAW_API_URL.trim().replace(/\/+$/, '');
const STORAGE_KEY = 'catalogo-de-livros:books';

const SEED_BOOKS: Book[] = [
  {
    _id: 'seed-1',
    title: 'Clean Code',
    author: 'Robert C. Martin',
    status: 'Lido',
  },
  {
    _id: 'seed-2',
    title: 'Entendendo Algoritmos',
    author: 'Aditya Y. Bhargava',
    status: 'Não lido',
  },
];

export function isApiConfigured(): boolean {
  return (
    API_URL.length > 0 &&
    !API_URL.includes('<SEU_ID>') &&
    /^https?:\/\/.+/.test(API_URL)
  );
}

export function getApiBaseUrl(): string {
  return API_URL;
}

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

function extractErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error)) {
    if (error.response) {
      return `${fallback} (HTTP ${error.response.status}).`;
    }
    if (error.request) {
      return 'Não foi possível conectar à API. Verifique a URL configurada e sua conexão.';
    }
  }
  if (error instanceof Error) {
    return error.message;
  }
  return fallback;
}

function readLocalBooks(): Book[] {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_BOOKS));
    return SEED_BOOKS;
  }

  try {
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as Book[]) : [];
  } catch {
    return [];
  }
}

function writeLocalBooks(books: Book[]): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

function normalizeBook(raw: Book & { id?: string }): Book {
  return {
    _id: raw._id ?? raw.id ?? crypto.randomUUID(),
    title: raw.title,
    author: raw.author,
    status: raw.status,
  };
}

export async function getBooks(): Promise<Book[]> {
  if (!isApiConfigured()) {
    return readLocalBooks();
  }

  try {
    const response = await api.get<Array<Book & { id?: string }>>('');
    return response.data.map(normalizeBook);
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Erro ao carregar os livros'));
  }
}

export async function createBook(payload: NewBook): Promise<Book> {
  if (!isApiConfigured()) {
    const books = readLocalBooks();
    const newBook: Book = {
      _id: crypto.randomUUID(),
      ...payload,
    };
    writeLocalBooks([newBook, ...books]);
    return newBook;
  }

  try {
    const response = await api.post<Book & { id?: string }>('', payload);
    return normalizeBook(response.data);
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Erro ao cadastrar o livro'));
  }
}

export async function updateBook(id: string, payload: NewBook): Promise<Book> {
  if (!isApiConfigured()) {
    const books = readLocalBooks();
    const updatedBook: Book = { _id: id, ...payload };
    const nextBooks = books.map((book) =>
      book._id === id ? updatedBook : book
    );
    writeLocalBooks(nextBooks);
    return updatedBook;
  }

  try {
    await api.put(`/${id}`, payload);
    return { _id: id, ...payload };
  } catch (error) {
    throw new Error(
      extractErrorMessage(error, 'Erro ao atualizar o status do livro')
    );
  }
}

export async function deleteBook(id: string): Promise<void> {
  if (!isApiConfigured()) {
    const books = readLocalBooks();
    writeLocalBooks(books.filter((book) => book._id !== id));
    return;
  }

  try {
    await api.delete(`/${id}`);
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Erro ao remover o livro'));
  }
}
