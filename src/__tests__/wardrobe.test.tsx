import { configureStore } from '@reduxjs/toolkit'
import type { ReactElement } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import WardrobeAddPage from '../features/wardrobe/pages/WardrobeAddPage'
import WardrobeListPage from '../features/wardrobe/pages/WardrobeListPage'
import wardrobeReducer from '../features/wardrobe/wardrobeSlice'
import type { WardrobeItem } from '../features/wardrobe/types'

const renderWithProviders = (
  ui: ReactElement,
  preloadedItems: WardrobeItem[] = [],
  initialEntries = ['/wardrobe'],
) => {
  const preloadedState = {
    wardrobe: {
      items: preloadedItems,
      status: 'succeeded' as const,
      mutationStatus: 'idle' as const,
      error: null,
    },
  }

  const store = configureStore({
    reducer: {
      wardrobe: wardrobeReducer,
    },
    preloadedState,
  })

  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={initialEntries}>{ui}</MemoryRouter>
    </Provider>,
  )
}

describe('wardrobe pages', () => {
  it('renders wardrobe cards from store', () => {
    renderWithProviders(<WardrobeListPage />, [
      {
        id: 'test-coat',
        name: 'Пальто',
        category: 'Верхняя одежда',
        addedAt: '2026-01-10',
        imageUrl: 'https://placehold.co/400x300',
      },
    ])

    expect(screen.getByText('Пальто')).toBeInTheDocument()
    expect(screen.getByText('Верхняя одежда')).toBeInTheDocument()
    expect(screen.getByText(/10 января 2026/i)).toBeInTheDocument()
  })

  it('shows validation errors on empty add form submit', async () => {
    const user = userEvent.setup()

    renderWithProviders(<WardrobeAddPage />)
    await user.click(screen.getByRole('button', { name: /сохранить вещь/i }))

    expect(await screen.findByText('Укажите название')).toBeInTheDocument()
    expect(screen.getAllByText('Выберите категорию')).toHaveLength(2)
  })

  it('adds new wardrobe item', async () => {
    const randomSpy = jest.spyOn(Math, 'random').mockReturnValue(0.5)
    const user = userEvent.setup()

    renderWithProviders(
      <>
        <Routes>
          <Route path="/wardrobe" element={<WardrobeListPage />} />
          <Route path="/wardrobe/add" element={<WardrobeAddPage />} />
        </Routes>
        <ToastContainer aria-label="Уведомления" />
      </>,
      [],
      ['/wardrobe/add'],
    )

    try {
      await user.type(screen.getByLabelText(/название/i), 'Новая куртка')
      await user.selectOptions(
        screen.getByRole('combobox', { name: /категория/i }),
        'Верхняя одежда',
      )

      const saveButton = screen.getByRole('button', {
        name: /сохранить вещь/i,
      })

      await user.click(saveButton)

      expect(saveButton).toHaveTextContent(/сохраняем.../i)
      expect(saveButton).toBeDisabled()

      expect(
        await screen.findByText(/вещь добавлена/i, undefined, {
          timeout: 3000,
        }),
      ).toBeInTheDocument()
      expect(
        await screen.findByText('Новая куртка', undefined, { timeout: 3000 }),
      ).toBeInTheDocument()
    } finally {
      randomSpy.mockRestore()
    }
  })

})
