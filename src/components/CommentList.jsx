'use client';

import { useState, useEffect } from 'react';
import { getComments } from '@/lib/firebase/commentService';
import CommentItem from './CommentItem';

export default function CommentList({ articleId, refreshTrigger, onCommentDeleted }) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadComments();
  }, [articleId, refreshTrigger]);

  const loadComments = async () => {
    setLoading(true);
    try {
      const data = await getComments(articleId);
      setComments(data);
    } catch (error) {
      console.error('Error loading comments:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="bg-secondary rounded-lg p-4 animate-pulse">
            <div className="h-4 bg-muted rounded w-1/3 mb-2" />
            <div className="h-3 bg-muted rounded w-full" />
          </div>
        ))}
      </div>
    );
  }

  if (comments.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No comments yet. Be the first to share your thoughts!
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {comments.map((comment) => (
        <CommentItem
          key={comment.id}
          comment={comment}
          onCommentDeleted={() => {
            loadComments();
            onCommentDeleted?.();
          }}
          onCommentUpdated={loadComments}
        />
      ))}
    </div>
  );
}
