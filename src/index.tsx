import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.scss';
import { App } from './app';
import { createAction, createReducer } from '@reduxjs/toolkit';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';

// ==== REDUX TOOLKIT ====
type TBook = {
  id: string;
  title: string;
  author: string;
};

export const addBook = createAction<TBook, 'ADD_BOOK'>('ADD_BOOK');
export const removeBook = createAction<string, 'REMOVE_BOOK'>('REMOVE_BOOK');

type TBooksState = {
  books: Array<TBook>;
};

const initialState: TBooksState = {
  books: [],
};

export const liveTableReducer = createReducer(initialState, (builder) => {
  builder
    .addCase(addBook, (state, action) => {
      state.books.push(action.payload);
    })
    .addCase(removeBook, (state, action) => {
      state.books = state.books.filter((b) => b.id !== action.payload);
    });
});

export const store = configureStore({
  reducer: {
    bookReducer: liveTableReducer,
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
