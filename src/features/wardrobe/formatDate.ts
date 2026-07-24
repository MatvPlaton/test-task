const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

export const formatWardrobeDate = (date: string) =>
  dateFormatter.format(new Date(date))
