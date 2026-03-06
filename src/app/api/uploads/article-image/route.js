import admin from 'firebase-admin';
import { randomUUID, createHash } from 'crypto';
import { db } from '@/lib/firebase/admin';

export const runtime = 'nodejs';

const MAX_IMAGE_SIZE_BYTES = 8 * 1024 * 1024;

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

    const userDoc = await db.collection('users').doc(uid).get();
    if (!userDoc.exists || userDoc.data()?.role !== 'admin') {
      return Response.json({ error: 'Only admins can upload article images' }, { status: 403 });
    }

    const formData = await request.formData();
    const file = formData.get('file');
    const purpose = formData.get('purpose') === 'inline' ? 'inline' : 'cover';

    if (!file || typeof file.arrayBuffer !== 'function') {
      return Response.json({ error: 'Image file is required' }, { status: 400 });
    }

    if (!file.type?.startsWith('image/')) {
      return Response.json({ error: 'Only image uploads are allowed' }, { status: 400 });
    }

    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      return Response.json({ error: 'Image size must be 8MB or less' }, { status: 400 });
    }

    const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
    const apiKey = process.env.CLOUDINARY_API_KEY;
    const apiSecret = process.env.CLOUDINARY_API_SECRET;
    const baseFolder = process.env.CLOUDINARY_ARTICLE_FOLDER || 'techpulse/articles';

    if (!cloudName || !apiKey || !apiSecret) {
      return Response.json(
        {
          error:
            'Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.'
        },
        { status: 500 }
      );
    }

    const folder = `${baseFolder}/${purpose}`;
    const timestamp = Math.floor(Date.now() / 1000);
    const publicId = `${uid}-${randomUUID()}`;
    const signaturePayload = {
      folder,
      public_id: publicId,
      timestamp
    };
    const signature = createCloudinarySignature(signaturePayload, apiSecret);

    const cloudinaryForm = new FormData();
    cloudinaryForm.append('file', file);
    cloudinaryForm.append('api_key', apiKey);
    cloudinaryForm.append('timestamp', String(timestamp));
    cloudinaryForm.append('signature', signature);
    cloudinaryForm.append('folder', folder);
    cloudinaryForm.append('public_id', publicId);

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

    return Response.json({
      imageUrl: cloudinaryData.secure_url,
      publicId: cloudinaryData.public_id
    });
  } catch (error) {
    console.error('Article image upload API error:', error);
    const message = error?.message || 'Failed to upload image';
    return Response.json(
      {
        error: 'Failed to upload image',
        details: process.env.NODE_ENV === 'development' ? message : undefined
      },
      { status: 500 }
    );
  }
}
