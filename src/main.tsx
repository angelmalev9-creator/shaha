// Fix/polyfill for sandboxed browser environments (like AI Studio preview iframes)
// where certain libraries attempt to reassign or patch the global fetch object,
// causing an "Uncaught TypeError: Cannot set property fetch of #<Window> which has only a getter" error.
try {
  // 1. Ensure FormData.prototype.keys exists so formdata-polyfill doesn't run and break fetch
  if (typeof window !== 'undefined') {
    if (typeof window.FormData !== 'undefined' && !window.FormData.prototype.keys) {
      (window.FormData.prototype as any).keys = function* () {
        // Dummy generator to satisfy polyfill check
      };
    }
  }

  // 2. Intercept any fetch assignments on global scope (window, globalThis, self)
  const originalFetch = (typeof window !== 'undefined' ? window.fetch : null) || 
                        (typeof globalThis !== 'undefined' ? globalThis.fetch : null);
  if (originalFetch) {
    let activeFetch = originalFetch;
    const descriptor: PropertyDescriptor = {
      configurable: true,
      enumerable: true,
      get() {
        return activeFetch;
      },
      set(v: any) {
        activeFetch = v || originalFetch;
      }
    };

    const targets = [
      typeof window !== 'undefined' ? window : null,
      typeof globalThis !== 'undefined' ? globalThis : null,
      typeof self !== 'undefined' ? self : null
    ].filter(Boolean);

    for (const target of targets) {
      if (target) {
        try {
          Object.defineProperty(target, 'fetch', descriptor);
        } catch (e) {
          // If defineProperty fails (e.g. non-configurable), try direct assignment if possible
          try {
            (target as any).fetch = activeFetch;
          } catch (innerErr) {
            console.warn('[Fetch Polyfill Fix] Failed to define/assign fetch on target:', e);
          }
        }
      }
    }
  }
} catch (err) {
  console.warn('[Fetch Polyfill Fix] General setup error:', err);
}

import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
