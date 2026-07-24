import type { CSSProperties } from 'react'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAppDispatch, useAppSelector } from '../../../app/hooks'
import { formatWardrobeDate } from '../formatDate'
import {
  fetchWardrobeItems,
  selectWardrobeError,
  selectWardrobeItems,
  selectWardrobeStatus,
} from '../wardrobeSlice'
import styles from './Wardrobe.module.scss'

const PAGE_SIZE = 6

const skeletonCards = Array.from({ length: PAGE_SIZE }, (_, index) => index)

function WardrobeListPage() {
  const dispatch = useAppDispatch()
  const items = useAppSelector(selectWardrobeItems)
  const status = useAppSelector(selectWardrobeStatus)
  const error = useAppSelector(selectWardrobeError)
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
    if (status === 'idle') {
      void dispatch(fetchWardrobeItems())
    }
  }, [dispatch, status])

  useEffect(() => {
    if (status === 'failed' && error) {
      toast.error(error)
    }
  }, [error, status])

  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE))
  const activePage = Math.min(currentPage, totalPages)

  const visibleItems = useMemo(() => {
    const startIndex = (activePage - 1) * PAGE_SIZE
    return items.slice(startIndex, startIndex + PAGE_SIZE)
  }, [activePage, items])

  const isInitialLoading = status === 'loading' && items.length === 0

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Гардероб</p>
          <h1>Вещи пользователя</h1>
          <p className={styles.subtitle}>
            Карточки с категорией, датой добавления и быстрым переходом в
            детали.
          </p>
        </div>
        <Link className={styles.primaryAction} to="/wardrobe/add">
          Добавить вещь
        </Link>
      </header>

      {isInitialLoading ? (
        <section className={styles.grid} aria-label="Загрузка вещей">
          {skeletonCards.map((card) => (
            <article className={styles.skeletonCard} key={card}>
              <div className={styles.skeletonImage} />
              <div className={styles.skeletonLineWide} />
              <div className={styles.skeletonLine} />
            </article>
          ))}
        </section>
      ) : null}

      {!isInitialLoading && items.length === 0 ? (
        <section className={styles.emptyState}>
          <h2>Гардероб пока пуст</h2>
          <p>Добавьте первую вещь, чтобы она появилась в списке.</p>
          <Link className={styles.primaryAction} to="/wardrobe/add">
            Добавить вещь
          </Link>
        </section>
      ) : null}

      {!isInitialLoading && items.length > 0 ? (
        <>
          <section className={styles.grid} aria-label="Список вещей">
            {visibleItems.map((item, index) => (
              <Link
                className={styles.card}
                key={item.id}
                style={{ animationDelay: `${index * 70}ms` } as CSSProperties}
                to={`/wardrobe/${item.id}`}
              >
                <img src={item.imageUrl} alt={item.name} />
                <div className={styles.cardBody}>
                  <span className={styles.category}>{item.category}</span>
                  <h2>{item.name}</h2>
                  <p>Добавлено {formatWardrobeDate(item.addedAt)}</p>
                </div>
              </Link>
            ))}
          </section>

          <nav className={styles.pagination} aria-label="Пагинация вещей">
            <button
              className={styles.pageButton}
              disabled={activePage === 1}
              onClick={() => setCurrentPage((page) => page - 1)}
              type="button"
            >
              Назад
            </button>
            <span>
              Страница {activePage} из {totalPages}
            </span>
            <button
              className={styles.pageButton}
              disabled={activePage === totalPages}
              onClick={() => setCurrentPage((page) => page + 1)}
              type="button"
            >
              Вперед
            </button>
          </nav>
        </>
      ) : null}
    </main>
  )
}

export default WardrobeListPage
