import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'
import { wardrobeApi } from './api/wardrobeApi'
import type { NewWardrobeItem, WardrobeItem } from './types'

type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed'

type WardrobeState = {
  items: WardrobeItem[]
  status: RequestStatus
  mutationStatus: RequestStatus
  error: string | null
}

const initialState: WardrobeState = {
  items: [],
  status: 'idle',
  mutationStatus: 'idle',
  error: null,
}

const getErrorMessage = (error: unknown) =>
  error instanceof Error ? error.message : 'Произошла ошибка запроса.'

export const fetchWardrobeItems = createAsyncThunk<
  WardrobeItem[],
  void,
  { rejectValue: string }
>('wardrobe/fetchItems', async (_, { rejectWithValue }) => {
  try {
    return await wardrobeApi.fetchItems()
  } catch (error) {
    return rejectWithValue(getErrorMessage(error))
  }
})

export const addWardrobeItem = createAsyncThunk<
  WardrobeItem,
  NewWardrobeItem,
  { rejectValue: string }
>('wardrobe/addItem', async (item, { rejectWithValue }) => {
  try {
    return await wardrobeApi.addItem(item)
  } catch (error) {
    return rejectWithValue(getErrorMessage(error))
  }
})

export const deleteWardrobeItem = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>('wardrobe/deleteItem', async (id, { rejectWithValue }) => {
  try {
    return await wardrobeApi.deleteItem(id)
  } catch (error) {
    return rejectWithValue(getErrorMessage(error))
  }
})

const wardrobeSlice = createSlice({
  name: 'wardrobe',
  initialState,
  reducers: {
    clearWardrobeError(state) {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWardrobeItems.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchWardrobeItems.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchWardrobeItems.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload ?? 'Не удалось загрузить вещи.'
      })
      .addCase(addWardrobeItem.pending, (state) => {
        state.mutationStatus = 'loading'
        state.error = null
      })
      .addCase(addWardrobeItem.fulfilled, (state, action) => {
        state.mutationStatus = 'succeeded'
        state.items = [action.payload, ...state.items]
      })
      .addCase(addWardrobeItem.rejected, (state, action) => {
        state.mutationStatus = 'failed'
        state.error = action.payload ?? 'Не удалось добавить вещь.'
      })
      .addCase(deleteWardrobeItem.pending, (state) => {
        state.mutationStatus = 'loading'
        state.error = null
      })
      .addCase(deleteWardrobeItem.fulfilled, (state, action) => {
        state.mutationStatus = 'succeeded'
        state.items = state.items.filter((item) => item.id !== action.payload)
      })
      .addCase(deleteWardrobeItem.rejected, (state, action) => {
        state.mutationStatus = 'failed'
        state.error = action.payload ?? 'Не удалось удалить вещь.'
      })
  },
})

export const { clearWardrobeError } = wardrobeSlice.actions

export const selectWardrobeItems = (state: RootState) => state.wardrobe.items
export const selectWardrobeStatus = (state: RootState) => state.wardrobe.status
export const selectWardrobeMutationStatus = (state: RootState) =>
  state.wardrobe.mutationStatus
export const selectWardrobeError = (state: RootState) => state.wardrobe.error
export const selectWardrobeItemById = (state: RootState, id: string) =>
  state.wardrobe.items.find((item) => item.id === id)

export default wardrobeSlice.reducer
