import AsyncStorage from '@react-native-async-storage/async-storage';

import { catalogQueueIsEmpty } from './instant/local-transaction';

export const storeId = 6754225714;

export function isLegacyRelease(
  platform: string,
  channel: string | null,
  runtime: string | null
) {
  return (
    platform === 'ios' &&
    channel === 'production' &&
    (runtime === '1.0.5' || runtime === '1.0.6')
  );
}

function supportsIOS(installed: string, minimum: string) {
  if (!/^\d+(\.\d+){0,2}$/.test(minimum)) return false;
  const current = installed.split('.').map(Number);
  for (const [index, part] of minimum.split('.').entries()) {
    const difference = (current[index] ?? 0) - Number(part);
    if (difference !== 0) return difference > 0;
  }
  return true;
}

async function queuesAreEmpty() {
  // A device may have queued changes for lists that aren't currently mounted.
  const keys = (await AsyncStorage.getAllKeys()).filter(key =>
    key.startsWith('quantity-outbox-v1:')
  );
  if (keys.length) {
    const rows = await AsyncStorage.multiGet(keys);
    if (
      rows.length !== keys.length ||
      !rows.every(([, value]) => value === '[]')
    )
      return false;
  }
  return catalogQueueIsEmpty();
}

// Never cache a blocking decision. A failed or stalled lookup must leave
// downloaded lists and the ordinary sync workers available.
export function checkRequiredUpdate(
  iosVersion: string,
  locale: string,
  show: (required: boolean) => void
) {
  const abort = new AbortController();
  const timer = setTimeout(() => {
    abort.abort();
    show(false);
  }, 5000);
  async function check() {
    const country = locale.match(/[-_]([A-Z]{2})(?:[-_]|$)/)?.[1];
    if (!country) return false;
    // Apple cached the pre-release result for a day despite no-cache.
    // Request the single matching app under a fresh, stable URL.
    const response = await fetch(
      `https://itunes.apple.com/lookup?id=${storeId}&country=${country}&limit=1`,
      { signal: abort.signal, headers: { 'Cache-Control': 'no-cache' } }
    );
    if (!response.ok) return false;
    const listing = (await response.json()).results?.[0];
    return Boolean(
      listing?.trackId === storeId &&
      listing.bundleId === 'com.ethangrebmeier.chomp' &&
      /^([2-9]|[1-9]\d+)\.\d+(\.\d+)?$/.test(listing.version) &&
      supportsIOS(iosVersion, listing.minimumOsVersion) &&
      (await queuesAreEmpty())
    );
  }
  void check()
    .catch(() => false)
    .then(required => {
      clearTimeout(timer);
      if (!abort.signal.aborted) show(required);
    });
  return () => {
    clearTimeout(timer);
    abort.abort();
  };
}
