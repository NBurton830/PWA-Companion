const staticCacheName = 'hello-pwa-cache-v1';
const filesToCache = [
    '/',
    '/index.html',
    '/manifest.json',
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(staticCacheName)
            .then(cache => {
                console.log('Opened cache');
                return cache.addAll(filesToCache);
            })
    );
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                // If the file is in the cache, return it.
                if (response) {
                    return response;
                }
                // Otherwise, fetch it from the network.
                return fetch(event.request);
            })
    );
});