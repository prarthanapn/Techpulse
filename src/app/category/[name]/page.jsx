'use client';

import { useEffect, useState, use } from 'react';
import ArticleCard from '@/components/ArticleCard';
import { getArticlesByCategory } from '@/lib/firebase/articleService';

const CATEGORY_INFO = {
  ai: { title: 'AI & Machine Learning', description: 'Latest in artificial intelligence and machine learning' },
  startups: { title: 'Startups', description: 'News and updates from the startup ecosystem' },
  gadgets: { title: 'Gadgets', description: 'Latest gadgets and consumer technology' },
  development: { title: 'Development', description: 'Software development, frameworks, and tools' },
  cybersecurity: { title: 'Cybersecurity', description: 'Security threats, vulnerabilities, and best practices' }
};

export default function CategoryPage({ params }) {
  const resolvedParams = use(params);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const categorySlug = decodeURIComponent(resolvedParams.name || '').toLowerCase();
  const slugToCategoryName = {
    ai: 'AI',
    startups: 'Startups',
    gadgets: 'Gadgets',
    development: 'Development',
    cybersecurity: 'Cybersecurity'
  };
  const categoryName = slugToCategoryName[categorySlug] ||
    (categorySlug.charAt(0).toUpperCase() + categorySlug.slice(1));
  const categoryInfo = CATEGORY_INFO[categorySlug] || {
    title: categoryName,
    description: `Articles about ${categoryName}`
  };

  useEffect(() => {
    loadArticles();
  }, [categorySlug]);

  const loadArticles = async () => {
    try {
      setLoading(true);
      const data = await getArticlesByCategory(categoryName);
      setArticles(data);
    } catch (error) {
      console.error('Error loading articles:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-8 sm:py-12 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
            {categoryInfo.title}
          </h1>
          <p className="text-muted-foreground text-lg">
            {categoryInfo.description}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid grid-cols-1 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-secondary rounded-lg p-4 animate-pulse h-24" />
              ))}
            </div>
          ) : articles.length === 0 ? (
            <div className="text-center py-12 bg-secondary rounded-lg">
              <p className="text-muted-foreground text-lg">
                No articles in {categoryInfo.title} yet
              </p>
            </div>
          ) : (
            <>
              <p className="text-muted-foreground mb-8">
                {articles.length} article{articles.length !== 1 ? 's' : ''}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.map((article) => (
                  <ArticleCard key={article.id} article={article} featured={false} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
