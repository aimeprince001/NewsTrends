import { Link, useParams } from 'react-router-dom'
import { categories, categoryLabel } from '../data/newsData'
import { useNewsArticles } from '../data/useNewsArticles'
import { useLang } from '../context/LanguageContext'
import NewsCard from '../components/NewsCard'
import { NewsGridSkeleton } from '../components/Skeleton'

export default function Category() {
  const { id } = useParams()
  const { lang, t } = useLang()
  const cat = categories.find((c) => c.id === id)
  const { articles, loading } = useNewsArticles(lang)
  const list = id === 'all' ? articles : articles.filter((a) => a.category === id)

  return (
    <div className="page">
      <div className="page-hero">
        <div>
          <h1>{categoryLabel(id, lang)}</h1>
          <p className="muted">
            {list.length} {t('stories')} {t('streamingLive')}
          </p>
        </div>
      </div>

      {loading ? <NewsGridSkeleton count={6} /> : list.length === 0 ? (
        <div className="empty">
          <h2>{t('noMatches')}</h2>
          <Link to="/" className="btn btn-primary">
            {t('backHome')}
          </Link>
        </div>
      ) : (
        <div className="news-grid">
          {list.map((a) => (
            <NewsCard key={a.id} article={a} />
          ))}
        </div>
      )}
    </div>
  )
}