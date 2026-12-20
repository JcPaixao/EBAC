export type BookStatus = 'Lido' | 'Não lido';

export interface Book {
  _id: string;
  title: string;
  author: string;
  status: BookStatus;
}

export type NewBook = Omit<Book, '_id'>;

export interface BookFormState {
  title: string;
  author: string;
  status: BookStatus;
}

export interface BookFormProps {
  onBookAdded: (book: Book) => void;
  disabled?: boolean;
}

export interface BookListProps {
  refreshKey: number;
  onFilterCountChange?: (total: number, readCount: number) => void;
}

export interface BookItemProps {
  book: Book;
  onBookDeleted: (id: string) => void;
  onBookUpdated: (updatedBook: Book) => void;
}
