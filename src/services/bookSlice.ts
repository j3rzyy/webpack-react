import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type TBook = {
  id: string;
  title: string;
  author: string;
};

// export const addBook = createAction<TBook, 'ADD_BOOK'>('ADD_BOOK');
// export const removeBook = createAction<string, 'REMOVE_BOOK'>('REMOVE_BOOK');

// type TBooksState = {
//   books: Array<TBook>;
// };

// const initialState: TBooksState = {
//   books: [],
// };

// export const liveTableReducer = createReducer(initialState, (builder) => {
//   builder
//     .addCase(addBook, (state, action) => {
//       state.books.push(action.payload);
//     })
//     .addCase(removeBook, (state, action) => {
//       state.books = state.books.filter((b) => b.id !== action.payload);
//     });
// });

type TBooksState = {
  books: Array<TBook>;
};

const initialState: TBooksState = {
  books: [],
};

export const bookSlice = createSlice({
  name: 'book',
  initialState,
  reducers: {
    addBook: (state, action: PayloadAction<TBook>) => {
      state.books.push(action.payload);
    },
    removeBook: (state, action: PayloadAction<string>) => {
      state.books = state.books.filter((b) => b.id !== action.payload);
    },
  },
});

export const { addBook, removeBook } = bookSlice.actions;
export const reducer = bookSlice.reducer;
