// Direction App - Service Worker for 100% Offline Multi-Device Execution
const CACHE_NAME = "direction-cache-v4";

const ASSETS_TO_CACHE = [
  "/",
  "/index.html",
  "/manifest.json",
  "/robots.txt",
  "/sitemap.xml",
  "/css/base.css",
  "/css/components.css",
  "/css/landing.css",
  "/css/canvas.css",
  "/css/today.css",
  "/css/simulation.css",
  "/css/responsive.css",
  "/js/app.js",
  "/js/state.js",
  "/js/router.js",
  "/js/demoData.js",
  "/js/icons.js",
  "/js/canvasEngine.js",
  "/js/decisionEngine.js",
  "/js/simulationEngine.js",
  "/js/aiAssistant.js",
  "/js/components/navbar.js",
  "/js/components/bottomNav.js",
  "/js/components/landingPage.js",
  "/js/components/onboardingModal.js",
  "/js/components/canvasView.js",
  "/js/components/nodeModal.js",
  "/js/components/todayView.js",
  "/js/components/focusMode.js",
  "/js/components/simulationView.js",
  "/js/components/whatIfModal.js",
  "/js/components/insightsView.js",
  "/js/components/knowledgeVault.js",
  "/js/components/achievementsView.js",
  "/js/components/reflectionModal.js",
  "/js/components/canvasChat.js",
  "/js/components/authModal.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        // Fetch in background to revalidate cache
        fetch(event.request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, networkResponse);
            });
          }
        }).catch(() => {});
        return cachedResponse;
      }
      return fetch(event.request).catch(() => {
        // If offline and request is navigation, return cached index.html
        if (event.request.mode === "navigate") {
          return caches.match("/index.html");
        }
      });
    })
  );
});
