import { auth } from './config';

const DEFAULT_TIMEOUT_MS = 30000;

export const uploadArticleImage = async (file, purpose = 'cover') => {
  try {
    const user = auth?.currentUser;
    if (!user) {
      throw new Error('You must be logged in to upload images');
    }

    const idToken = await user.getIdToken();
    const formData = new FormData();
    formData.append('file', file);
    formData.append('purpose', purpose);

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT_MS);

    let response;
    try {
      response = await fetch('/api/uploads/article-image', {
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
      throw new Error(data.details || data.error || 'Image upload failed');
    }

    return data.imageUrl;
  } catch (error) {
    console.error('Article image upload error:', error);
    throw error;
  }
};

