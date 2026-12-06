var cacheName = 'color-swap-page-v0.1.7';
var cacheFiles = [
    './',
    './index.html',
    './jq.mobi.min.js',
    './app.js',
    './styles.css'
];

self.addEventListener('install', function (e) {
    console.log('[ServiceWorker] Installed');
    // e.waitUntil Delays the event until the Promise is resolved
    e.waitUntil(
        // Open the cache
        caches.open(cacheName).then(function (cache) {
            console.log('[ServiceWorker] Caching cacheFiles');
            return cache.addAll(cacheFiles);
        })
    ); // end e.waitUntil
});


self.addEventListener('activate', function (e) {
    console.log('[ServiceWorker] Activated');

    e.waitUntil(

        // Get all the cache keys (cacheName)
        caches.keys().then(function (cacheNames) {
            return Promise.all(cacheNames.map(function (thisCacheName) {
                // If a cached item is saved under a previous cacheName
                if (thisCacheName !== cacheName) {
                    console.log('[ServiceWorker] Removing Cached Files from Cache - ', thisCacheName);
                    return caches.delete(thisCacheName);
                }
            }));
        })
    ); // end e.waitUntil

});


self.addEventListener('fetch', function(e) {
    console.log('[ServiceWorker] Fetch', e.request.url);

    e.respondWith(
        caches.match(e.request).then(function(response) {
            if (response) {
                console.log("[ServiceWorker] Found in Cache", e.request.url, response);
                return response;
            }

            return fetch(e.request);

            // If the request is NOT in the cache, fetch and cache
            /*
            var requestClone = e.request.clone();
            return fetch(requestClone)
                .then(function(response) {
                    if (!response) {
                        console.log("[ServiceWorker] No response from fetch ")
                        return response;
                    }

                    var responseClone = response.clone();

                    //  Open the cache
                    caches.open(cacheName).then(function (cache) {
                        // Put the fetched response in the cache
                        cache.put(e.request, responseClone);
                        console.log('[ServiceWorker] New Data Cached', e.request.url);

                        // Return the response
                        return response;
                    }); // end caches.open
                })
                .catch(function (err) {
                    console.log('[ServiceWorker] Error Fetching & Caching New Data', err);
                }); */

        })
    );
});
