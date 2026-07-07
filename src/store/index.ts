import { configureStore } from '@reduxjs/toolkit'
import githubReducer from './github/githubSlice'
import {
  useDispatch,
  useSelector,
  type TypedUseSelectorHook
} from 'react-redux'

export const store = configureStore({
  reducer: {
    github: githubReducer
  }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector
