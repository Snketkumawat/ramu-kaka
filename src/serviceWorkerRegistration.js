const isLocalhost = Boolean(
  window.location.hostname === "localhost" ||
    window.location.hostname === "[::1]" ||
    window.location.hostname.match(
      /^127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/
    )
);

export function register() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      const swUrl = `${process.env.PUBLIC_URL}/service-worker.js`;

      if (isLocalhost) {
        // Check if service worker exists
        fetch(swUrl, { headers: { "Service-Worker": "script" } }).then(
          (response) => {
            const contentType = response.headers.get("content-type");
            if (
              response.status === 404 ||
              (contentType && !contentType.includes("javascript"))
            ) {
              navigator.serviceWorker.ready.then((registration) => {
                registration.unregister();
              });
            } else {
              navigator.serviceWorker.register(swUrl);
            }
          }
        );
      } else {
        navigator.serviceWorker.register(swUrl);
      }
    });
  }
}
