'use client';

import { useState } from 'react';

import { useMounted } from './useMounted.js';

type Options<T> = {
  deps?: unknown[];
  initialValue: T;
};

type Resolved<T> = {
  deps: readonly unknown[];
  value: T;
};

const sameDeps = (a: readonly unknown[], b: readonly unknown[]): boolean =>
  a.length === b.length && a.every((dep, index) => Object.is(dep, b[index]));

/**
 * Renders `initialValue` on the server/hydration pass, then resolves the
 * value with `initializer` on the client (re-running when `deps` change).
 * Avoids hydration mismatches for values that only exist client-side.
 */
export function useClientValue<T>(
  initializer: () => T,
  { deps = [], initialValue }: Options<T>,
): T {
  const mounted = useMounted();
  // The deps the value was resolved with: compared during render instead of in an
  // effect, since callers own a dependency list of any length.
  const [resolved, setResolved] = useState<Resolved<T> | null>(null);

  if (!mounted) {
    return initialValue;
  }

  if (resolved === null || !sameDeps(resolved.deps, deps)) {
    const next = { deps, value: initializer() };
    setResolved(next);
    return next.value;
  }

  return resolved.value;
}
