import { initializeApp } from 'firebase/app';
import { getAuth, signInWithPopup, GoogleAuthProvider, onAuthStateChanged, User } from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

// Initialize Firebase App if not already done
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const provider = new GoogleAuthProvider();

// Scopes requested for the Gmail API
provider.addScope('https://mail.google.com/');
provider.addScope('https://www.googleapis.com/auth/gmail.modify');
provider.addScope('https://www.googleapis.com/auth/gmail.send');
provider.addScope('https://www.googleapis.com/auth/gmail.readonly');

let isSigningIn = false;
let cachedAccessToken: string | null = null;

// Initialize auth state listener
export const initAuth = (
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: () => void
) => {
  return onAuthStateChanged(auth, async (user: User | null) => {
    if (user) {
      if (cachedAccessToken) {
        if (onAuthSuccess) onAuthSuccess(user, cachedAccessToken);
      } else if (!isSigningIn) {
        // If there's a user but no cached token, they might have refreshed the page.
        // In popups, the token isn't automatically persisted in firebase state without sign-in popup.
        // We'll set cachedAccessToken to null and require user interaction or restore if possible.
        cachedAccessToken = null;
        if (onAuthFailure) onAuthFailure();
      }
    } else {
      cachedAccessToken = null;
      if (onAuthFailure) onAuthFailure();
    }
  });
};

// Start Google sign-in flow
export const googleSignIn = async (): Promise<{ user: User; accessToken: string } | null> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Failed to get access token from Google Auth');
    }

    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } catch (error: any) {
    console.error('Sign in error:', error);
    throw error;
  } finally {
    isSigningIn = false;
  }
};

// Retrieve current access token
export const getAccessToken = async (): Promise<string | null> => {
  return cachedAccessToken;
};

// Logout
export const logout = async () => {
  await auth.signOut();
  cachedAccessToken = null;
};

// Interface for fetched emails
export interface GmailMessage {
  id: string;
  threadId: string;
  snippet: string;
  subject: string;
  from: string;
  to: string;
  date: string;
  body: string;
}

// Fetch list of design inquiry messages or recent emails
export const fetchGmailMessages = async (token: string, searchQuery = ''): Promise<GmailMessage[]> => {
  try {
    const q = encodeURIComponent(searchQuery || 'subject:(design OR project OR freelance OR portfolio OR "let\'s talk")');
    const url = `https://gmail.googleapis.com/gmail/v1/users/me/messages?maxResults=8&q=${q}`;
    
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch messages: ${response.statusText}`);
    }

    const data = await response.json();
    if (!data.messages || data.messages.length === 0) {
      return [];
    }

    // Fetch details for each message in parallel
    const detailPromises = data.messages.map(async (msg: { id: string }) => {
      try {
        const detailRes = await fetch(`https://gmail.googleapis.com/gmail/v1/users/me/messages/${msg.id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!detailRes.ok) return null;
        
        const detail = await detailRes.json();
        
        // Extract headers
        const headers = detail.payload.headers || [];
        const subject = headers.find((h: any) => h.name.toLowerCase() === 'subject')?.value || '(No Subject)';
        const from = headers.find((h: any) => h.name.toLowerCase() === 'from')?.value || 'Unknown Sender';
        const to = headers.find((h: any) => h.name.toLowerCase() === 'to')?.value || 'me';
        const dateRaw = headers.find((h: any) => h.name.toLowerCase() === 'date')?.value || '';
        
        // Parse snippet & date
        const date = dateRaw ? new Date(dateRaw).toLocaleDateString(undefined, {
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }) : '';

        // Extract body
        let body = '';
        if (detail.payload.parts) {
          // Look for text/plain part first, otherwise text/html
          const textPart = detail.payload.parts.find((p: any) => p.mimeType === 'text/plain');
          const htmlPart = detail.payload.parts.find((p: any) => p.mimeType === 'text/html');
          const activePart = textPart || htmlPart || detail.payload.parts[0];
          
          if (activePart && activePart.body && activePart.body.data) {
            body = decodeBase64Url(activePart.body.data);
          }
        } else if (detail.payload.body && detail.payload.body.data) {
          body = decodeBase64Url(detail.payload.body.data);
        }

        return {
          id: detail.id,
          threadId: detail.threadId,
          snippet: detail.snippet || '',
          subject,
          from,
          to,
          date,
          body: body || detail.snippet || '',
        };
      } catch (err) {
        console.error(`Error fetching detail for message ${msg.id}:`, err);
        return null;
      }
    });

    const results = await Promise.all(detailPromises);
    return results.filter((r): r is GmailMessage => r !== null);
  } catch (error) {
    console.error('fetchGmailMessages error:', error);
    throw error;
  }
};

// Send an email via Gmail API
export const sendGmailEmail = async (
  token: string,
  to: string,
  subject: string,
  body: string
): Promise<boolean> => {
  try {
    const rawEmail = makeRawEmail(to, subject, body);
    
    const response = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        raw: rawEmail,
      }),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(`Failed to send email: ${response.statusText}. ${JSON.stringify(errData)}`);
    }

    return true;
  } catch (error) {
    console.error('sendGmailEmail error:', error);
    throw error;
  }
};

// Helper: Decode Gmail base64url data
function decodeBase64Url(base64UrlStr: string): string {
  try {
    let base64 = base64UrlStr.replace(/-/g, '+').replace(/_/g, '/');
    while (base64.length % 4) {
      base64 += '=';
    }
    const decoded = atob(base64);
    // Decode UTF-8 correctly
    const escapeStr = escape(decoded);
    try {
      return decodeURIComponent(escapeStr);
    } catch {
      return decoded;
    }
  } catch (e) {
    console.error('Failed to decode base64url:', e);
    return '';
  }
}

// Helper: Build a clean RFC 2822 MIME email string
function makeRawEmail(to: string, subject: string, body: string): string {
  // UTF-8 subject header encoding
  const utf8Subject = `=?utf-8?B?${btoa(unescape(encodeURIComponent(subject)))}?=`;
  const emailParts = [
    `To: ${to}`,
    `Subject: ${utf8Subject}`,
    'Content-Type: text/plain; charset="UTF-8"',
    'MIME-Version: 1.0',
    '',
    body,
  ];
  const email = emailParts.join('\r\n');
  return btoa(unescape(encodeURIComponent(email)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}
