import { afterEach, beforeEach, expect, it, vi } from 'vitest';

const queues = vi.hoisted(() => ({
  catalog: vi.fn(),
  getAllKeys: vi.fn(),
  multiGet: vi.fn(),
}));
vi.mock('../instant/local-transaction', () => ({
  catalogQueueIsEmpty: queues.catalog,
}));
vi.mock('@react-native-async-storage/async-storage', () => ({
  default: queues,
}));

import {
  checkRequiredUpdate,
  isLegacyRelease,
  storeId,
} from '../required-update';

const listing = {
  trackId: storeId,
  bundleId: 'com.ethangrebmeier.chomp',
  version: '2.0.0',
  minimumOsVersion: '17.0',
};
const request = vi.fn();
function storeResponse(entry = listing) {
  return { ok: true, json: async () => ({ results: [entry] }) };
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal('fetch', request.mockResolvedValue(storeResponse()));
  queues.getAllKeys.mockResolvedValue([]);
  queues.catalog.mockResolvedValue(true);
});

afterEach(() => {
  vi.resetAllMocks();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

it('only targets supported public iOS runtimes on the original channel', () => {
  for (const version of ['1.0.5', '1.0.6']) {
    expect(isLegacyRelease('ios', 'production', version)).toBe(true);
    expect(isLegacyRelease('ios', 'rebuild-production', version)).toBe(false);
    expect(isLegacyRelease('android', 'production', version)).toBe(false);
  }
  for (const version of [null, '1.0.7', '1.0.8', '2.0.0', 'fingerprint']) {
    expect(isLegacyRelease('ios', 'production', version)).toBe(false);
  }
});

async function decision() {
  const show = vi.fn();
  checkRequiredUpdate('17.5.1', 'en-CA', show);
  await vi.advanceTimersByTimeAsync(0);
  expect(show).toHaveBeenCalledOnce();
  return show.mock.calls[0][0];
}

it('requires a compatible public release for the device region', async () => {
  expect(await decision()).toBe(true);
  expect(request.mock.calls[0][0]).toBe(
    'https://itunes.apple.com/lookup?id=6754225714&country=CA&limit=1'
  );
});

it.each([
  { version: '1.0.6' },
  { version: '2.x' },
  { bundleId: 'dev.chomp.sync-lab' },
  { trackId: 1 },
  { minimumOsVersion: '17.10' },
  { minimumOsVersion: '17.5.2' },
  { minimumOsVersion: 'unknown' },
])('does not block on an unsuitable listing %j', async change => {
  request.mockResolvedValueOnce(storeResponse({ ...listing, ...change }));
  expect(await decision()).toBe(false);
  expect(queues.getAllKeys).not.toHaveBeenCalled();
});

it('preserves unsent shopping edits across cold starts, including other lists', async () => {
  const key = 'quantity-outbox-v1:user:other';
  const pending = JSON.stringify([{ operation: { id: 'saved' } }]);
  queues.getAllKeys.mockResolvedValue([key, 'other-setting']);
  queues.multiGet.mockResolvedValue([[key, pending]]);
  expect(await decision()).toBe(false);
  expect(await decision()).toBe(false);
  expect(queues.multiGet).toHaveBeenCalledWith([key]);
  queues.multiGet.mockResolvedValue([[key, '[]']]);
  expect(await decision()).toBe(true);
});

it('defers while Instant edits are queued or local storage is unreadable', async () => {
  queues.catalog.mockResolvedValueOnce(false);
  expect(await decision()).toBe(false);
  queues.getAllKeys.mockRejectedValueOnce(new Error('disk'));
  expect(await decision()).toBe(false);
});

it('never retains the previous block on offline restart or after a stalled request', async () => {
  expect(await decision()).toBe(true);
  request.mockRejectedValueOnce(new Error('offline'));
  expect(await decision()).toBe(false);
  const show = vi.fn();
  const { resolve, promise } = Promise.withResolvers();
  request.mockReturnValueOnce(promise);
  checkRequiredUpdate('17.0', 'en-US', show);
  expect(show).not.toHaveBeenCalled();
  await vi.advanceTimersByTimeAsync(5000);
  expect(show).toHaveBeenCalledWith(false);
  resolve(storeResponse());
  await vi.advanceTimersByTimeAsync(0);
  expect(show).toHaveBeenCalledOnce();
});

it('ignores a stale response after disconnect or backgrounding', async () => {
  const show = vi.fn();
  const cancel = checkRequiredUpdate('17.0', 'en-US', show);
  cancel();
  await vi.runAllTimersAsync();
  expect(show).not.toHaveBeenCalled();
});
