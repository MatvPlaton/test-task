import { configureStore } from '@reduxjs/toolkit'
import wardrobeReducer from '../features/wardrobe/wardrobeSlice'

export const store = configureStore({
  reducer: {
    wardrobe: wardrobeReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
