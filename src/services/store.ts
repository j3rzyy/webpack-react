import { useDispatch, useSelector } from 'react-redux';
import { bookSlice } from './bookSlice';
import { combineSlices, configureStore } from '@reduxjs/toolkit';

const rootReducer = combineSlices(bookSlice);

export const store = configureStore({
  reducer: rootReducer,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// даёт доступ к функции dispatch для отправки экшенов в хранилище
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();

// позволяет извлекать данные из хранилища
export const useAppSelector = useSelector.withTypes<RootState>();
