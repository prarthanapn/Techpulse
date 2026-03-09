'use client';

import { useState, useEffect } from 'react';
import { addComment } from '@/lib/firebase/commentService';
import { getCurrentUser } from '@/lib/firebase/authService';

export default function CommentForm({ articleId, onCommentAdded }) {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    getCurrentUser().then(setUser);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!user) {
      setErrorMessage('Please sign in to comment.');
      return;
    }
    if (!text.trim()) return;

    setLoading(true);
    try {
      await addComment({
        articleId,
        text: text.trim()
      });
      setText('');
      onCommentAdded?.();
    } catch (error) {
      console.error('Error adding comment:', error);
      setErrorMessage('Failed to add comment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!loading && text.trim()) {
        handleSubmit(e);
      }
    }
  };

  if (!user) {
    return (
      <div className="p-4 rounded-lg bg-secondary border border-border text-center text-sm text-muted-foreground">
        Sign in to leave a comment
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Share your thoughts..."
        className="w-full px-4 py-3 rounded-lg border border-border bg-secondary focus:outline-none focus:ring-2 focus:ring-primary resize-none"
        rows={4}
      />
      <div className="flex items-center justify-end gap-3">
        <button
          type="submit"
          disabled={loading || !text.trim()}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 disabled:opacity-50 transition-opacity"
        >
          {loading ? 'Posting...' : 'Post Comment'}
        </button>
      </div>
      {errorMessage && (
        <p className="text-sm text-destructive">{errorMessage}</p>
      )}
    </form>
  );
}
