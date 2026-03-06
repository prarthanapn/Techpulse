'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSearchParams } from 'next/navigation';
import ArticleCard from '@/components/ArticleCard';
import { searchArticles } from '@/lib/firebase/articleService';

export default function SearchPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const [searchTerm, setSearchTerm] = useState(query);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    performSearch();
  }, [query]);

  useEffect(() => {
    setSearchTerm(query);
  }, [query]);

  const performSearch = async () => {
    if (!query.trim()) {
      setResults([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const data = await searchArticles(query);
      setResults(data);
      setError('');
    } catch (err) {
      console.error('Search error:', err);
      setError('Failed to search articles');
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const next = searchTerm.trim();
    router.push(next ? `/search?q=${encodeURIComponent(next)}` : '/search');
  };

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-b from-primary/5 to-background py-8 sm:py-12 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
            Search Results
          </h1>
          <form onSubmit={handleSearchSubmit} className="mt-5 max-w-2xl">
            <div className="flex gap-2">
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search headlines..."
                className="input-glow rounded-xl px-4 py-2.5 w-full text-sm"
              />
              <button
                type="submit"
                className="neon-button px-4 py-2.5 text-sm font-semibold whitespace-nowrap"
              >
                Search
              </button>
            </div>
          </form>
          <p className="text-muted-foreground text-lg">
            {query && `Results for "${query}"`}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {error ? (
            <div className="p-6 rounded-lg bg-destructive/10 text-destructive border border-destructive/20">
              {error}
            </div>
          ) : loading ? (
            <div className="grid grid-cols-1 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-secondary rounded-lg p-4 animate-pulse h-24" />
              ))}
            </div>
          ) : results.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg mb-4">
                {query ? 'No articles found matching your search.' : 'Enter a search term to find articles'}
              </p>
              {query && (
                <p className="text-sm text-muted-foreground">
                  Try different keywords or browse our categories
                </p>
              )}
            </div>
          ) : (
            <>
              <p className="text-muted-foreground mb-8">
                Found {results.length} article{results.length !== 1 ? 's' : ''}
              </p>

              {/* Featured Result */}
              {results[0] && (
                <div className="mb-8">
                  <ArticleCard article={results[0]} featured />
                </div>
              )}

              {/* Grid of remaining results */}
              {results.length > 1 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  {results.slice(1, 7).map((article) => (
                    <ArticleCard key={article.id} article={article} featured />
                  ))}
                </div>
              )}

              {/* List view of older results */}
              {results.length > 7 && (
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-foreground mb-4">More Results</h3>
                  {results.slice(7).map((article) => (
                    <ArticleCard key={article.id} article={article} featured={false} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
