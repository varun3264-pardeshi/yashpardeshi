const ORIGIN_HOST = 'https://varun3264-pardeshi.github.io';
const ORIGIN_PREFIX = '/yashpardeshi';

const BLOCKED_PATH_RE =
  /(\/\.(env|git|svn|htaccess|htpasswd|DS_Store)|\/(wp-admin|wp-login|xmlrpc\.php|phpmyadmin|phpinfo|cgi-bin|actuator|server-status|config\.php)|\.map$|\.\.)/i;

const BLOCKED_QUERY_RE = /(<script|%3cscript|union\s+select|\.\.%2f|%2e%2e)/i;

const STRIP_HEADERS = [
  'server',
  'x-github-request-id',
  'x-served-by',
  'x-cache',
  'x-cache-hits',
  'x-timer',
  'via',
  'x-fastly-request-id',
  'x-powered-by',
];

const CSP_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://formsubmit.co https://varun3264-pardeshi.github.io",
  "frame-src 'self' https://varun3264-pardeshi.github.io https://varun3264-pardeshi-ai-based-military-intelligence-an-app-lnvm5n.streamlit.app",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "base-uri 'self'",
].join('; ');

function applySecurityHeaders(headers, isImmutableAsset) {
  for (const name of STRIP_HEADERS) {
    headers.delete(name);
  }
  headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('X-Frame-Options', 'SAMEORIGIN');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
  headers.set('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
  headers.set('Content-Security-Policy', CSP_POLICY);
  headers.set('X-Protected-By', 'Cloudflare-Edge-Shield');
  headers.set(
    'Cache-Control',
    isImmutableAsset
      ? 'public, max-age=31536000, immutable'
      : 'public, max-age=300, stale-while-revalidate=600'
  );
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const method = request.method.toUpperCase();

    if (method !== 'GET' && method !== 'HEAD' && method !== 'OPTIONS') {
      const headers = new Headers({ Allow: 'GET, HEAD, OPTIONS', 'Content-Type': 'text/plain; charset=utf-8' });
      applySecurityHeaders(headers, false);
      return new Response('Method Not Allowed', { status: 405, headers });
    }

    const decodedPath = (() => {
      try {
        return decodeURIComponent(url.pathname);
      } catch {
        return url.pathname;
      }
    })();

    if (BLOCKED_PATH_RE.test(decodedPath) || BLOCKED_QUERY_RE.test(url.search)) {
      console.log(
        JSON.stringify({
          event: 'edge_shield_blocked',
          path: url.pathname,
          method,
          country: request.cf?.country || 'unknown',
        })
      );
      const isMap = decodedPath.toLowerCase().endsWith('.map');
      const headers = new Headers({ 'Content-Type': 'text/plain; charset=utf-8' });
      applySecurityHeaders(headers, false);
      return new Response(isMap ? 'Not Found' : 'Forbidden', { status: isMap ? 404 : 403, headers });
    }

    const upstreamPath = url.pathname === '/' ? `${ORIGIN_PREFIX}/` : `${ORIGIN_PREFIX}${url.pathname}`;
    const upstreamUrl = `${ORIGIN_HOST}${upstreamPath}${url.search}`;
    const isMutableDoc = /(\.pdf$|\/og-preview\.jpg$)/i.test(url.pathname);
    const isImmutableAsset =
      !isMutableDoc &&
      url.pathname.startsWith('/assets/') &&
      /\.(js|css|webp|png|jpg|jpeg|svg|woff2)$/i.test(url.pathname);

    const upstreamResp = await fetch(upstreamUrl, {
      method,
      redirect: 'manual',
      headers: {
        Accept: request.headers.get('Accept') || '*/*',
        'Accept-Encoding': request.headers.get('Accept-Encoding') || 'gzip, br',
        'User-Agent': 'Cloudflare-Edge-Shield/1.0',
      },
      cf: isMutableDoc
        ? {
            cacheEverything: false,
            cacheTtl: 0,
          }
        : {
            cacheEverything: true,
            cacheTtlByStatus: {
              '200-299': isImmutableAsset ? 31536000 : 300,
              '404': 60,
            },
          },
    });

    const headers = new Headers(upstreamResp.headers);
    const loc = headers.get('Location');
    if (loc && loc.startsWith(`${ORIGIN_HOST}${ORIGIN_PREFIX}`)) {
      headers.set('Location', loc.replace(`${ORIGIN_HOST}${ORIGIN_PREFIX}`, url.origin));
    }

    applySecurityHeaders(headers, isImmutableAsset);
    return new Response(method === 'HEAD' ? null : upstreamResp.body, {
      status: upstreamResp.status,
      statusText: upstreamResp.statusText,
      headers,
    });
  },
};
