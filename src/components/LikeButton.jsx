'use client';

import { useState, useEffect } from 'react';
import { toggleLike, isArticleLikedByUser } from '@/lib/firebase/articleService';
import { getCurrentUser } from '@/lib/firebase/authService';

const HeartIcon = ({ filled = false }) => (
  <svg className={`w-5 h-5 transition-all ${filled ? 'fill-current' : ''}`} fill={filled ? 'currentColor' : 'none'} stroke={filled ? 'none' : 'currentColor'} viewBox="0 0 24 24" strokeWidth={filled ? 0 : 2}>
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

export default function LikeButton({ articleId, initialLikes = 0, onLikeChange }) {
  const [likes, setLikes] = useState(initialLikes);
  const [isLiked, setIsLiked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    getCurrentUser().then(async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        const liked = await isArticleLikedByUser(articleId, currentUser.uid);
        setIsLiked(liked);
      }
    });
  }, [articleId]);

  const handleLike = async () => {
    setErrorMessage('');

    if (!user) {
      setErrorMessage('Please sign in to like articles.');
      return;
    }

    setLoading(true);
    try {
      const newLikedState = await toggleLike(articleId, user.uid);
      setIsLiked(newLikedState);
      setLikes(prev => newLikedState ? prev + 1 : prev - 1);
      onLikeChange?.(newLikedState ? likes + 1 : likes - 1);
    } catch (error) {
      console.error('Error liking article:', error);
      setErrorMessage('Failed to update like. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-2">
      <button
        onClick={handleLike}
        disabled={loading}
        className={`inline-flex h-11 items-center gap-2.5 px-4 rounded-lg font-semibold transition-all duration-200 border ${
          isLiked
            ? 'bg-primary/15 text-primary border-primary/40 hover:bg-primary/25 hover:border-primary/50'
            : 'border-border/50 text-muted-foreground hover:text-foreground hover:bg-secondary/50 hover:border-border'
        } disabled:opacity-50 disabled:cursor-not-allowed`}
      >
        <HeartIcon filled={isLiked} />
        <span className="text-sm">{likes}</span>
      </button>
      {errorMessage && (
        <p className="text-xs text-destructive">{errorMessage}</p>
      )}
    </div>
  );
}
