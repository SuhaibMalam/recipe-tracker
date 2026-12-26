# Changelog

## Unreleased: 2026-12-18 (signed-in pages)

### Changed

- Every signed-in page opens with a full-width block of colour and drawings, under a dark top bar. A recipe page takes the colour of its own cover.
- Food log entries show their recipe's cover. `GET /api/logs` also returns each entry's ingredient names.
- The privacy and "not found" pages match.

### Fixed

- Signing out did nothing on preview deployments: the browser sent the request to `http://localhost:3000` because those builds have no `NEXT_PUBLIC_APP_URL`. Sign-in, sign-out and the other account requests now go to the site the page is on.
- Signing in or up with no connection now shows a message instead of leaving the button stuck, and a server fault is no longer described as a connection problem.
- A failed sign-out says so and stays on the page, instead of showing the sign-in page while the session is still active.
- Screen readers get one main landmark on the sign-in and "not found" pages.

## Unreleased: 2026-12-18 (redesign)

### Added

- Every recipe has a cover drawn from its title and ingredients, shown on the overview, recipe list and recipe page.
- The overview and food log show how each day's calories split between protein, carbs and fat.
- **Try the demo** on the sign-in page.

### Changed

- New landing page, sign-in, sign-up and password reset pages.
- The recipe page puts ingredients and method first, then the "Ate this?" form.
- Form fields use 16px text, so iPhones no longer zoom in when one is focused.
- `GET /api/recipes` also returns each recipe's ingredient names.
- New screenshots and link-preview image.
- Calories logged without macros are named as such, instead of being left out of the split.
- The sign-in page says so when the demo can't be opened.

## Unreleased: 2026-12-17 (real visitors)

### Added

- Privacy page at `/privacy`, linked from the footer and sign-up: what is stored, where, and how to delete it.
- Fallback page for errors in the root layout, and a `robots.txt` that keeps signed-in pages out of search.
- Nightly rebuild of the demo account (`.github/workflows/reset-demo.yml`). It needs the `DEMO_EMAIL` and `DEMO_PASSWORD` repository secrets.
- CI reports dependency advisories without failing the build.

### Changed

- Landing page: tighter screenshots without browser scrollbars, an image for step 3, and author and privacy links.
- The old `recipe-tracker-azure` address redirects to the live one, where sign-in works.
- Line endings are LF on every platform, and the Node version comes from `.nvmrc`.

### Fixed

- `seed:demo` stops with an error if a log entry is refused, instead of reporting success.

## Unreleased: 2026-12-17

### Security

- The post-login `?next=` redirect could send you to another site (for example `/%09/evil.example`). The path is now parsed the way a browser parses it, and only same-origin paths are returned.
- Updated Next.js to 16.5.3, Better Auth to 1.7.30, Nodemailer to 10.6.7 and Zod to 4.6.7 to clear published advisories. The remaining ones come from Prisma and Vitest and need major upgrades.

### Fixed

- A manual food log entry with blank calories was saved as 0 kcal. It now asks you to enter the calories.

## Unreleased — 2026-10-01 (audit fixes)

### Added

- **Forgot password**: "Forgot password?" on sign-in emails a one-time link (valid one hour) through Gmail SMTP (`GMAIL_USER`, `GMAIL_APP_PASSWORD`; printed to the terminal in dev when unset). Resetting signs the account out everywhere. Same response whether or not the email is registered; at most 3 requests per 10 minutes.
- **Settings** page (`/settings`, linked in the header): change your name, change your password (signs out other devices), and delete your account with password confirmation — recipes and log go with it. The shared demo account can't be renamed, re-passworded or deleted (403).
- **Undo** when removing a food log entry: the row fades for five seconds before it's deleted; failures now show Retry.
- Confirmation message after adding a manual food log entry.
- Show/hide (eye) toggle on every password field.

### Fixed

- Recipe card titles are `h2` under the page `h1` (were `h3`, skipping a level).
- Ingredient-row validation messages are linked to their inputs (`aria-describedby`), so screen readers read them.
- Names are validated (1–100 characters, trimmed) on sign-up and update, not only in the browser.

## 2026-09-28

### Added

- Landing page at `/` for signed-out visitors (signed-in users still go straight to `/dashboard`), with real screenshots, link-preview image and a one-click **Try the demo** (`POST /api/demo`, same-origin only; enabled by `DEMO_EMAIL`/`DEMO_PASSWORD`).

### Fixed

- Registering with an email that already has an account now says so and links to sign in, instead of a vague error.

### Changed (pre-deploy cleanup)

- Upgraded `better-auth` 1.7.0 → 1.7.6, `zod` 4.6, Tailwind 4.3; dropped `Account.issuer`, which better-auth 1.7.6 removed (keeping it would have broken sign-up).
- All database access now goes through `src/lib` (new `profile.js`); the food log's day totals use the same SQL aggregate as the dashboard.
- CI uses `actions/checkout@v5` / `actions/setup-node@v5`.
- `npm run seed:demo -- --reset` rebuilds the demo account so "today" always has data.
- New tests for `/api/me`, `/api/demo` (login-CSRF guard) and `proxy.js` — 54 total.

### Removed

- Unused `useSession` / `authClient` exports.

## 2026-09-24

### Added

- Recipe CRUD: REST API (`/api/recipes`, `/api/recipes/:id`), shared create/edit form, detail page, list with search (title or ingredient) and pagination.
- Food log: log a recipe by servings or a manual entry by day; history grouped by day with totals (`/api/logs`, `/log`).
- Overview dashboard: today's calories and macros, optional daily calorie goal (`/api/me`), 7-day calorie chart with keyboard-accessible tooltips and a table view, most-logged recipes.
- "Warm Kitchen" design system: Tailwind v4 theme tokens, Fraunces + Inter, shared `Button`/`Field`/`Alert`/`EmptyState` components, split-screen auth pages, custom icon.
- `proxy.js` route protection, `requireUser()` session helper, `?next=` return path with open-redirect protection.
- Database-backed rate limiting on sign-in/sign-up; baseline security headers.
- Vitest unit and integration suites (44 tests), GitHub Actions CI, Prettier, `.env.example`.

### Changed

- `NutritionLog` now stores a snapshot (`name`, `servings`) and a local calendar `day`; `recipeId` is optional with `onDelete: SetNull`.
- `Recipe` gains `servings` and `updatedAt`; nutrition is per serving.
- Sign-up goes straight to the dashboard (auto sign-in was already on).
- Upgraded Next.js 16.2.2 → 16.3.6 (security advisories); pinned `better-auth` to `~1.7.0`.

### Fixed

- App failed to build: `layout.js` imported a deleted `SessionWrapper`.
- Sign-up returned 500 after better-auth 1.7 introduced `Account.issuer`; added the column with a backfill migration.
- Missing indexes on `Session.userId`, `Account.userId`, `Verification.identifier`.

### Removed

- Unused `bcryptjs` dependency and stale `NEXTAUTH_*` environment variables.
