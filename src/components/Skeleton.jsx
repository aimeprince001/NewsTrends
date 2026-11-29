export function SkeletonBlock({ className = '', style = {} }) {
  return <span aria-hidden="true" className={`skeleton-block ${className}`} style={style} />
}

export function NewsCardSkeleton({ layout = 'grid' }) {
  return (
    <article className={`news-card news-card--${layout} skeleton-card`} aria-hidden="true">
      <SkeletonBlock className="skeleton-media" />
      <div className="news-card-body">
        <SkeletonBlock className="skeleton-line skeleton-short" />
        <SkeletonBlock className="skeleton-line skeleton-title" />
        <SkeletonBlock className="skeleton-line" />
        <SkeletonBlock className="skeleton-line skeleton-medium" />
        <div className="skeleton-meta"><SkeletonBlock /><SkeletonBlock /><SkeletonBlock /></div>
      </div>
    </article>
  )
}

export function NewsGridSkeleton({ count = 6 }) {
  return <div className="news-grid" aria-label="Loading stories" aria-busy="true">
    {Array.from({ length: count }, (_, i) => <NewsCardSkeleton key={i} />)}
  </div>
}

export function ArticleSkeleton() {
  return <div className="article-skeleton" aria-label="Loading article" aria-busy="true">
    <SkeletonBlock className="skeleton-line skeleton-short" />
    <SkeletonBlock className="skeleton-line skeleton-heading" />
    <SkeletonBlock className="skeleton-line skeleton-medium" />
    <div className="skeleton-meta"><SkeletonBlock /><SkeletonBlock /><SkeletonBlock /></div>
    <SkeletonBlock className="skeleton-cover" />
    <div className="article-skeleton-copy">
      {Array.from({ length: 8 }, (_, i) => <SkeletonBlock key={i} className="skeleton-line" style={{ width: `${i % 3 === 0 ? 78 : i % 2 === 0 ? 91 : 100}%` }} />)}
    </div>
  </div>
}
