import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  updateProfile,
  sendPasswordResetEmail
} from 'firebase/auth';
import { doc, setDoc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from './config';

let currentUserCache = null;

const getAdminEmails = () => {
  const raw = process.env.NEXT_PUBLIC_ADMIN_EMAILS || '';
  return raw
    .split(',')
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
};

const isAdminEmail = (email) => {
  if (!email) return false;
  const adminEmails = getAdminEmails();
  return adminEmails.includes(email.toLowerCase());
};

const ensureUserDocument = async (user, displayNameOverride) => {
  if (!user || !db) return;
  const userDocRef = doc(db, 'users', user.uid);
  const userDoc = await getDoc(userDocRef);
  const role = isAdminEmail(user.email) ? 'admin' : 'user';
  const normalizedName = displayNameOverride || user.displayName || '';
  const normalizedAvatar = user.photoURL || '';

  if (!userDoc.exists()) {
    await setDoc(userDocRef, {
      name: normalizedName,
      displayName: normalizedName,
      email: user.email || '',
      avatar: normalizedAvatar,
      role,
      createdAt: serverTimestamp()
    });
    return;
  }

  const data = userDoc.data();
  const updates = {};

  if (role === 'admin' && data.role !== 'admin') {
    updates.role = 'admin';
  }
  if (!data.displayName && normalizedName) {
    updates.displayName = normalizedName;
    updates.name = normalizedName;
  }
  if (!data.avatar && normalizedAvatar) {
    updates.avatar = normalizedAvatar;
  }

  if (Object.keys(updates).length > 0) {
    await updateDoc(userDocRef, updates);
  }
};

export const signup = async (email, password, displayName) => {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    const user = result.user;

    // Update profile
    await updateProfile(user, {
      displayName: displayName
    });

    // Create user document in Firestore
    await setDoc(doc(db, 'users', user.uid), {
      name: displayName,
      displayName,
      email: email,
      role: isAdminEmail(email) ? 'admin' : 'user',
      createdAt: serverTimestamp()
    });

    currentUserCache = user;
    return user;
  } catch (error) {
    console.error('Signup error:', error);
    throw error;
  }
};

export const login = async (email, password) => {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    await ensureUserDocument(result.user);
    currentUserCache = result.user;
    return result.user;
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
};

export const logout = async () => {
  try {
    await signOut(auth);
    currentUserCache = null;
  } catch (error) {
    console.error('Logout error:', error);
    throw error;
  }
};

export const getCurrentUser = () => {
  return new Promise((resolve) => {
    if (auth) {
      const unsubscribe = onAuthStateChanged(auth, (user) => {
        currentUserCache = user;
        resolve(user);
        unsubscribe();
      });
    } else {
      resolve(null);
    }
  });
};

export const isAdmin = async (uid) => {
  if (!uid) return false;
  try {
    const userDoc = await getDoc(doc(db, 'users', uid));
    if (userDoc.exists()) {
      return userDoc.data().role === 'admin';
    }
    return false;
  } catch (error) {
    console.error('isAdmin error:', error);
    return false;
  }
};

export const onAuthChanged = (callback) => {
  if (!auth) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
};

export const updateUserProfile = async (uid, updates) => {
  try {
    const normalizedUpdates = { ...updates };
    const hasAvatarField = Object.prototype.hasOwnProperty.call(normalizedUpdates, 'avatar');
    if (normalizedUpdates.displayName) {
      normalizedUpdates.name = normalizedUpdates.displayName;
    }

    const userDocRef = doc(db, 'users', uid);
    await setDoc(userDocRef, normalizedUpdates, { merge: true });

    const user = auth.currentUser;
    if (user && (normalizedUpdates.displayName || hasAvatarField)) {
      try {
        await updateProfile(user, {
          ...(normalizedUpdates.displayName ? { displayName: normalizedUpdates.displayName } : {}),
          ...(hasAvatarField ? { photoURL: normalizedUpdates.avatar || null } : {})
        });
      } catch (authSyncError) {
        // Firestore profile is already saved; don't fail the entire update on auth sync issues.
        console.warn('Auth profile sync warning:', authSyncError);
      }
    }

    return true;
  } catch (error) {
    console.error('Update profile error:', error);
    throw error;
  }
};

export const resetPassword = async (email) => {
  try {
    await sendPasswordResetEmail(auth, email);
  } catch (error) {
    console.error('Reset password error:', error);
    throw error;
  }
};

export const uploadAvatar = async (uid, file) => {
  try {
    const user = auth.currentUser;
    if (!user || user.uid !== uid) {
      throw new Error('Unauthorized avatar upload');
    }

    const idToken = await user.getIdToken();
    const formData = new FormData();
    formData.append('file', file);

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);
    let response;
    try {
      response = await fetch('/api/profile/avatar', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${idToken}`
        },
        body: formData,
        signal: controller.signal
      });
    } finally {
      clearTimeout(timeout);
    }

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.details || data.error || 'Avatar upload failed');
    }

    return data.avatarUrl;
  } catch (error) {
    console.error('Avatar upload error:', error);
    throw error;
  }
};

export const loginWithGoogle = async () => {
  try {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    const result = await signInWithPopup(auth, provider);
    await ensureUserDocument(result.user);
    currentUserCache = result.user;
    return result.user;
  } catch (error) {
    console.error('Google login error:', error);
    throw error;
  }
};
