# @slango/reazione

## 1.0.32

### Patch Changes

- 4cfb200: useClientValue: resolve the value during render instead of in an effect (React Compiler compatible); still renders `initialValue` on the server/hydration pass

## 1.0.31

### Patch Changes

- bb4bbec: Dependencies bump

## 1.0.30

### Patch Changes

- 9f9b821: Dependencies bump

## 1.0.29

### Patch Changes

- 252346d: Dependencies bump

## 1.0.28

### Patch Changes

- 358f7fe: Dependencies bump

## 1.0.27

### Patch Changes

- f259813: Dependencies bump

## 1.0.26

### Patch Changes

- 30a4f7f: Dependencies bump

## 1.0.25

### Patch Changes

- 40ae8b8: Dependencies bump

## 1.0.24

### Patch Changes

- c619f3b: Dependencies bump

## 1.0.23

### Patch Changes

- 9bba936: Dependencies bump

## 1.0.22

### Patch Changes

- bdb91be: Dependencies bump

## 1.0.21

### Patch Changes

- 38adbaa: Dependencies bump

## 1.0.20

### Patch Changes

- c1dfac0: Lint with oxlint (`@slango.configs/oxlint`) instead of ESLint. No runtime changes, except in `@slango/reazione` where `useMounted`, `useDebouncedCallback` and `useClickOutside` were reworked to satisfy the React Compiler rules (`useSyncExternalStore`, ref updates in a layout effect, `useEffectEvent`) with unchanged behaviour, and in `@slango/ristretto` where `withBearerToken` / `withJsonBody` now merge `Headers` instances and header entry arrays correctly instead of spreading them as arrays.

## 1.0.19

### Patch Changes

- e271ab4: Dependencies bump

## 1.0.18

### Patch Changes

- 606a36a: Dependencies bump

## 1.0.17

### Patch Changes

- 66c826d: Dependencies bump

## 1.0.16

### Patch Changes

- 98334f5: Dependencies bump

## 1.0.15

### Patch Changes

- 4105a76: Dependencies bump

## 1.0.14

### Patch Changes

- f05e3c5: Dependencies bump

## 1.0.13

### Patch Changes

- 7bd8cbc: Dependencies bump

## 1.0.12

### Patch Changes

- d59333c: Dependencies bump

## 1.0.11

### Patch Changes

- edf7da7: Dependencies bump

## 1.0.10

### Patch Changes

- 5f8b998: Dependencies bump

## 1.0.9

### Patch Changes

- 8dd6862: Rolled bacy typescript upgrade
- de1db71: Dependencies bump

## 1.0.8

### Patch Changes

- dbbab76: Add explicit `files` field to all published packages. pnpm 11.13 changed `pnpm pack` to respect the workspace-root `.gitignore` (which lists `dist/`), so the last release shipped tarballs without build output, making packages that export from `dist` (mangusta, reazione, ristretto) unusable. An explicit `files` whitelist takes precedence over ignore files and keeps packing deterministic.

## 1.0.7

### Patch Changes

- 7d321c6: Dependencies bump

## 1.0.6

### Patch Changes

- 463d9ce: Dependencies bump

## 1.0.5

### Patch Changes

- 02b8cd1: Dependencies bump

## 1.0.4

### Patch Changes

- 75b71f7: Dependencies bump

## 1.0.3

### Patch Changes

- 7b9def8: Dependencies bump

## 1.0.2

### Patch Changes

- 1052e1d: Dependencies bump

## 1.0.1

### Patch Changes

- 52a706b: Dependencies bump

## 1.0.0

### Major Changes

- a0c8af4: First version. Generic react hooks: useDebouncedCallback, useMounted, useClickOutside, useClientValue, usePreventScrolling and useScrollEdge.
