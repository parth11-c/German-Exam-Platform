/**
 * Safe wrappers around the Browser Fullscreen API (with WebKit fallback).
 * Designed to avoid uncaught rejections when fullscreen is blocked or already inactive.
 */
export async function enterFullscreenSafe(): Promise<void> {
  if (typeof document === 'undefined') return;
  const doc = document as Document & {
    webkitFullscreenElement?: Element | null;
  };
  if (doc.fullscreenElement || doc.webkitFullscreenElement) return;

  const docEl = document.documentElement as HTMLElement & {
    webkitRequestFullscreen?: () => Promise<void> | void;
  };

  try {
    if (typeof docEl.requestFullscreen === 'function') {
      await docEl.requestFullscreen();
    } else if (typeof docEl.webkitRequestFullscreen === 'function') {
      await docEl.webkitRequestFullscreen();
    }
  } catch {
    // Proceed gracefully if the browser restricts fullscreen without user gesture
  }
}

export async function exitFullscreenSafe(): Promise<void> {
  if (typeof document === 'undefined') return;
  const doc = document as Document & {
    webkitFullscreenElement?: Element | null;
    webkitExitFullscreen?: () => Promise<void> | void;
  };
  if (!doc.fullscreenElement && !doc.webkitFullscreenElement) return;

  try {
    if (typeof doc.exitFullscreen === 'function') {
      await doc.exitFullscreen();
    } else if (typeof doc.webkitExitFullscreen === 'function') {
      await doc.webkitExitFullscreen();
    }
  } catch {
    // Ignore if fullscreen was already exited or disallowed
  }
}
