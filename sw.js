// Service Worker for StockSense 新上市推播
self.addEventListener('install', event => {
    self.skipWaiting();
});

self.addEventListener('activate', event => {
    event.waitUntil(self.clients.claim());
});

// 處理推播訊息
self.addEventListener('push', event => {
    try {
        const data = event.data ? event.data.json() : {};
        const title = data.title || 'StockSense 新上市提醒';
        const options = {
            body: data.body || '有新的股票上市，快去查看！',
            icon: data.icon || '/assets/images/new-listing/stock-icon.png',
            badge: data.badge || '/assets/images/new-listing/badge.png',
            data: data.data || {},
            requireInteraction: false
        };

        event.waitUntil(self.registration.showNotification(title, options));
    } catch (e) {
        console.error('Push event error:', e);
    }
});

self.addEventListener('notificationclick', event => {
    event.notification.close();
    const { stockId } = event.notification.data || {};

    event.waitUntil(
        self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clientList => {
            if (clientList.length > 0) {
                const client = clientList[0];
                if (stockId) {
                    client.postMessage({ action: 'view-stock', stockId });
                }
                return client.focus();
            }
            return self.clients.openWindow('/');
        })
    );
});
