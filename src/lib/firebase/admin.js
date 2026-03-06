import admin from 'firebase-admin';

if (!admin.apps.length) {
  const normalizePrivateKey = (value) => {
    if (!value) return '';
    let key = value.trim();
    if (key.startsWith('"') && key.endsWith('"')) {
      key = key.slice(1, -1);
    }
    key = key.replace(/\\n/g, '\n');
    return key;
  };

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const storageBucket =
    process.env.FIREBASE_STORAGE_BUCKET ||
    (projectId ? `${projectId}.appspot.com` : process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET);
  const privateKey = normalizePrivateKey(process.env.FIREBASE_PRIVATE_KEY);
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const clientId = process.env.FIREBASE_CLIENT_ID;

  if (!projectId || !privateKey || !clientEmail) {
    throw new Error(
      'Firebase Admin env is incomplete. Required: FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY'
    );
  }

  admin.initializeApp({
    credential: admin.credential.cert({
      type: "service_account",
      project_id: projectId,
      ...(process.env.FIREBASE_PRIVATE_KEY_ID ? { private_key_id: process.env.FIREBASE_PRIVATE_KEY_ID } : {}),
      private_key: privateKey,
      client_email: clientEmail,
      ...(clientId ? { client_id: clientId } : {}),
      auth_uri: "https://accounts.google.com/o/oauth2/auth",
      token_uri: "https://oauth2.googleapis.com/token",
      auth_provider_x509_cert_url: "https://www.googleapis.com/oauth2/v1/certs",
      client_x509_cert_url: process.env.FIREBASE_CLIENT_X509_CERT_URL
    }),
    databaseURL: `https://${projectId}.firebaseio.com`,
    storageBucket
  });
}

const db = admin.firestore();

export { db };
