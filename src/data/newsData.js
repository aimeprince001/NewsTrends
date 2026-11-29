export const categories = [
  { id: 'all', name: 'Top Stories', icon: '🔥', names: { en: 'Top Stories', rw: 'Amakuru Makecuru', fr: 'À la une' } },
  { id: 'politics', name: 'Politics', icon: '🏛️', names: { en: 'Politics', rw: 'Politiki', fr: 'Politique' } },
  { id: 'sports', name: 'Sports', icon: '🏆', names: { en: 'Sports', rw: 'Imikino', fr: 'Sports' } },
  { id: 'entertainment', name: 'Entertainment', icon: '🎬', names: { en: 'Entertainment', rw: 'Ibyishimo', fr: 'Divertissement' } },
  { id: 'social', name: 'Social', icon: '🌐', names: { en: 'Social', rw: 'Imibereho', fr: 'Social' } },
  { id: 'technology', name: 'Technology', icon: '💻', names: { en: 'Technology', rw: 'Ikoranabuhanga', fr: 'Technologie' } },
  { id: 'business', name: 'Business', icon: '📈', names: { en: 'Business', rw: 'Ubucuruzi', fr: 'Économie' } },
  { id: 'health', name: 'Health', icon: '🩺', names: { en: 'Health', rw: 'Ubuzima', fr: 'Santé' } },
]

const img = (seed, w = 800) =>
  `https://picsum.photos/seed/${seed}/${w}/${Math.round((w * 2) / 3)}`

export const articles = []

export const localizeArticle = (a, lang = 'en') => {
  if (!a) return a
  const pack = a[lang] || a.en
  return { ...a, title: pack.title, excerpt: pack.excerpt, body: pack.body }
}

export const localizeList = (list, lang = 'en') =>
  list.map((a) => localizeArticle(a, lang))

export const getArticles = (lang = 'en') => localizeList(articles, lang)

export const getArticleById = (id, lang = 'en') =>
  localizeArticle(articles.find((a) => a.id === id), lang)

export const getArticlesByCategory = (cat, lang = 'en') =>
  localizeList(
    cat === 'all' ? articles : articles.filter((a) => a.category === cat),
    lang
  )

export const searchArticles = (q, lang = 'en') => {
  const term = q.trim().toLowerCase()
  const pool = localizeList(articles, lang)
  if (!term) return pool
  return pool.filter(
    (a) =>
      a.title.toLowerCase().includes(term) ||
      a.excerpt.toLowerCase().includes(term) ||
      a.category.toLowerCase().includes(term) ||
      a.author.toLowerCase().includes(term)
  )
}

export const getTrending = (lang = 'en') =>
  localizeList(
    articles.filter((a) => a.trending),
    lang
  )

export const categoryLabel = (id, lang = 'en') =>
  categories.find((c) => c.id === id)?.names?.[lang] ||
  categories.find((c) => c.id === id)?.name ||
  id

export const trendingArticles = articles.filter((a) => a.trending)