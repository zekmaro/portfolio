// The two old versions of the game are private: the browser asks for a password before anything of them is sent.
// Only a hash of a long random password is kept here. Nothing else on the site passes through this file.
const KEY = '9599b31a07dd6fd79dd3cbb6082e1c746fa5c1e5e63680b793b14bd8d7384b72';

export const config = { matcher: ['/race', '/race/:path*', '/race-city', '/race-city/:path*'] };

export default async function middleware(request) {
  const head = request.headers.get('authorization') || '';
  if (head.startsWith('Basic ')) {
    let given = '';
    try { given = atob(head.slice(6)); } catch {}
    const word = new TextEncoder().encode(given.slice(given.indexOf(':') + 1));
    const hash = [...new Uint8Array(await crypto.subtle.digest('SHA-256', word))].map(b => b.toString(16).padStart(2, '0')).join('');
    if (hash === KEY) return;
  }
  return new Response('This version is closed. The game is at arama.dev/race-for-the-core', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Old version", charset="UTF-8"', 'Cache-Control': 'no-store', 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex' },
  });
}
