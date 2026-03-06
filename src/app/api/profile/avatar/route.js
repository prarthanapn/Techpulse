import admin from 'firebase-admin';
import { db } from '@/lib/firebase/admin';
import { createHash } from 'crypto';

export const runtime = 'nodejs';

const MAX_AVATAR_SIZE_BYTES = 5 * 1024 * 1024;

const createCloudinarySignature = (params, apiSecret) => {
  const serializedParams = Object.entries(params)
    .filter(([, value]) => value !== undefined && value !== null && value !== '')
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${key}=${value}`)
    .join('&');

  return createHash('sha1')
    .update(`${serializedParams}${apiSecret}`)
    .digest('hex');
};

export async function POST(request) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const idToken = authHeader.split('Bearer ')[1];
    const decoded = await admin.auth().verifyIdToken(idToken);
    const uid = decoded.uid;

    const formData = await request.formData();
    const file = formData.get('file');

    if (!file || typeof file.arrayBuffer !== 'function') {
      return Response.json({ error: 'Image file is required' }, { status: 400 });
    }

    if (!file.type?.startsWith('image/')) {
      return Response.json({ error: 'Only image uploads are allowed' }, { status: 400 });
    }

    if (file.size > MAX_AVATAR_SIZE_BYTES) {
      return Response.json({ error: 'Image size must be 5MB or less' }, { status: 400 });
    }

    const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
    const apiKey = process.env.CLOUDINARY_API_KEY;
    const apiSecret = process.env.CLOUDINARY_API_SECRET;
    const avatarFolder = process.env.CLOUDINARY_AVATAR_FOLDER || 'techpulse/avatars';

    if (!cloudName || !apiKey || !apiSecret) {
      return Response.json(
        {
          error:
            'Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.'
        },
        { status: 500 }
      );
    }

    const timestamp = Math.floor(Date.now() / 1000);
    const signaturePayload = {
      folder: avatarFolder,
      public_id: uid,
      overwrite: 'true',
      invalidate: 'true',
      timestamp
    };
    const signature = createCloudinarySignature(signaturePayload, apiSecret);

    const cloudinaryForm = new FormData();
    cloudinaryForm.append('file', file);
    cloudinaryForm.append('api_key', apiKey);
    cloudinaryForm.append('timestamp', String(timestamp));
    cloudinaryForm.append('signature', signature);
    cloudinaryForm.append('folder', avatarFolder);
    cloudinaryForm.append('public_id', uid);
    cloudinaryForm.append('overwrite', 'true');
    cloudinaryForm.append('invalidate', 'true');

    const cloudinaryResponse = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      {
        method: 'POST',
        body: cloudinaryForm
      }
    );

    const cloudinaryData = await cloudinaryResponse.json();
    if (!cloudinaryResponse.ok || !cloudinaryData.secure_url) {
      throw new Error(cloudinaryData?.error?.message || 'Cloudinary upload failed');
    }

    const avatarUrl = cloudinaryData.secure_url;

    await db.collection('users').doc(uid).set(
      {
        avatar: avatarUrl
      },
      { merge: true }
    );

    return Response.json({ avatarUrl });
  } catch (error) {
    console.error('Avatar upload API error:', error);
    const message = error?.message || 'Failed to upload avatar';
    return Response.json(
      {
        error: 'Failed to upload avatar',
        details: process.env.NODE_ENV === 'development' ? message : undefined
      },
      { status: 500 }
    );
  }
}
