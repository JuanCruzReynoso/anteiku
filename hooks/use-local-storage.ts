"use client";

import { useCallback, useSyncExternalStore } from "react";

type Listener = () => void;

// Per-key listener registry so a write in one component re-renders every hook
// subscribed to the same key, plus cross-tab updates via the storage event.
const listeners = new Map<string, Set<Listener>>();
const snapshots = new Map<string, { raw: string | null; value: unknown }>();

function emit(key: string) {
  listeners.get(key)?.forEach((listener) => listener());
}

function subscribe(key: string, onStoreChange: Listener) {
  let set = listeners.get(key);
  if (!set) {
    set = new Set();
    listeners.set(key, set);
  }
  set.add(onStoreChange);

  const onStorage = (event: StorageEvent) => {
    if (event.key === key) {
      snapshots.delete(key);
      onStoreChange();
    }
  };
  window.addEventListener("storage", onStorage);

  return () => {
    set.delete(onStoreChange);
    window.removeEventListener("storage", onStorage);
    if (set.size === 0) listeners.delete(key);
  };
}

function readSnapshot<T>(key: string, fallback: T): T {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(key);
  } catch {
    return fallback;
  }

  const cached = snapshots.get(key);
  if (cached && cached.raw === raw) {
    return cached.value as T;
  }

  let value: T = fallback;
  if (raw !== null) {
    try {
      value = JSON.parse(raw) as T;
    } catch {
      value = fallback;
    }
  }
  snapshots.set(key, { raw, value });
  return value;
}

/**
 * Generic localStorage hook with SSR guard and JSON serialization.
 * Returns [value, setter] tuple. On the server or if localStorage is
 * unavailable, returns the initialValue.
 *
 * Implemented on top of useSyncExternalStore so the browser storage is treated
 * as the external store it is, instead of mirroring it into state from an
 * effect (which the set-state-in-effect rule rightly flags).
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((val: T) => T)) => void] {
  const subscribeToKey = useCallback(
    (onStoreChange: Listener) => subscribe(key, onStoreChange),
    [key]
  );
  const getSnapshot = useCallback(
    () => readSnapshot(key, initialValue),
    [key, initialValue]
  );
  const getServerSnapshot = useCallback(() => initialValue, [initialValue]);

  const value = useSyncExternalStore(
    subscribeToKey,
    getSnapshot,
    getServerSnapshot
  );

  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      try {
        const previous = readSnapshot(key, initialValue);
        const resolved = next instanceof Function ? next(previous) : next;
        window.localStorage.setItem(key, JSON.stringify(resolved));
        snapshots.delete(key);
        emit(key);
      } catch (error) {
        console.warn(`Error setting localStorage key "${key}":`, error);
      }
    },
    [key, initialValue]
  );

  return [value, setValue];
}
