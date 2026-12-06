/* QuizPadi app: keeps the app shell on the phone so it opens fast and survives a weak network.
   Always tries the network first, so updates show up straight away. Never caches the database. */
const CACHE = "quizpadi-v44";
const SHELL = ["/", "/index.html", "/host.html", "/practice.html", "/free.html", "/qz.css?v=5", "/qz.js?v=5", "/icons/icon-192.png",
  "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).catch(() => {})); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if(e.request.method !== "GET" || u.hostname.endsWith("supabase.co")) return;
  e.respondWith(fetch(e.request).then(r => { if(r.ok && (u.origin === location.origin || u.hostname.includes("jsdelivr") || u.hostname.includes("cdnjs") || u.hostname.includes("fonts."))) { const c = r.clone(); caches.open(CACHE).then(ca => ca.put(e.request, c)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(m => {
      if(m) return m;
      // Only the home page may stand in for itself. Any other page shows an honest "no connection" screen
      // (it used to show the game-join page, which confused people opening /free from WhatsApp).
      if(e.request.mode === "navigate" && !["/", "/index.html"].includes(u.pathname)) return offlinePage(u);
      return caches.match("/index.html");
    })));
});

function offlinePage(u){
  const href = (u.pathname + u.search).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const html = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>QuizPadi</title>
<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#06130f;color:#fff;font-family:system-ui,sans-serif;text-align:center;padding:24px">
<div><h1 style="font-size:24px">Your connection dropped</h1><p style="color:#b9cbc3">We couldn't load this page. Check your data or Wi-Fi, then try again.</p>
<a href="${href}" style="display:inline-block;margin-top:12px;background:#19c37d;color:#06130f;padding:12px 22px;border-radius:12px;font-weight:700;text-decoration:none">Try again</a></div></body>`;
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
