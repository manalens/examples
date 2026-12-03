// One browser-only SDK instance for the whole app.
//
// autoPageviews is false because <AnalyticsTracker> owns page tracking: it
// calls page() after each React Router navigation. init() returns the same
// instance when it is called again, so React's development double effects do
// not create a second one.
import { init } from '@manalens/web';

const publishableKey = import.meta.env.VITE_MANALENS_PUBLISHABLE_KEY as string | undefined;
const endpoint = import.meta.env.VITE_MANALENS_ENDPOINT as string | undefined;

let instance: ReturnType<typeof init> | undefined;
let warned = false;

export function getAnalytics() {
  if (typeof window === 'undefined') return undefined;
  // Without a key (for example in CI) the site runs and sends nothing.
  if (!publishableKey) {
    if (!warned) console.warn('Set VITE_MANALENS_PUBLISHABLE_KEY in .env. No events are sent.');
    warned = true;
    return undefined;
  }
  // Without VITE_MANALENS_ENDPOINT the SDK sends to https://events.manalens.dev.
  return (instance ??= init({ publishableKey, ...(endpoint ? { endpoint } : {}), autoPageviews: false }));
}
