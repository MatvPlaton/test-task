import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAppDispatch, useAppSelector } from '../../../app/hooks'
import { fallbackImageUrl } from '../api/wardrobeApi'
import { WARDROBE_CATEGORIES, type WardrobeCategory } from '../types'
import {
  addWardrobeItem,
  selectWardrobeMutationStatus,
} from '../wardrobeSlice'
import styles from './Wardrobe.module.scss'

type AddWardrobeFormValues = {
  name: string
  category: WardrobeCategory | ''
  addedAt: string
  image: FileList
}

const getToday = () => new Date().toISOString().slice(0, 10)

const getSubmitError = (error: unknown) =>
  typeof error === 'string' ? error : 'Не удалось добавить вещь.'

const getImageUrl = (files: FileList | undefined) => {
  const file = files?.[0]

  if (file && typeof URL !== 'undefined' && 'createObjectURL' in URL) {
    return URL.createObjectURL(file)
  }

  return fallbackImageUrl
}

function WardrobeAddPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const mutationStatus = useAppSelector(selectWardrobeMutationStatus)
  const isSubmitting = mutationStatus === 'loading'
  const {
    formState: { errors },
    handleSubmit,
    register,
  } = useForm<AddWardrobeFormValues>({
    defaultValues: {
      name: '',
      category: '',
      addedAt: getToday(),
    },
  })

  const onSubmit = handleSubmit(async (values) => {
    try {
      await dispatch(
        addWardrobeItem({
          name: values.name.trim(),
          category: values.category as WardrobeCategory,
          addedAt: values.addedAt || getToday(),
          imageUrl: getImageUrl(values.image),
        }),
      ).unwrap()

      toast.success('Вещь добавлена')
      navigate('/wardrobe')
    } catch (error) {
      toast.error(getSubmitError(error))
    }
  })

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Новая вещь</p>
          <h1>Добавить в гардероб</h1>
          <p className={styles.subtitle}>
            Заполните основные данные, а изображение можно заменить своим
            файлом.
          </p>
        </div>
        <Link className={styles.secondaryAction} to="/wardrobe">
          К списку
        </Link>
      </header>

      <form className={styles.form} onSubmit={onSubmit}>
        <label className={styles.field}>
          <span>Название</span>
          <input
            className={styles.input}
            placeholder="Например, шерстяное пальто"
            {...register('name', {
              required: 'Укажите название',
              validate: (value) =>
                value.trim().length > 0 || 'Укажите название',
            })}
          />
          {errors.name ? (
            <span className={styles.error}>{errors.name.message}</span>
          ) : null}
        </label>

        <label className={styles.field}>
          <span>Категория</span>
          <select
            className={styles.input}
            {...register('category', { required: 'Выберите категорию' })}
          >
            <option value="">Выберите категорию</option>
            {WARDROBE_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.category ? (
            <span className={styles.error}>{errors.category.message}</span>
          ) : null}
        </label>

        <label className={styles.field}>
          <span>Дата добавления</span>
          <input className={styles.input} type="date" {...register('addedAt')} />
        </label>

        <label className={styles.field}>
          <span>Изображение</span>
          <input
            accept="image/*"
            className={styles.fileInput}
            type="file"
            {...register('image')}
          />
          <span className={styles.hint}>
            Если файл не выбран, будет использован placeholder.
          </span>
        </label>

        <div className={styles.actions}>
          <button
            className={styles.primaryAction}
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting ? 'Сохраняем...' : 'Сохранить вещь'}
          </button>
          <Link className={styles.secondaryAction} to="/wardrobe">
            Отмена
          </Link>
        </div>
      </form>
    </main>
  )
}

export default WardrobeAddPage
