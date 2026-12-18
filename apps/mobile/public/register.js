if ('serviceWorker' in navigator) {
  const url = new URL('./sw.js', document.currentScript.src);
  navigator.serviceWorker.register(url, { updateViaCache: 'none' }).then(registration => {
    function check() {
      if (!document.hidden && navigator.onLine) registration.update().catch(() => {});
    }
    document.addEventListener('visibilitychange', check);
    window.addEventListener('online', check);
  }).catch(error => console.warn('Offline setup failed', error));
}
