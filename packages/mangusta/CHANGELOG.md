# @slango/mangusta

## 2.1.80

### Patch Changes

- 58bdc5e: Dependencies bump

## 2.1.79

### Patch Changes

- baabb0e: Dependencies bump

## 2.1.78

### Patch Changes

- 4fb9144: Dependencies bump

## 2.1.77

### Patch Changes

- 2eee482: Dependencies bump

## 2.1.76

### Patch Changes

- 080421b: Dependencies bump
- 2bd9b8d: Dependencies bump

## 2.1.75

### Patch Changes

- d73d790: Dependencies bump

## 2.1.74

### Patch Changes

- f554511: Test utils: retry starting the in-memory MongoDB when its port was taken before mongod bound it (`Port "N" already
in use`, a race between parallel test workers), and no longer mask a failed start with a TypeError on teardown

## 2.1.73

### Patch Changes

- 55cd93d: Dependencies bump

## 2.1.72

### Patch Changes

- 81f74ba: Dependencies bump

## 2.1.71

### Patch Changes

- 4e2968c: Require mongoose ^9.11.4, the version mangusta is tested with. From now on the peer range rises with every mongoose
  update, so updating mangusta means updating mongoose too.

## 2.1.70

### Patch Changes

- f44572d: Dependencies use SemVer ranges instead of exact versions, so a patch release of one of them (a CVE fix, say) reaches
  consumers through their own lockfile, without waiting for a new release of this package.

## 2.1.69

### Patch Changes

- bb4bbec: Dependencies bump

## 2.1.68

### Patch Changes

- 9f9b821: Dependencies bump

## 2.1.67

### Patch Changes

- 1f447e1: Dependencies bump

## 2.1.66

### Patch Changes

- cc50aee: Dependencies bump

## 2.1.65

### Patch Changes

- e3c7633: Dependencies bump

## 2.1.64

### Patch Changes

- 81cc045: Dependencies bump
- 252346d: Dependencies bump

## 2.1.63

### Patch Changes

- 358f7fe: Dependencies bump

## 2.1.62

### Patch Changes

- dfa9d08: Dependencies bump

## 2.1.61

### Patch Changes

- f259813: Dependencies bump

## 2.1.60

### Patch Changes

- 40ae8b8: Dependencies bump

## 2.1.59

### Patch Changes

- c619f3b: Dependencies bump

## 2.1.58

### Patch Changes

- 9bba936: Dependencies bump

## 2.1.57

### Patch Changes

- bdb91be: Dependencies bump

## 2.1.56

### Patch Changes

- 38adbaa: Dependencies bump

## 2.1.55

### Patch Changes

- 56a4786: Dependencies bump

## 2.1.54

### Patch Changes

- c1dfac0: Lint with oxlint (`@slango.configs/oxlint`) instead of ESLint. No runtime changes, except in `@slango/reazione` where `useMounted`, `useDebouncedCallback` and `useClickOutside` were reworked to satisfy the React Compiler rules (`useSyncExternalStore`, ref updates in a layout effect, `useEffectEvent`) with unchanged behaviour, and in `@slango/ristretto` where `withBearerToken` / `withJsonBody` now merge `Headers` instances and header entry arrays correctly instead of spreading them as arrays.

## 2.1.53

### Patch Changes

- 606a36a: Dependencies bump

## 2.1.52

### Patch Changes

- 18fe926: Dependencies bump

## 2.1.51

### Patch Changes

- 4105a76: Dependencies bump

## 2.1.50

### Patch Changes

- f05e3c5: Dependencies bump

## 2.1.49

### Patch Changes

- 7bd8cbc: Dependencies bump

## 2.1.48

### Patch Changes

- b330566: Dependencies bump

## 2.1.47

### Patch Changes

- 7a9c915: Dependencies bump

## 2.1.46

### Patch Changes

- d59333c: Dependencies bump

## 2.1.45

### Patch Changes

- edf7da7: Dependencies bump

## 2.1.44

### Patch Changes

- 5f8b998: Dependencies bump

## 2.1.43

### Patch Changes

- 8dd6862: Rolled bacy typescript upgrade
- de1db71: Dependencies bump

## 2.1.42

### Patch Changes

- 7e74d46: Dependencies bump

## 2.1.41

### Patch Changes

- dbbab76: Add explicit `files` field to all published packages. pnpm 11.13 changed `pnpm pack` to respect the workspace-root `.gitignore` (which lists `dist/`), so the last release shipped tarballs without build output, making packages that export from `dist` (mangusta, reazione, ristretto) unusable. An explicit `files` whitelist takes precedence over ignore files and keeps packing deterministic.

## 2.1.40

### Patch Changes

- 7d321c6: Dependencies bump

## 2.1.39

### Patch Changes

- 83f12c6: Dependencies bump

## 2.1.38

### Patch Changes

- 463d9ce: Dependencies bump

## 2.1.37

