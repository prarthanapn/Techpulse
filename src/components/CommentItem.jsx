'use client';

import { useState, useEffect } from 'react';
import { deleteComment, updateComment } from '@/lib/firebase/commentService';
import { getCurrentUser, isAdmin } from '@/lib/firebase/authService';
import ConfirmDialog from '@/components/ConfirmDialog';

const DeleteIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

export default function CommentItem({ comment, onCommentDeleted, onCommentUpdated }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [userIsAdmin, setUserIsAdmin] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(comment.text || '');
  const [isSaving, setIsSaving] = useState(false);
  const [avatarLoadError, setAvatarLoadError] = useState(false);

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

  useEffect(() => {
    setAvatarLoadError(false);
  }, [comment.userAvatar]);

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
  const canEdit = currentUser && currentUser.uid === comment.userId;

  const handleSaveEdit = async () => {
    const nextText = editText.trim();
    if (!nextText) {
      setErrorMessage('Comment cannot be empty.');
      return;
    }
    if (nextText === comment.text) {
      setIsEditing(false);
      return;
    }

    setErrorMessage('');
    setIsSaving(true);
    try {
      await updateComment(comment.id, nextText);
      setIsEditing(false);
      onCommentUpdated?.();
    } catch (error) {
      console.error('Error updating comment:', error);
      setErrorMessage('Failed to update comment. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const formattedDate = new Date(comment.createdAt?.toDate?.() || comment.createdAt).toLocaleDateString(
    'en-US',
    { year: 'numeric', month: 'short', day: 'numeric' }
  );

  const isEdited = !!comment.updatedAt;
  const avatarInitial = comment.userName?.trim()?.charAt(0)?.toUpperCase() || 'A';
  const hasAvatarUrl =
    typeof comment.userAvatar === 'string' &&
    comment.userAvatar.trim().length > 0 &&
    !avatarLoadError;

  return (
    <div className="p-4 rounded-lg bg-secondary border border-border">
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-muted overflow-hidden flex items-center justify-center text-xs font-semibold text-foreground">
            {hasAvatarUrl ? (
              <img
                src={comment.userAvatar}
                alt={`${comment.userName} avatar`}
                className="w-full h-full object-cover"
                onError={() => setAvatarLoadError(true)}
              />
            ) : (
              <span>{avatarInitial}</span>
            )}
          </div>
          <div>
            <p className="font-semibold text-foreground text-sm">{comment.userName}</p>
            <p className="text-xs text-muted-foreground">
              {formattedDate} {isEdited ? '• edited' : ''}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {canEdit && !isEditing && (
            <button
              onClick={() => {
                setEditText(comment.text || '');
                setErrorMessage('');
                setIsEditing(true);
              }}
              className="px-2 py-1 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded transition-colors"
              title="Edit comment"
            >
              Edit
            </button>
          )}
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
      </div>
      {isEditing ? (
        <div className="space-y-2">
          <textarea
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary resize-none text-sm"
            rows={3}
          />
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setIsEditing(false);
                setEditText(comment.text || '');
                setErrorMessage('');
              }}
              className="px-3 py-1.5 rounded-lg border border-border text-sm text-foreground hover:bg-muted transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSaveEdit}
              disabled={isSaving || !editText.trim()}
              className="px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 disabled:opacity-50 transition-opacity"
            >
              {isSaving ? 'Saving...' : 'Save'}
            </button>
          </div>
        </div>
      ) : (
        <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">{comment.text}</p>
      )}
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
