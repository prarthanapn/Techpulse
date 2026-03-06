'use client';

import Link from 'next/link';
import Image from 'next/image';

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

function formatMeta(dateInput) {
  const date = getDateValue(dateInput);
  if (!date || Number.isNaN(date.getTime())) return 'Recently';
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

const EyeIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
);

const HeartIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const CommentIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v12a2 2 0 01-2 2z" />
  </svg>
);

export default function ArticleCard({ article, featured = false }) {
  const dateText = formatMeta(article.createdAt);

  if (featured) {
    return (
      <Link href={`/article/${article.slug}`} className="group block">
        <article className="surface-card card-glow hover-lift overflow-hidden">
          <div className="relative aspect-[16/9]">
            <Image
              src={isValidUrl(article.coverImage) ? article.coverImage : '/placeholder.svg'}
              alt={article.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          </div>
          <div className="p-5">
            <div className="flex items-center gap-2 mb-2">
              <span className="tag-glow px-2.5 py-1 text-xs font-semibold">{article.category || 'General'}</span>
              <span className="text-xs text-muted-foreground">{dateText}</span>
            </div>
            <h3 className="text-xl font-bold text-foreground line-clamp-2 mb-2 group-hover:text-accent transition-colors">
              {article.title}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
              {article.excerpt}
            </p>
            <div className="flex items-center gap-4 text-xs text-muted-foreground border-t border-border pt-3">
              <span className="inline-flex items-center gap-1.5"><EyeIcon />{article.views || 0}</span>
              <span className="inline-flex items-center gap-1.5"><HeartIcon />{article.likes || 0}</span>
              <span className="inline-flex items-center gap-1.5"><CommentIcon />{article.comments || 0}</span>
            </div>
          </div>
        </article>
      </Link>
    );
  }

  return (
    <Link href={`/article/${article.slug}`} className="group block">
      <article className="surface-card hover-lift p-3 sm:p-4">
        <div className="flex gap-3">
          <div className="relative w-24 h-24 sm:w-28 sm:h-24 rounded-xl overflow-hidden flex-shrink-0">
            <Image
              src={isValidUrl(article.coverImage) ? article.coverImage : '/placeholder.svg'}
              alt={article.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="tag-glow px-2 py-1 text-[11px] font-semibold">{article.category || 'General'}</span>
              <span className="text-xs text-muted-foreground">{dateText}</span>
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-foreground line-clamp-2 mb-1 group-hover:text-accent transition-colors">
              {article.title}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {article.excerpt}
            </p>
          </div>
        </div>
      </article>
    </Link>
  );
}
