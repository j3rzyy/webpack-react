import { addBook, useAppDispatch, useAppSelector } from '..';

export function App() {
  const { books } = useAppSelector((state) => state.bookReducer);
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

      {books.map((book) => (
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
