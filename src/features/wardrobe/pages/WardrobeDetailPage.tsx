import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAppDispatch, useAppSelector } from '../../../app/hooks'
import { formatWardrobeDate } from '../formatDate'
import {
  deleteWardrobeItem,
  fetchWardrobeItems,
  selectWardrobeItemById,
  selectWardrobeMutationStatus,
  selectWardrobeStatus,
} from '../wardrobeSlice'
import styles from './Wardrobe.module.scss'

const getDeleteError = (error: unknown) =>
  typeof error === 'string' ? error : 'Не удалось удалить вещь.'

function WardrobeDetailPage() {
  const { id = '' } = useParams()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const status = useAppSelector(selectWardrobeStatus)
  const mutationStatus = useAppSelector(selectWardrobeMutationStatus)
  const item = useAppSelector((state) => selectWardrobeItemById(state, id))
  const isDeleting = mutationStatus === 'loading'

  useEffect(() => {
    if (status === 'idle') {
      void dispatch(fetchWardrobeItems())
    }
  }, [dispatch, status])

  const handleDelete = async () => {
    if (!item) {
      return
    }

    const confirmed = window.confirm(`Удалить «${item.name}» из гардероба?`)

    if (!confirmed) {
      return
    }

    try {
      await dispatch(deleteWardrobeItem(item.id)).unwrap()
      toast.success('Вещь удалена')
      navigate('/wardrobe')
    } catch (error) {
      toast.error(getDeleteError(error))
    }
  }

  if (status === 'idle' || (status === 'loading' && !item)) {
    return (
      <main className={styles.page}>
        <div className={styles.centerState}>
          <span className={styles.spinner} />
          <p>Загружаем вещь...</p>
        </div>
      </main>
    )
  }

  if (!item) {
    return (
      <main className={styles.page}>
        <section className={styles.emptyState}>
          <h1>Вещь не найдена</h1>
          <p>Она могла быть удалена или ссылка устарела.</p>
          <Link className={styles.primaryAction} to="/wardrobe">
            Вернуться к списку
          </Link>
        </section>
      </main>
    )
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Детали вещи</p>
          <h1>{item.name}</h1>
          <p className={styles.subtitle}>
            Полная информация о вещи и управление записью.
          </p>
        </div>
        <Link className={styles.secondaryAction} to="/wardrobe">
          К списку
        </Link>
      </header>

      <section className={styles.detail}>
        <img className={styles.detailImage} src={item.imageUrl} alt={item.name} />
        <div className={styles.detailInfo}>
          <span className={styles.category}>{item.category}</span>
          <dl className={styles.metaGrid}>
            <div>
              <dt>ID</dt>
              <dd>{item.id}</dd>
            </div>
            <div>
              <dt>Название</dt>
              <dd>{item.name}</dd>
            </div>
            <div>
              <dt>Категория</dt>
              <dd>{item.category}</dd>
            </div>
            <div>
              <dt>Дата добавления</dt>
              <dd>{formatWardrobeDate(item.addedAt)}</dd>
            </div>
            <div>
              <dt>Изображение</dt>
              <dd>{item.imageUrl}</dd>
            </div>
          </dl>
          <button
            className={styles.dangerAction}
            disabled={isDeleting}
            onClick={handleDelete}
            type="button"
          >
            {isDeleting ? 'Удаляем...' : 'Удалить'}
          </button>
        </div>
      </section>
    </main>
  )
}

export default WardrobeDetailPage
