'use client';

import { useEffect, useState } from 'react';
import ArticleCard from '@/components/ArticleCard';
import { getTrendingArticles, getAllArticles } from '@/lib/firebase/articleService';

export default function TrendingPage() {
  const [trendingArticles, setTrendingArticles] = useState([]);
  const [allArticles, setAllArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('views');

  useEffect(() => {
    loadArticles();
  }, []);

  const loadArticles = async () => {
    try {
      setLoading(true);
      const [trending, all] = await Promise.all([
        getTrendingArticles(10),
        getAllArticles()
      ]);
      setTrendingArticles(trending);
      setAllArticles(all);
    } catch (error) {
      console.error('Error loading articles:', error);
    } finally {
      setLoading(false);
    }
  };

  const getSortedArticles = () => {
    let sorted = [...allArticles];

    switch (sortBy) {
      case 'views':
        return sorted.sort((a, b) => (b.views || 0) - (a.views || 0));
      case 'likes':
        return sorted.sort((a, b) => (b.likes || 0) - (a.likes || 0));
      case 'comments':
        return sorted.sort((a, b) => (b.comments || 0) - (a.comments || 0));
      case 'recent':
        return sorted;
      default:
        return sorted;
    }
  };

  const sortedArticles = getSortedArticles();

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-8 sm:py-12 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
            Trending Now
          </h1>
          <p className="text-muted-foreground text-lg">
            The most popular tech articles right now
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Trending Articles */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-foreground mb-8">
              Top Stories
            </h2>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-secondary rounded-lg p-4 animate-pulse h-64" />
                ))}
              </div>
            ) : trendingArticles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {trendingArticles.map((article, index) => (
                  <div key={article.id} className="relative">
                    {index < 3 && (
                      <div className="absolute top-4 right-4 z-30 bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center text-base font-extrabold shadow-xl border-2 border-white">
                        {index + 1}
                      </div>
                    )}
                    <ArticleCard article={article} featured />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-secondary rounded-lg">
                <p className="text-muted-foreground">No trending articles yet</p>
              </div>
            )}
          </div>

          {/* All Articles with Sort */}
          <div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
              <h2 className="text-2xl font-bold text-foreground">
                All Articles
              </h2>
              <div className="w-full sm:w-auto">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-secondary focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="recent">Most Recent</option>
                  <option value="views">Most Views</option>
                  <option value="likes">Most Likes</option>
                  <option value="comments">Most Comments</option>
                </select>
              </div>
            </div>

            {loading ? (
              <div className="space-y-4">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-secondary rounded-lg p-4 animate-pulse h-24" />
                ))}
              </div>
            ) : sortedArticles.length === 0 ? (
              <div className="text-center py-12 bg-secondary rounded-lg">
                <p className="text-muted-foreground">No articles available</p>
              </div>
            ) : (
              <div className="space-y-4">
                {sortedArticles.map((article) => (
                  <ArticleCard key={article.id} article={article} featured={false} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
