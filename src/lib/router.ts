import { useSyncExternalStore } from 'react';

/** Plain #name routes: "" or a homepage section, or an experiment id. */
const subscribe = (fn: () => void) => {
  window.addEventListener('hashchange', fn);
  return () => window.removeEventListener('hashchange', fn);
};
const read = () => window.location.hash.slice(1);

export const useRoute = () => useSyncExternalStore(subscribe, read, () => '');

export function go(route: string) {
  if (read() === route) {
    window.dispatchEvent(new HashChangeEvent('hashchange'));
    if (route) document.getElementById(route)?.scrollIntoView();
  } else {
    window.location.hash = route;
  }
}
