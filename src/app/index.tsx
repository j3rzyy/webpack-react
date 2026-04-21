import { addBook, TBook } from '../services/bookSlice';
import { useAppDispatch, useAppSelector } from '../services/store';

export function App() {
  const book = useAppSelector((store) => store.book);
  const dispatch = useAppDispatch();

  const handleClick = () => {
    dispatch(
      addBook({
        id: '2',
        title: 'test 2 title',
        author: 'test 2 author',
      }),
    );
  };

  return (
    <>
      <div>test</div>

      {book.books.map((book: TBook) => (
        <p key={book.id}>
          {book.title} - {book.author}
        </p>
      ))}

      <button type="button" onClick={handleClick}>
        Нажми меня
      </button>
    </>
  );
}
