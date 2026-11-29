# Plan: #95 the Owner keeps the Admin menu when only the staff-role read fails

Requirements: none (bug, follow-up to #93 / PR #94, nit 1 of its review) · Test cases: #95 test in
tests/e2e/admin-after-load-error.spec.js · Issue: #95 · Intent: the bug issue; the Owner asked for this follow-up in
chat (2026-11-29) · Design: no new screen

## Files
- tests/e2e/fake/promptApi.js: a copy of the prompt data layer for the store whose staff-role read the test can make
  fail
- tests/e2e/fake/server.mjs: gives that copy to `src/store.jsx` only
- tests/e2e/admin-after-load-error.spec.js: failing test: the Owner check works, the staff-role read keeps failing,
  and the Admin menu must still show at once
- src/store.jsx: the Owner check and the staff-role read are retried and applied each on its own

## Steps
1. Commit the failing test, the fake changes and this plan.
2. Change `src/store.jsx`.
3. Run `npm test`, `npm run test:first`, `npm run verify`.

## Risks
- Showing the Admin menu is not access: Firestore rules still decide (unchanged).
- Each answer is applied only while the same person is still signed in (the existing sign-in counter).

## Proof
- `npx playwright test -g "#95"` fails before the fix and passes after; the #93 and #84 tests still pass; `npm test`;
  `npm run verify`.
