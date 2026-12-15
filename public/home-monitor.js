// Only the canonical homepage. Never forward wallet data, titles or raw errors.
(() => {
  const hostname = 'gclx.xyz';
  const website = 'c3682f54-b4a2-4827-ae77-ddb83aef3779';
  const url = 'https://' + hostname + '/';
  const allowed = () => location.href === url;
  if (!allowed()) return;

  window.homePageView = (type, data) => {
    if (!allowed() || type !== 'event' || data.name || ![url, '/'].includes(data.url)) return null;
    return { website, hostname, url };
  };
  const stats = document.createElement('script');
  stats.src = 'https://stats.betterdefault.ai/script.js';
  stats.integrity = 'sha384-Ts03XUTV1nsmqXjhMgA3LGXKFnW1NLMAzbKGEaaDFUy7wUETechGFTNIXF7rAuqP';
  stats.crossOrigin = 'anonymous';
  stats.referrerPolicy = 'no-referrer';
  Object.assign(stats.dataset, {
    websiteId: website, domains: hostname, beforeSend: 'homePageView',
    excludeSearch: 'true', excludeHash: 'true',
  });
  document.head.append(stats);

  const sdk = document.createElement('script');
  sdk.src = 'https://browser.sentry-cdn.com/11.22.0/bundle.min.js';
  sdk.integrity = 'sha384-Ev4c4Z5tQVxIRTe/1YwKhl0zGeALVtoqNHjeWYgyHsxheNtVi1WyJ/9Zj5qGnkNE';
  sdk.crossOrigin = 'anonymous';
  sdk.referrerPolicy = 'no-referrer';
  sdk.onload = () => allowed() && window.Sentry?.init({
    dsn: 'https://5dd816452be448deaa809849388c21fb@errors.betterdefault.ai/41',
    environment: 'production', sendDefaultPii: false, maxBreadcrumbs: 0,
    autoSessionTracking: false, sendClientReports: false,
    beforeSend(event) {
      if (!allowed()) return null;
      const kind = event.exception?.values?.[0]?.type;
      const type = ['TypeError', 'ReferenceError', 'SyntaxError', 'RangeError'].includes(kind) ? kind : 'Error';
      return { event_id: event.event_id, timestamp: event.timestamp, level: 'error',
        environment: 'production', message: type + ' on /', request: { url } };
    },
  });
  document.head.append(sdk);
})();