### Patch Changes

- 02b8cd1: Dependencies bump

## 2.1.36

### Patch Changes

- f59dae8: Dependencies bump

## 2.1.35

### Patch Changes

- a245367: Dependencies bump

## 2.1.34

### Patch Changes

- 75b71f7: Dependencies bump

## 2.1.33

### Patch Changes

- 7b9def8: Dependencies bump

## 2.1.32

### Patch Changes

- dfd3015: Dependencies bump

## 2.1.31

### Patch Changes

- 59effbe: Dependencies bump

## 2.1.30

### Patch Changes

- 3e79aa6: Dependencies bump

## 2.1.29

### Patch Changes

- cbb580d: Dependencies bump

## 2.1.28

### Patch Changes

- 8eed7d3: Dependencies bump

## 2.1.27

### Patch Changes

- 70230d2: Dependencies bump

## 2.1.26

### Patch Changes

- f4e8645: Dependencies bump

## 2.1.25

### Patch Changes

- e80d5ac: Dependencies bump

## 2.1.24

### Patch Changes

- a692cf9: Dependencies bump

## 2.1.23

### Patch Changes

- dca0a26: Dependencies bump

## 2.1.22

### Patch Changes

- df2e3c2: Dependencies bump

## 2.1.21

### Patch Changes

- 6ab8613: Dependencies bump

## 2.1.20

### Patch Changes

- 07ec4aa: Dependencies bump

## 2.1.19

### Patch Changes

- 57f6c46: Dependencies bump

## 2.1.18

### Patch Changes

- 4ba0ccb: Dependencies bump

## 2.1.17

### Patch Changes

- d57de48: Dependencies bump

## 2.1.16

### Patch Changes

- 09ac7a7: Dependencies bump

## 2.1.15

### Patch Changes

- ad32208: Dependencies bump

## 2.1.14

### Patch Changes

- 35aaf02: Dependencies bump

## 2.1.13

### Patch Changes

- fafa8e1: Dependencies bump

## 2.1.12

### Patch Changes

- ec2131e: Dependencies bump

## 2.1.11

### Patch Changes

- 1895011: Minor fix in reactions plugin

## 2.1.10

### Patch Changes

- 4010cfc: Dependencies bump

## 2.1.9

### Patch Changes

- 3ceebbb: Dependencies bump

## 2.1.8

### Patch Changes

- 97f7d48: Dependencies bump

## 2.1.7

### Patch Changes

- 2ab1c4d: Dependencies bump

## 2.1.6

### Patch Changes

- 4e2e552: Dependencies bump

## 2.1.5

### Patch Changes

- 837ccbc: Dependencies bump

## 2.1.4

### Patch Changes

- bb51724: Dependencies bump

## 2.1.3

### Patch Changes

- c035f46: Dependencies bump

## 2.1.2

### Patch Changes

- f4f3cd3: Dependencies bump

## 2.1.1

### Patch Changes

- 1a8ba94: Fixed issue with test-utils build

## 2.1.0

### Minor Changes

- 3b574f4: mangusta now export mongoose test environment

## 2.0.2

### Patch Changes

- b6cdd05: Dependencies bump

## 2.0.1

### Patch Changes

- 86530f1: Dependencies bump

## 2.0.0

### Major Changes

- 8519268: Mongoose bump (verison 9.0.0)

## 1.1.8

### Patch Changes

- d3ad164: Dependencies bump

## 1.1.7

### Patch Changes

- 187ea56: Dependencies bump

## 1.1.6

### Patch Changes

- 5bcda82: Dependencies bump

## 1.1.5

### Patch Changes

- 38b7f0d: Dependencies bump

## 1.1.4

### Patch Changes

- 72ffa91: Dependnecies bump and eslint presets normalization

## 1.1.3

### Patch Changes

- fb024e5: Dependencies bump

## 1.1.2

### Patch Changes

- 7d6305d: Dependencies bump

## 1.1.1

### Patch Changes

- 60f7e37: Dependencies bump

## 1.1.0

### Minor Changes

- 9ef53b9: Reactions middleware

## 1.0.8

### Patch Changes

- 71b046e: Dependencies bump
- 71b046e: Dependencies bump

## 1.0.7

### Patch Changes

- 87e2b79: Dependencies bump

## 1.0.6

### Patch Changes

- c87dbe1: Dependencies bump

## 1.0.5

### Patch Changes

- 4e1143b: Dependencies bump

## 1.0.4

### Patch Changes

- 450ff4b: Dependencies bump

## 1.0.3

### Patch Changes

- 076c4fd: Test coverage for password middleware

## 1.0.2

### Patch Changes

- ca0d852: Timestamp middleware fix

## 1.0.1

### Patch Changes

- 92fd426: Fixed issue with timestamps middleware that affected update field (wrong name of field and clash with creation)

## 1.0.0

### Major Changes

- 6b65dde: First version (renamed from @slango/mongoose)
