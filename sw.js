// Install & activate service worker
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => self.clients.claim());

// Listen for messages from main app
self.addEventListener('message', async e => {
if (e.data.type === "notify") {
const message = e.data.message;

// Show notification banner (system notification)
self.registration.showNotification("Pill Reminder", {
body: message,
icon: "icon-192.png", // Add your app icon
vibrate: [200, 100, 200],
tag: "pill-reminder",
renotify: true
});

// Try to play alarm sound in all open clients
const allClients = await self.clients.matchAll({ includeUncontrolled: true });
allClients.forEach(client => {
client.postMessage({ type: "play-alarm" });
});
}
});

// Optional: handle notification click
self.addEventListener('notificationclick', e => {
e.notification.close();
e.waitUntil(
clients.matchAll({ type: "window" }).then(windowClients => {
if (windowClients.length > 0) {
windowClients[0].focus();
} else {
clients.openWindow('/');
}
})
);
});
