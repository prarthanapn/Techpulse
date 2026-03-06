import { db } from '@/lib/firebase/admin';
import admin from 'firebase-admin';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
  try {
    const { articleId } = await request.json();

    if (!articleId) {
      return Response.json({ error: 'Article ID is required' }, { status: 400 });
    }

    // Verify admin user
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const idToken = authHeader.split('Bearer ')[1];
    const decodedToken = await admin.auth().verifyIdToken(idToken);
    const userEmail = decodedToken.email;

    const allowedEmails = ['techpulse528@gmail.com', 'prarthana.p.n1234@gmail.com'];
    if (!allowedEmails.includes(userEmail)) {
      return Response.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    // Fetch article
    const articleRef = db.collection('articles').doc(articleId);
    const articleSnap = await articleRef.get();

    if (!articleSnap.exists) {
      return Response.json({ error: 'Article not found' }, { status: 404 });
    }

    const article = articleSnap.data();

    // Check if approved and not already sent
    if (!article.approved) {
      return Response.json({ error: 'Article is not approved' }, { status: 400 });
    }

    if (article.sent) {
      return Response.json({ error: 'Article has already been sent' }, { status: 400 });
    }

    // Fetch subscribers
    const subscribersSnap = await db.collection('subscribers').where('isActive', '==', true).get();
    const emails = subscribersSnap.docs.map(doc => doc.data().email);

    if (emails.length === 0) {
      return Response.json({ error: 'No active subscribers' }, { status: 400 });
    }

    // Build absolute article URL for emails; prefer configured URL and fallback to request origin.
    const originFromHeaders =
      request.headers.get('origin') ||
      `${request.headers.get('x-forwarded-proto') || 'https'}://${request.headers.get('host') || ''}`;
    const appBaseUrl =
      process.env.NEXT_PUBLIC_BASE_URL ||
      process.env.BASE_URL ||
      originFromHeaders ||
      'https://your-domain.com';
    const articleUrl = `${appBaseUrl.replace(/\/$/, '')}/article/${article.slug}`;
    const htmlTemplate = `
      <!DOCTYPE html>
      <html lang="en" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>${article.title}</title>
          <!--[if mso]>
          <xml>
            <o:OfficeDocumentSettings>
              <o:PixelsPerInch>96</o:PixelsPerInch>
            </o:OfficeDocumentSettings>
          </xml>
          <![endif]-->
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');
            body { margin: 0; padding: 0; width: 100%; word-break: break-word; -webkit-font-smoothing: antialiased; }
            a:hover { opacity: 0.9; }
          </style>
        </head>
        <body style="font-family: 'Inter', Helvetica, Arial, sans-serif; background-color: #0B1220; color: #E5E7EB; margin: 0; padding: 0;">
          <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
            
            <!-- Logo Header -->
            <div style="text-align: center; margin-bottom: 32px;">
              <h2 style="margin: 0; font-size: 24px; font-weight: 800; letter-spacing: -0.5px; color: #3B82F6;">
                Tech<span style="color: #E5E7EB;">Pulse</span><span style="color: #06B6D4;">.</span>
              </h2>
            </div>

            <!-- Main Card -->
            <div style="background-color: #111827; padding: 40px 32px; border-radius: 16px; border: 1px solid #1F2937; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.3);">
              
              <!-- Badge -->
              <div style="display: inline-block; background-color: rgba(59, 130, 246, 0.1); border: 1px solid rgba(59, 130, 246, 0.2); border-radius: 20px; padding: 4px 12px; margin-bottom: 20px;">
                <span style="color: #3B82F6; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">New Article</span>
              </div>

              <h1 style="color: #F3F4F6; font-size: 28px; font-weight: 700; line-height: 1.3; margin-top: 0; margin-bottom: 20px;">${article.title}</h1>
              
              <div style="color: #9CA3AF; font-size: 16px; line-height: 1.7; margin-bottom: 32px;">
                ${article.content}
              </div>
              
              <div style="text-align: left;">
                <a href="${articleUrl}" style="background-color: #3B82F6; color: #FFFFFF; padding: 14px 32px; text-decoration: none; border-radius: 8px; display: inline-block; font-weight: 600; font-size: 16px; transition: all 0.2s;">Read Full Article &rarr;</a>
              </div>
            </div>

            <!-- Footer -->
            <div style="text-align: center; margin-top: 32px;">
              <p style="font-size: 13px; color: #6B7280; line-height: 1.5;">
                You received this email because you are subscribed to TechPulse updates.<br>
                &copy; ${new Date().getFullYear()} TechPulse. All rights reserved.
              </p>
            </div>
            
          </div>
        </body>
      </html>
    `;

    // Send emails
    const sendPromises = emails.map(email =>
      resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev',
        to: email,
        subject: `TechPulse: ${article.title}`,
        html: htmlTemplate,
      })
    );

    await Promise.all(sendPromises);

    // Update article as sent
    await articleRef.update({ sent: true });

    return Response.json({
      success: true,
      sentTo: emails.length,
      message: `Article sent to ${emails.length} subscribers`
    });

  } catch (error) {
    console.error('Send article error:', error);
    console.error('Error stack:', error.stack);
    console.error('Error message:', error.message);
    return Response.json({
      error: 'Internal server error',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    }, { status: 500 });
  }
}
