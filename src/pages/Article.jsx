import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { categoryLabel } from '../data/newsData'
import { useNewsArticles } from '../data/useNewsArticles'
import { useBookmarks } from '../context/BookmarksContext'
import { useHistory } from '../context/HistoryContext'
import { useLang } from '../context/LanguageContext'
import NewsCard from '../components/NewsCard'
import { ArticleSkeleton } from '../components/Skeleton'

const getYouTubeEmbedUrl = (value) => {
  if (!value) return ''
  try {
    const url = new URL(value)
    const host = url.hostname.replace(/^www\./, '')
    let videoId = ''
    if (host === 'youtu.be') videoId = url.pathname.split('/').filter(Boolean)[0] || ''
    else if (['youtube.com', 'm.youtube.com', 'youtube-nocookie.com'].includes(host)) {
      videoId = url.searchParams.get('v') || url.pathname.match(/^\/(?:embed|shorts|live)\/([^/?]+)/)?.[1] || ''
    }
    return /^[a-zA-Z0-9_-]{11}$/.test(videoId) ? `https://www.youtube-nocookie.com/embed/${videoId}` : ''
  } catch {
    return ''
  }
}

export default function Article() {
  const { id } = useParams()
  const { lang, t } = useLang()
  const { articles, loading } = useNewsArticles(lang)
  const article = articles.find((a) => String(a.id) === String(id))
  const { has, toggle } = useBookmarks()
  const { record } = useHistory()

  useEffect(() => {
    if (id) record(id)
  }, [id])

  if (loading) return <div className="page article-page"><ArticleSkeleton /></div>

  if (!article) {
    return (
      <div className="page">
        <div className="empty">
          <h2>{t('storyNotFound')}</h2>
          <Link to="/" className="btn btn-primary">
            {t('backHome')}
          </Link>
        </div>
      </div>
    )
  }

  const saved = has(article.id)
  const youtubeEmbedUrl = getYouTubeEmbedUrl(article.youtubeUrl)
  const youtubeWatchUrl = youtubeEmbedUrl ? `https://www.youtube.com/watch?v=${youtubeEmbedUrl.split('/embed/')[1]}` : ''
  const related = articles.filter((a) => a.category === article.category && a.id !== article.id).slice(0, 3)

  return (
    <div className="page article-page">
      <div className="breadcrumbs">
        <Link to="/">{t('home')}</Link>
        <span>/</span>
        <Link to={`/category/${article.category}`}>
          {categoryLabel(article.category, lang)}
        </Link>
        <span>/</span>
        <span className="crumb-current">{t('story')}</span>
      </div>

      <article className="article">
        <header className="article-head">
          <span className="hero-badge">
            {categoryLabel(article.category, lang)}
          </span>
          <h1>{article.title}</h1>
          <p className="article-lead">{article.excerpt}</p>
          <div className="article-meta">
            <span className="author">
              {t('by')} {article.author}
            </span>
            <span className="dot">•</span>
            <span>{article.source}</span>
            <span className="dot">•</span>
            <span>{article.time}</span>
            <span className="dot">•</span>
            <span>
              {article.readMins} {t('minRead')}
            </span>
          </div>
          <div className="article-actions">
            <button
              className={`btn ${saved ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => toggle(article.id)}
            >
              {saved ? `★ ${t('savedStory')}` : `☆ ${t('saveStory')}`}
            </button>
            <button
              className="btn btn-ghost"
              onClick={() => navigator.clipboard?.writeText(window.location.href)}
            >
              🔗 {t('share')}
            </button>
          </div>
        </header>

        {(() => {
          const storyImages = [...new Set((article.images?.length ? article.images : [article.image]).filter(Boolean))]
          const paragraphs = (article.body || '').split('\n\n').map((p) => p.trim()).filter(Boolean)
          const inlineImages = storyImages.slice(1)
          return (
            <>
              {storyImages[0] && (
                <img className="article-cover" src={storyImages[0]} alt={`${article.title} — image 1`} />
              )}
              <div className="article-body">
                {paragraphs.map((paragraph, index) => {
                  const imageAfter = inlineImages.filter((_, imageIndex) =>
                    Math.floor(((imageIndex + 1) * paragraphs.length) / (inlineImages.length + 1)) === index + 1
                  )
                  return (
                    <div className="article-story-section" key={index}>
                      <p>{paragraph}</p>
                      {imageAfter.map((imageUrl) => (
                        <img
                          className="article-inline-image"
                          src={imageUrl}
                          alt={`${article.title} — story image`}
                          key={imageUrl}
                        />
                      ))}
                    </div>
                  )
                })}
                {paragraphs.length === 0 && inlineImages.map((imageUrl) => (
                  <img className="article-inline-image" src={imageUrl} alt={`${article.title} — story image`} key={imageUrl} />
                ))}
              </div>
            </>
          )
        })()}
        {youtubeEmbedUrl && (
          <section className="article-video-section" aria-label="Related video">
            <div className="article-video-heading">
              <span className="article-video-kicker">WATCH THE VIDEO</span>
              <h2>Related video</h2>
              <p>Watch this video for more context on the story.</p>
            </div>
            <div className="article-video-frame">
              <iframe
                src={youtubeEmbedUrl}
                title={`YouTube video related to ${article.title}`}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <a className="article-video-fallback" href={youtubeWatchUrl} target="_blank" rel="noopener noreferrer">
              <span>Having trouble playing the video?</span>
              <strong>Watch directly on YouTube ↗</strong>
            </a>
          </section>
        )}
      </article>

      {related.length > 0 && (
        <section className="section">
          <div className="section-head">
            <h2>{t('relatedStories')}</h2>
          </div>
          <div className="news-grid">
            {related.map((a) => (
              <NewsCard key={a.id} article={a} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}