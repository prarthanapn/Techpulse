import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  query,
  where,
  getDoc,
  increment,
  writeBatch,
  orderBy,
  limit,
  Timestamp
} from 'firebase/firestore';
import { db } from './config';

// Get all articles sorted by date
export const getAllArticles = async () => {
  try {
    const articlesCollection = collection(db, 'articles');
    const q = query(articlesCollection, orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error fetching articles:', error);
    return [];
  }
};

// Get trending articles (by views)
export const getTrendingArticles = async (limitCount = 5) => {
  try {
    const articlesCollection = collection(db, 'articles');
    const q = query(
      articlesCollection,
      orderBy('views', 'desc'),
      limit(limitCount)
    );
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error fetching trending articles:', error);
    return [];
  }
};

// Get article by slug
export const getArticleBySlug = async (slug) => {
  try {
    const articlesCollection = collection(db, 'articles');
    const q = query(articlesCollection, where('slug', '==', slug));
    const snapshot = await getDocs(q);
    
    if (snapshot.empty) {
      return null;
    }
    
    return {
      id: snapshot.docs[0].id,
      ...snapshot.docs[0].data()
    };
  } catch (error) {
    console.error('Error fetching article by slug:', error);
    return null;
  }
};

// Get article by ID
export const getArticleById = async (id) => {
  try {
    const docSnap = await getDoc(doc(db, 'articles', id));
    if (docSnap.exists()) {
      return {
        id: docSnap.id,
        ...docSnap.data()
      };
    }
    return null;
  } catch (error) {
    console.error('Error fetching article by ID:', error);
    return null;
  }
};

// Add new article
export const addArticle = async (articleData) => {
  try {
    const slug = articleData.title
      .toLowerCase()
      .replace(/[^\w\s]/g, '')
      .replace(/\s+/g, '-')
      .substring(0, 100);

    const docRef = await addDoc(collection(db, 'articles'), {
      ...articleData,
      slug: slug,
      createdAt: Timestamp.now(),
      views: 0,
      likes: 0,
      likesArray: [],
      comments: 0
    });

    return {
      id: docRef.id,
      ...articleData,
      slug: slug
    };
  } catch (error) {
    console.error('Error adding article:', error);
    throw error;
  }
};

// Update article
export const updateArticle = async (id, updates) => {
  try {
    await updateDoc(doc(db, 'articles', id), updates);
    return await getArticleById(id);
  } catch (error) {
    console.error('Error updating article:', error);
    throw error;
  }
};

// Delete article
export const deleteArticle = async (id) => {
  try {
    // Delete article
    await deleteDoc(doc(db, 'articles', id));

    // Delete all comments for this article
    const commentsCollection = collection(db, 'comments');
    const q = query(commentsCollection, where('articleId', '==', id));
    const snapshot = await getDocs(q);

    const batch = writeBatch(db);
    snapshot.docs.forEach(doc => {
      batch.delete(doc.ref);
    });
    await batch.commit();
  } catch (error) {
    console.error('Error deleting article:', error);
    throw error;
  }
};

// Increment view count (1 per user per day)
export const incrementView = async (articleId, userId) => {
  try {
    const viewDoc = await getDoc(doc(db, 'articles', articleId));
    if (!viewDoc.exists()) return;

    const viewsTracking = viewDoc.data().viewsTracking || {};
    const today = new Date().toISOString().split('T')[0];
    const userKey = `${userId}-${today}`;

    if (!viewsTracking[userKey]) {
      viewsTracking[userKey] = true;
      await updateDoc(doc(db, 'articles', articleId), {
        views: increment(1),
        viewsTracking: viewsTracking
      });
    }
  } catch (error) {
    console.error('Error incrementing view:', error);
  }
};

// Toggle like (add/remove)
export const toggleLike = async (articleId, userId) => {
  try {
    const articleRef = doc(db, 'articles', articleId);
    const articleDoc = await getDoc(articleRef);

    if (!articleDoc.exists()) return false;

    const likesArray = articleDoc.data().likesArray || [];
    const likeIndex = likesArray.indexOf(userId);

    if (likeIndex > -1) {
      // Remove like
      likesArray.splice(likeIndex, 1);
      await updateDoc(articleRef, {
        likesArray: likesArray,
        likes: increment(-1)
      });
      return false; // Now unliked
    } else {
      // Add like
      likesArray.push(userId);
      await updateDoc(articleRef, {
        likesArray: likesArray,
        likes: increment(1)
      });
      return true; // Now liked
    }
  } catch (error) {
    console.error('Error toggling like:', error);
    throw error;
  }
};

// Check if user liked article
export const isArticleLikedByUser = async (articleId, userId) => {
  try {
    if (!userId) return false;
    const articleDoc = await getDoc(doc(db, 'articles', articleId));
    if (!articleDoc.exists()) return false;

    const likesArray = articleDoc.data().likesArray || [];
    return likesArray.includes(userId);
  } catch (error) {
    console.error('Error checking like:', error);
    return false;
  }
};

// Get articles by category
export const getArticlesByCategory = async (category) => {
  try {
    const articlesCollection = collection(db, 'articles');
    // Avoid requiring a composite index (category + createdAt) by sorting client-side.
    const q = query(articlesCollection, where('category', '==', category));
    const snapshot = await getDocs(q);

    return snapshot.docs
      .map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      .sort((a, b) => {
        const aDate = a.createdAt?.toDate?.() || new Date(a.createdAt || 0);
        const bDate = b.createdAt?.toDate?.() || new Date(b.createdAt || 0);
        return bDate - aDate;
      });
  } catch (error) {
    console.error('Error fetching articles by category:', error);
    return [];
  }
};

// Search articles by title/excerpt/content
export const searchArticles = async (searchTerm) => {
  try {
    if (!searchTerm || searchTerm.trim() === '') {
      return await getAllArticles();
    }

    const allArticles = await getAllArticles();
    const term = searchTerm.toLowerCase();

    return allArticles.filter(article =>
      article.title.toLowerCase().includes(term) ||
      article.excerpt.toLowerCase().includes(term) ||
      (article.content && article.content.toLowerCase().includes(term))
    );
  } catch (error) {
    console.error('Error searching articles:', error);
    return [];
  }
};
