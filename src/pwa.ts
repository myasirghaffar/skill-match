import { registerSW } from "virtual:pwa-register";

const UPDATE_INTERVAL = 60 * 60 * 1000; // hourly

export const initPWA = () => {
  if (!("serviceWorker" in navigator)) {
    return () => undefined;
  }

  return registerSW({
    immediate: true,
    onRegisteredSW(_swUrl, registration) {
      // Keep the SW fresh for returning users
      if (registration) {
        setInterval(() => {
          registration.update();
        }, UPDATE_INTERVAL);
      }
    },
  });
};

