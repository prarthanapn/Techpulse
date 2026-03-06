'use client';

import { useEffect, useState, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getArticleBySlug, incrementView } from '@/lib/firebase/articleService';
import { getCurrentUser } from '@/lib/firebase/authService';
import LikeButton from '@/components/LikeButton';
import ShareButtons from '@/components/ShareButtons';
import CommentForm from '@/components/CommentForm';
import CommentList from '@/components/CommentList';
import CategoryBadge from '@/components/CategoryBadge';

const ChevronLeftIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
);

export default function ArticlePage({ params }) {
  const resolvedParams = use(params);
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [user, setUser] = useState(null);
  const [commentRefresh, setCommentRefresh] = useState(0);

  useEffect(() => {
    loadArticle();
    getCurrentUser().then(setUser);
  }, [resolvedParams.slug]);

  const loadArticle = async () => {
    try {
      setLoading(true);
      const data = await getArticleBySlug(resolvedParams.slug);

      if (!data) {
        setError('Article not found');
        return;
      }

      setArticle(data);

      // Increment view count
      const currentUser = await getCurrentUser();
      if (currentUser) {
        await incrementView(data.id, currentUser.uid);
        // Update local article views
        setArticle(prev => ({
          ...prev,
          views: (prev.views || 0) + 1
        }));
      }
    } catch (err) {
      console.error('Error loading article:', err);
      setError('Failed to load article. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-6">
          <div className="bg-secondary rounded-lg p-8 animate-pulse h-96" />
          <div className="space-y-3">
            <div className="h-6 bg-secondary rounded w-3/4 animate-pulse" />
            <div className="h-4 bg-secondary rounded w-full animate-pulse" />
            <div className="h-4 bg-secondary rounded w-full animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-8 text-center">
          <p className="text-destructive mb-4">{error || 'Article not found'}</p>
          <Link href="/" className="text-primary hover:underline font-medium">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const formattedDate = new Date(article.createdAt?.toDate?.() || article.createdAt).toLocaleDateString(
    'en-US',
    { year: 'numeric', month: 'long', day: 'numeric' }
  );

  const articleUrl = typeof window !== 'undefined' ? window.location.href : '';

  return (
    <article className="min-h-screen">
      {/* Article Header */}
      <div className="bg-gradient-to-b from-primary/5 to-background py-8 sm:py-12 border-b border-border/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="mb-6 text-sm text-muted-foreground space-x-2">
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link
              href={`/category/${article.category.toLowerCase()}`}
              className="hover:text-primary transition-colors"
            >
              {article.category}
            </Link>
          </nav>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground mb-4 text-balance leading-tight">
            {article.title}
          </h1>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
            <CategoryBadge category={article.category} />
            <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
              <span>{article.author}</span>
              <span>•</span>
              <span>{formattedDate}</span>
              <span>•</span>
              <span>{article.views || 0} views</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 pt-2">
            <LikeButton articleId={article.id} initialLikes={article.likes || 0} />
            <div className="h-6 w-0.5 bg-border hidden sm:block"></div>
            <ShareButtons
              title={article.title}
              url={articleUrl}
              excerpt={article.excerpt}
            />
          </div>
        </div>
      </div>

      {/* Article Cover Image */}
      {article.coverImage && (
        <div className="relative w-full max-w-5xl mx-auto aspect-video overflow-hidden bg-gradient-to-br from-muted to-muted/50 border-y border-border/20 my-8 rounded-lg shadow-lg">
          <Image
            src={article.coverImage || "/placeholder.svg"}
            alt={article.title}
            fill
            priority
            className="object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}

      {/* Article Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Navigation Buttons */}
        <div className="flex justify-between items-center mb-8">
          <Link
            href="/"
            className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-secondary/50 transition-colors text-primary hover:text-primary/80 group"
          >
            <ChevronLeftIcon />
            <span className="text-sm font-medium">Back</span>
          </Link>
          <Link
            href="/trending"
            className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-secondary/50 transition-colors text-primary hover:text-primary/80 group"
          >
            <span className="text-sm font-medium">More Articles</span>
            <ChevronRightIcon />
          </Link>
        </div>

        <div className="prose prose-invert max-w-none mb-12">
          <div className="text-lg leading-8 text-foreground whitespace-pre-wrap break-words font-sans space-y-4 [&_img]:w-full [&_img]:h-auto [&_img]:my-6 [&_img]:rounded-lg [&_img]:border [&_img]:border-border/40 [&_table]:w-full [&_table]:border-collapse [&_table]:my-6 [&_table]:text-base [&_th]:border [&_th]:border-border/50 [&_th]:px-4 [&_th]:py-2 [&_th]:bg-secondary/70 [&_th]:font-semibold [&_td]:border [&_td]:border-border/40 [&_td]:px-4 [&_td]:py-2">
            <div dangerouslySetInnerHTML={{ __html: article.content }} />
          </div>
        </div>

        {/* About Author */}
        <div className="bg-secondary border border-border rounded-lg p-6 mb-12">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg flex-shrink-0">
              {article.author?.charAt(0) || 'A'}
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-1">{article.author}</h3>
              <p className="text-sm text-muted-foreground">
                Tech writer and journalist covering latest trends in technology, innovation, and digital transformation.
              </p>
            </div>
          </div>
        </div>

        {/* Comments Section */}
        <div className="border-t border-border pt-12">
          <h2 className="text-2xl font-bold text-foreground mb-8">
            Comments ({article.comments || 0})
          </h2>

          <div className="space-y-8">
            <CommentForm
              articleId={article.id}
              onCommentAdded={() => setCommentRefresh(prev => prev + 1)}
            />

            <CommentList
              articleId={article.id}
              refreshTrigger={commentRefresh}
            />
          </div>
        </div>
      </div>

      {/* Related Articles Section */}
      <section className="bg-secondary border-t border-border py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-foreground mb-8">
            More in {article.category}
          </h2>
          <p className="text-muted-foreground">
            More articles in this category coming soon...
          </p>
        </div>
      </section>
    </article>
  );
}
