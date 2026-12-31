const CACHE_NAME = "rainbow-creations-v4";
const CACHE_PREFIX = "rainbow-creations-";
const PRECACHE_URLS = [
  "./index.html",
  "./presentation.html",
  "./creations.html",
  "./contact.html",
  "./style.css",
  "./site.js",
  "./manifest.json",
  "./assets/favicon.svg",
  "./assets/Icons/favicon-16x16.png",
  "./assets/Icons/favicon-32x32.png",
  "./assets/Icons/apple-touch-icon.png",
  "./assets/images/LOGO RC WBG.webp",
  "./assets/images/The rainbow knight.webp"
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    try {
      const cache = await caches.open(CACHE_NAME);
      const urls = PRECACHE_URLS.map((path) => new URL(path, self.registration.scope));
      await cache.addAll(urls);
      await self.skipWaiting();
    } catch (error) {
      console.error("Rainbow Creations : échec de la mise en cache initiale.", error);
      throw error;
    }
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const cacheNames = await caches.keys();
    await Promise.all(
      cacheNames
        .filter((cacheName) => cacheName.startsWith(CACHE_PREFIX) && cacheName !== CACHE_NAME)
        .map((cacheName) => caches.delete(cacheName))
    );
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const requestUrl = new URL(request.url);

  if (request.method !== "GET" || requestUrl.origin !== self.location.origin) {
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);

      try {
        const response = await fetch(request);
        if (response.ok && response.type === "basic") {
          try {
            await cache.put(request, response.clone());
          } catch (error) {
            console.error("Rainbow Creations : impossible de mettre cette page en cache.", error);
          }
        }
        return response;
      } catch (error) {
        const cachedPage = await cache.match(request);
        if (cachedPage) {
          return cachedPage;
        }

        const homePage = await cache.match(new URL("./index.html", self.registration.scope));
        if (homePage) {
          return homePage;
        }

        console.error("Rainbow Creations : aucune page disponible hors ligne.", error);
        throw error;
      }
    })());
    return;
  }

  const cachePromise = caches.open(CACHE_NAME);
  const refreshPromise = cachePromise.then(async (cache) => {
    const response = await fetch(request);
    if (response.ok && response.type === "basic") {
      try {
        await cache.put(request, response.clone());
      } catch (error) {
        console.error("Rainbow Creations : impossible de mettre cette ressource en cache.", error);
      }
    }
    return response;
  });

  event.waitUntil(refreshPromise.then(
    () => undefined,
    (error) => console.warn("Rainbow Creations : mise à jour du cache impossible.", error)
  ));
  event.respondWith((async () => {
    const cache = await cachePromise;
    const cachedResponse = await cache.match(request);
    return cachedResponse || refreshPromise;
  })());
});
