import { init, type Analytics } from '@manalens/web';

let instance: Analytics | undefined;

/**
 * One web SDK instance for the whole app, in the browser only. Automatic page
 * views are off: AnalyticsTracker sends a page view on each App Router
 * navigation. Returns undefined on the server and when the key is not set.
 */
export function getAnalytics(): Analytics | undefined {
  if (typeof window === 'undefined') return undefined;
  const publishableKey = process.env.NEXT_PUBLIC_MANALENS_PUBLISHABLE_KEY;
  const endpoint = process.env.NEXT_PUBLIC_MANALENS_ENDPOINT;
  if (!publishableKey) return undefined;
  // init() returns one instance; the variable only skips the call on later renders.
  // Without NEXT_PUBLIC_MANALENS_ENDPOINT the SDK sends to https://events.manalens.dev.
  return (instance ??= init({ publishableKey, ...(endpoint ? { endpoint } : {}), autoPageviews: false }));
}
