'use client';

import { useEffect, useRef, useState } from 'react';
import { getAllArticles } from '@/lib/firebase/articleService';
import ArticleCard from '@/components/ArticleCard';

const CATEGORIES = [
  { name: 'AI', description: 'Artificial Intelligence, Machine Learning, and Deep Learning' },
  { name: 'Startups', description: 'Emerging startups and entrepreneurship updates' },
  { name: 'Gadgets', description: 'Latest gadgets, devices, and consumer tech' },
  { name: 'Development', description: 'Software development, frameworks, and tools' },
  { name: 'Cybersecurity', description: 'Security updates, threats, and best practices' }
];

export default function CategoriesPage() {
  const [articles, setArticles] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const resultsRef = useRef(null);

  useEffect(() => {
    loadArticles();
  }, []);

  const loadArticles = async () => {
    try {
      setLoading(true);
      const data = await getAllArticles();
      setArticles(data);
    } catch (error) {
      console.error('Error loading articles:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredArticles = selectedCategory
    ? articles.filter(a => a.category === selectedCategory)
    : articles;

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      requestAnimationFrame(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-8 sm:py-12 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
            Browse Categories
          </h1>
          <p className="text-muted-foreground text-lg">
            Explore tech articles by topic
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
            <button
              onClick={() => handleCategorySelect(null)}
              className={`p-6 rounded-lg border-2 transition-all text-center ${
                selectedCategory === null
                  ? 'border-primary bg-primary/10'
                  : 'border-border hover:border-primary'
              }`}
            >
              <p className="font-semibold text-foreground mb-2">All</p>
              <p className="text-sm text-muted-foreground">
                {articles.length} articles
              </p>
            </button>

            {CATEGORIES.map(category => {
              const count = articles.filter(a => a.category === category.name).length;
              return (
                <button
                  key={category.name}
                  onClick={() => handleCategorySelect(category.name)}
                  className={`p-6 rounded-lg border-2 transition-all text-left ${
                    selectedCategory === category.name
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:border-primary'
                  }`}
                >
                  <p className="font-semibold text-foreground mb-1">{category.name}</p>
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {category.description}
                  </p>
                  <p className="text-sm text-primary font-medium mt-2">{count} articles</p>
                </button>
              );
            })}
          </div>

          {/* Articles */}
          <div ref={resultsRef}>
            <h2 className="text-2xl font-bold text-foreground mb-8">
              {selectedCategory ? `${selectedCategory} Articles` : 'All Articles'}
            </h2>

            {loading ? (
              <div className="grid grid-cols-1 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-secondary rounded-lg p-4 animate-pulse h-24" />
                ))}
              </div>
            ) : filteredArticles.length === 0 ? (
              <div className="text-center py-12 bg-secondary rounded-lg">
                <p className="text-muted-foreground text-lg">
                  No articles in this category yet
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredArticles.map((article) => (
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
