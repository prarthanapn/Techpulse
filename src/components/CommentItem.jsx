'use client';

import { useState, useEffect } from 'react';
import { deleteComment } from '@/lib/firebase/commentService';
import { getCurrentUser, isAdmin } from '@/lib/firebase/authService';
import ConfirmDialog from '@/components/ConfirmDialog';

const DeleteIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

export default function CommentItem({ comment, onCommentDeleted }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [userIsAdmin, setUserIsAdmin] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const loadUser = async () => {
      const user = await getCurrentUser();
      setCurrentUser(user);
      if (user) {
        const admin = await isAdmin(user.uid);
        setUserIsAdmin(admin);
      }
    };
    loadUser();
  }, []);

  const handleDelete = async () => {
    setErrorMessage('');
    setIsDeleting(true);
    try {
      await deleteComment(comment.id, comment.articleId);
      setShowDeleteConfirm(false);
      onCommentDeleted?.();
    } catch (error) {
      console.error('Error deleting comment:', error);
      setErrorMessage('Failed to delete comment. Please try again.');
    } finally {
      setIsDeleting(false);
    }
  };

  const canDelete = currentUser && (
    currentUser.uid === comment.userId || userIsAdmin
  );

  const formattedDate = new Date(comment.createdAt?.toDate?.() || comment.createdAt).toLocaleDateString(
    'en-US',
    { year: 'numeric', month: 'short', day: 'numeric' }
  );

  return (
    <div className="p-4 rounded-lg bg-secondary border border-border">
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-muted overflow-hidden flex items-center justify-center text-xs font-semibold text-foreground">
            {comment.userAvatar ? (
              <img
                src={comment.userAvatar}
                alt={`${comment.userName} avatar`}
                className="w-full h-full object-cover"
              />
            ) : (
              <span>{comment.userName?.charAt(0)?.toUpperCase() || 'A'}</span>
            )}
          </div>
          <div>
            <p className="font-semibold text-foreground text-sm">{comment.userName}</p>
            <p className="text-xs text-muted-foreground">{formattedDate}</p>
          </div>
        </div>
        {canDelete && (
          <button
            onClick={() => setShowDeleteConfirm(true)}
            disabled={isDeleting}
            className="p-1.5 hover:bg-muted rounded transition-colors disabled:opacity-50"
            title="Delete comment"
          >
            <DeleteIcon />
          </button>
        )}
      </div>
      <p className="text-sm text-foreground leading-relaxed">{comment.text}</p>
      {errorMessage && (
        <p className="mt-2 text-xs text-destructive">{errorMessage}</p>
      )}

      <ConfirmDialog
        open={showDeleteConfirm}
        title="Delete comment?"
        description="This action cannot be undone."
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteConfirm(false)}
        loading={isDeleting}
      />
    </div>
  );
}
