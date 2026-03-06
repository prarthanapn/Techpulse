import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  increment,
  Timestamp
} from 'firebase/firestore';

import { auth } from './config';
import { db } from './config';

// Helper function to update article comment count
const updateArticleCommentCount = async (articleId) => {
  try {
    // Get all comments for this article
    const q = query(
      collection(db, 'comments'),
      where('articleId', '==', articleId)
    );
    const snapshot = await getDocs(q);
    const commentCount = snapshot.size;

    // Update the article's comment count
    const articleRef = doc(db, 'articles', articleId);
    await updateDoc(articleRef, {
      comments: commentCount
    });
  } catch (error) {
    console.error('Error updating comment count:', error);
    throw error;
  }
};

// GET COMMENTS
export const getComments = async (articleId) => {
  const q = query(
    collection(db, 'comments'),
    where('articleId', '==', articleId),
    orderBy('createdAt', 'desc')
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map(d => ({
    id: d.id,
    ...d.data()
  }));
};


// ADD COMMENT
export const addComment = async (comment) => {

  const user = auth.currentUser;
  if (!user) throw new Error("User not logged in");

  // Get user profile data
  const userDoc = await getDoc(doc(db, 'users', user.uid));
  const userData = userDoc.exists() ? userDoc.data() : {};

  const docRef = await addDoc(collection(db, 'comments'), {
    ...comment,
    userId: user.uid,
    userName: user.displayName || userData.displayName || userData.name || 'Anonymous',
    userAvatar: userData.avatar || user.photoURL || null,
    createdAt: Timestamp.now()
  });

  // Update article comment count (optional - don't fail if this fails)
  try {
    await updateArticleCommentCount(comment.articleId);
  } catch (incrementError) {
    console.warn('Failed to update comment count:', incrementError);
    // Don't throw - comment was added successfully
  }

  return {
    id: docRef.id,
    ...comment,
    userId: user.uid,
    userName: user.displayName || userData.displayName || userData.name || 'Anonymous',
    userAvatar: userData.avatar || user.photoURL || null,
    createdAt: Timestamp.now()
  };
};


// UPDATE COMMENT
export const updateComment = async (commentId, text) => {

  const user = auth.currentUser;
  if (!user) throw new Error("User not logged in");

  await updateDoc(doc(db, 'comments', commentId), {
    text,
    updatedAt: Timestamp.now()
  });
};


// DELETE COMMENT
export const deleteComment = async (commentId, articleId) => {

  const user = auth.currentUser;
  if (!user) throw new Error("User not logged in");

  // Get the comment to check ownership
  const commentDoc = await getDoc(doc(db, 'comments', commentId));
  if (!commentDoc.exists()) {
    // Comment already deleted or doesn't exist - consider it successful
    return;
  }

  const commentData = commentDoc.data();

  // Check if user is the comment author or an admin
  const userDoc = await getDoc(doc(db, 'users', user.uid));
  const isAdmin = userDoc.exists() && userDoc.data().role === 'admin';
  const isAuthor = commentData.userId === user.uid;

  if (!isAuthor && !isAdmin) {
    throw new Error("You can only delete your own comments");
  }

  await deleteDoc(doc(db, 'comments', commentId));

  // Update article comment count (optional - don't fail if this fails)
  try {
    await updateArticleCommentCount(articleId);
  } catch (decrementError) {
    console.warn('Failed to update comment count:', decrementError);
    // Don't throw - comment was deleted successfully
  }
};
