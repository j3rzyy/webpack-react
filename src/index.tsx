import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.scss';
import { App } from './app';
import { configureStore, UnknownAction } from '@reduxjs/toolkit';
import { Provider, useDispatch, useSelector } from 'react-redux';

// ==== REDUX ====

// == ACTION ==
// type экшенов
const ADD_BOOK = 'ADD_BOOK';
const REMOVE_BOOK = 'REMOVE_BOOK';

// ts типы payload
type TBook = {
  id: string;
  title: string;
  author: string;
};

type TAddBookAction = {
  type: typeof ADD_BOOK;
  book: TBook;
};

type TRemoveBookAction = {
  type: typeof REMOVE_BOOK;
  id: string;
};

// генераторы экшенов
export const addBook = (book: TBook): TAddBookAction => ({
  type: ADD_BOOK,
  book,
});

export const removeBook = (id: string): TRemoveBookAction => ({
  type: REMOVE_BOOK,
  id,
});

// == REDUCER ==
// тип данных с которыми бдут работать reducer
type TBooksState = {
  books: Array<TBook>;
};

const initialState: TBooksState = {
  books: [
    {
      id: '1',
      title: 'test title',
      author: 'test author',
    },
  ],
};

const bookReducer = (state = initialState, action: TAddBookAction | TRemoveBookAction | UnknownAction): TBooksState => {
  switch (action.type) {
    case ADD_BOOK:
      return { ...state, books: [...state.books, (action as TAddBookAction).book] };
    case REMOVE_BOOK:
      return { ...state, books: state.books.filter((b) => b.id !== action.id) };
    default:
      return state;
  }
};

// создание стора
export const store = configureStore({
  reducer: {
    bookReducer: bookReducer,
  },
});


export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// даёт доступ к функции dispatch для отправки экшенов в хранилище
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();

// позволяет извлекать данные из хранилища
export const useAppSelector = useSelector.withTypes<RootState>();

// =======

const rootElement = document.getElementById('root') as HTMLElement;
const root = ReactDOM.createRoot(rootElement);

root.render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>,
);
