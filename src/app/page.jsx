'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getTrendingArticles, getAllArticles } from '@/lib/firebase/articleService';

function isValidUrl(url) {
  if (!url || typeof url !== 'string') return false;
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

function getDateValue(dateInput) {
  if (!dateInput) return null;
  if (typeof dateInput?.toDate === 'function') return dateInput.toDate();
  return new Date(dateInput);
}

function isToday(dateInput) {
  const date = getDateValue(dateInput);
  if (!date || Number.isNaN(date.getTime())) return false;
  const now = new Date();
  return (
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate()
  );
}

function formatTimeAgo(dateInput) {
  const date = getDateValue(dateInput);
  if (!date || Number.isNaN(date.getTime())) return 'Recently';
  const diffMs = Date.now() - date.getTime();
  const hours = Math.floor(diffMs / (1000 * 60 * 60));
  if (hours < 1) return 'Just now';
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export default function HomePage() {
  const [trendingArticles, setTrendingArticles] = useState([]);
  const [allArticles, setAllArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadArticles();
  }, []);

  const loadArticles = async () => {
    try {
      setLoading(true);
      const [trending, all] = await Promise.all([getTrendingArticles(8), getAllArticles()]);
      setTrendingArticles(trending || []);
      setAllArticles(all || []);
      setError(null);
    } catch (err) {
      console.error('Error loading articles:', err);
      setError('Failed to load articles. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const categories = useMemo(() => {
    const counts = allArticles.reduce((acc, article) => {
      const key = article.category || 'General';
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);
  }, [allArticles]);

  const latestArticles = useMemo(() => allArticles.slice(0, 8), [allArticles]);
  const latestIds = useMemo(
    () => new Set(latestArticles.map((article) => article.id).filter(Boolean)),
    [latestArticles]
  );
  const trendingFeed = useMemo(
    () => trendingArticles.filter((article) => !latestIds.has(article.id)).slice(0, 6),
    [trendingArticles, latestIds]
  );
  const trendingIds = useMemo(
    () => new Set(trendingFeed.map((article) => article.id).filter(Boolean)),
    [trendingFeed]
  );
  const otherNewsFeed = useMemo(
    () =>
      allArticles
        .filter((article) => !latestIds.has(article.id) && !trendingIds.has(article.id))
        .slice(0, 10),
    [allArticles, latestIds, trendingIds]
  );

  const heroArticle = latestArticles[0];
  const latestFeed = latestArticles.slice(heroArticle ? 1 : 0);
  const rightTrending = trendingArticles.slice(0, 6);
  const breakingArticles = useMemo(() => {
    const todays = allArticles.filter((article) => isToday(article.createdAt));
    return (todays.length ? todays : allArticles).slice(0, 8);
  }, [allArticles]);
  const tickerItems = breakingArticles.length
    ? breakingArticles.map((article) => article.title).join(' | ')
    : 'TechPulse shares tech-related articles edited in-house across AI, startups, cybersecurity, cloud, and gadgets';
  const isHeroToday = heroArticle ? isToday(heroArticle.createdAt) : false;

  if (error) {
    return (
      <div className="news-shell">
        <div className="panel-card p-6 text-destructive border-destructive/40">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <section className="ticker">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center gap-3 overflow-hidden">
          <span className="live-badge">Breaking</span>
          <div className="overflow-hidden flex-1">
            <div className="ticker-track text-sm text-muted-foreground">
              <span>{tickerItems}</span>
              <span aria-hidden="true">{tickerItems}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="news-shell">
        <div className="news-grid">
          <aside className="news-panel hidden md:block">
            <div className="panel-card p-4">
              <p className="section-label mb-4">Sections</p>
              <nav className="space-y-1.5">
                <Link href="/" className="nav-link nav-link-active block text-left">Top Stories</Link>
                {categories.map((category) => (
                  <Link
                    key={category.name}
                    href={`/category/${encodeURIComponent(category.name)}`}
                    className="nav-link block text-left"
                  >
                    <span className="flex items-center justify-between">
                      <span>{category.name}</span>
                      <span className="text-xs text-muted-foreground">{category.count}</span>
                    </span>
                  </Link>
                ))}
              </nav>
            </div>
          </aside>

          <main className="space-y-4">
            {loading && !heroArticle ? (
              <>
                <div className="hero-shell p-4 sm:p-6 animate-pulse h-[280px]" />
                {[1, 2, 3].map((i) => (
                  <div key={i} className="surface-card animate-pulse h-36" />
                ))}
              </>
            ) : !loading && allArticles.length === 0 ? (
              <div className="panel-card p-8 text-center">
                <h2 className="text-xl font-semibold text-foreground mb-2">No articles yet</h2>
                <p className="text-sm text-muted-foreground">
                  Articles will appear here once they are published.
                </p>
              </div>
            ) : (
              <>
                {heroArticle && (
                  <Link href={`/article/${heroArticle.slug}`} className="block group">
                    <article className="hero-shell overflow-hidden hover-lift">
                      <div className="relative aspect-[16/8] sm:aspect-[16/7]">
                        <Image
                          src={isValidUrl(heroArticle.coverImage) ? heroArticle.coverImage : '/placeholder.svg'}
                          alt={heroArticle.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 hero-overlay" />
                        <div className="absolute left-4 right-4 sm:left-6 sm:right-6 bottom-4 sm:bottom-6">
                          <div className="flex items-center gap-2 mb-3">
                            <span className="breaking-chip">{isHeroToday ? 'Breaking' : 'Latest'}</span>
                            <span className="tag-glow px-3 py-1 text-xs font-semibold">
                              {heroArticle.category || 'General'}
                            </span>
                          </div>
                          <h1 className="text-2xl sm:text-3xl lg:text-4xl text-white mb-2 line-clamp-2">
                            {heroArticle.title}
                          </h1>
                          <p className="text-sm sm:text-base text-slate-200/90 max-w-3xl line-clamp-2">
                            {heroArticle.excerpt}
                          </p>
                        </div>
                      </div>
                    </article>
                  </Link>
                )}

                <section className="space-y-3">
                  <p className="section-label">Latest Articles</p>
                  {latestFeed.map((article, index) => (
                    <Link key={article.id} href={`/article/${article.slug}`} className="block group">
                      <article
                        className="surface-card hover-lift p-3 sm:p-4"
                        style={{ animationDelay: `${index * 45}ms` }}
                      >
                        <div className="flex gap-3 sm:gap-4">
                          <div className="relative w-24 h-24 sm:w-32 sm:h-24 rounded-xl overflow-hidden flex-shrink-0">
                            <Image
                              src={isValidUrl(article.coverImage) ? article.coverImage : '/placeholder.svg'}
                              alt={article.title}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              {index < 2 && <span className="breaking-chip">Hot</span>}
                              <span className="tag-glow px-2.5 py-1 text-[11px] font-semibold">
                                {article.category || 'General'}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                {formatTimeAgo(article.createdAt)}
                              </span>
                            </div>
                            <h2 className="text-base sm:text-lg text-foreground line-clamp-2 mb-1">
                              {article.title}
                            </h2>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {article.excerpt}
                            </p>
                          </div>
                        </div>
                      </article>
                    </Link>
                  ))}
                </section>

                {trendingFeed.length > 0 && (
                  <section className="space-y-3">
                    <p className="section-label">Trending Articles</p>
                    {trendingFeed.map((article, index) => (
                      <Link key={article.id} href={`/article/${article.slug}`} className="block group">
                        <article
                          className="surface-card hover-lift p-3 sm:p-4"
                          style={{ animationDelay: `${index * 45}ms` }}
                        >
                          <div className="flex gap-3 sm:gap-4">
                            <div className="relative w-24 h-24 sm:w-32 sm:h-24 rounded-xl overflow-hidden flex-shrink-0">
                              <Image
                                src={isValidUrl(article.coverImage) ? article.coverImage : '/placeholder.svg'}
                                alt={article.title}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <span className="breaking-chip">Trending</span>
                                <span className="tag-glow px-2.5 py-1 text-[11px] font-semibold">
                                  {article.category || 'General'}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                  {formatTimeAgo(article.createdAt)}
                                </span>
                              </div>
                              <h2 className="text-base sm:text-lg text-foreground line-clamp-2 mb-1">
                                {article.title}
                              </h2>
                              <p className="text-sm text-muted-foreground line-clamp-2">
                                {article.excerpt}
                              </p>
                            </div>
                          </div>
                        </article>
                      </Link>
                    ))}
                  </section>
                )}

                {otherNewsFeed.length > 0 && (
                  <section className="space-y-3">
                    <p className="section-label">More Articles</p>
                    {otherNewsFeed.map((article, index) => (
                      <Link key={article.id} href={`/article/${article.slug}`} className="block group">
                        <article
                          className="surface-card hover-lift p-3 sm:p-4"
                          style={{ animationDelay: `${index * 45}ms` }}
                        >
                          <div className="flex gap-3 sm:gap-4">
                            <div className="relative w-24 h-24 sm:w-32 sm:h-24 rounded-xl overflow-hidden flex-shrink-0">
                              <Image
                                src={isValidUrl(article.coverImage) ? article.coverImage : '/placeholder.svg'}
                                alt={article.title}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <span className="tag-glow px-2.5 py-1 text-[11px] font-semibold">
                                  {article.category || 'General'}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                  {formatTimeAgo(article.createdAt)}
                                </span>
                              </div>
                              <h2 className="text-base sm:text-lg text-foreground line-clamp-2 mb-1">
                                {article.title}
                              </h2>
                              <p className="text-sm text-muted-foreground line-clamp-2">
                                {article.excerpt}
                              </p>
                            </div>
                          </div>
                        </article>
                      </Link>
                    ))}
                  </section>
                )}
              </>
            )}
          </main>

          <aside className="space-y-4">
            <div className="panel-card p-4">
              <p className="section-label mb-3">Trending</p>
              <div className="space-y-3">
                {rightTrending.length === 0 && (
                  <p className="text-sm text-muted-foreground">No trending stories yet.</p>
                )}
                {rightTrending.map((article, index) => (
                  <Link
                    key={article.id || index}
                    href={`/article/${article.slug}`}
                    className="block group"
                  >
                    <article className="rounded-xl border border-border p-3 hover-lift bg-card">
                      <p className="text-xs text-muted-foreground mb-1">
                        {String(index + 1).padStart(2, '0')} | {formatTimeAgo(article.createdAt)}
                      </p>
                      <h3 className="text-sm font-semibold text-foreground line-clamp-2 group-hover:text-accent transition-colors">
                        {article.title}
                      </h3>
                    </article>
                  </Link>
                ))}
              </div>
            </div>

            <div className="panel-card p-4">
              <p className="section-label mb-3">Daily Brief</p>
              <h3 className="text-lg text-foreground mb-2">Join our instant feed</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Get real-time updates from TechPulse directly in your inbox.
              </p>
              <Link href="/trending" className="neon-button inline-flex px-4 py-2 text-sm font-semibold">
                Explore Trending
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
