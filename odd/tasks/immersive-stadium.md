# Immersive stadium selection screen

## Objective

Replace the "web page with buttons" UI with a full-window American football stadium where
the 32 races stand on the field as players.

## Problem and why

The current selector is a grid of small cards. The user wants an immersive, game-like
experience that uses the whole browser window, with much larger race buttons.

## Decisions (user)

- Races stand on the field as players, with camera and zoom.
- Stadium background: AI-generated illustration with animation on top.
- Accepted change during T3: the stadium is medieval fantasy (Blood Bowl), with wood, coats of
  arms, banners and torches. Floodlights became fire (braziers, torches, embers), camera
  flashes became crowd pennants and sparks, and the UI uses CSS-only wood, iron, parchment
  and heraldry.
- Profile: scoreboard-style panel over the stadium, roster in its own tab.
- Effects: stands take the chosen race colours, crowd roar on selection, mouse parallax.
- Desktop first, must work well on mobile.
- Delivery: single PR to `develop` (size exception accepted over ~400 lines).

## Scope and constraints

- Vue 3 + Vite, no new runtime dependencies.
- `src/data/teams.json` stays the source of truth; do not edit it.
- UI copy stays in Spanish (existing project language).
- Keep accessibility: real buttons, keyboard support, `aria-pressed`, live selection status.
- Honour `prefers-reduced-motion`.
- The crowd roar is synthesised with Web Audio and is silent once the user turns music off.
- Do not restore the commented-out textual ratings.

## Baseline (before any change)

`npm run build` passes. `npx vitest --run`: 25 passed, 5 failed (pre-existing):
3 in `tests/profile.test.ts` (textual ratings commented out), 1 in `tests/selection.test.ts`
(same cause), 1 in `tests/rosters.test.ts` (Vampiro data).

## Tasks

- [x] T1 Stadium backdrop: background asset, fire and crowd animation, team-colour tint, parallax. Reopened for the medieval change and closed again. Route: delegated writer.
- [x] T2 Field selection: players on the field in perspective, camera zoom, HUD header, team colours. Route: delegated writer.
- [x] T3 Scoreboard panel: overlay with `Ficha` / `Plantilla` tabs, close button and Escape, focus handling, mobile sheet. Route: delegated writer.
- [x] T4 Crowd roar on selection, respecting the music toggle. Route: delegated writer.
- [x] T5 Medieval fantasy theme: new artwork, fire effects, and medieval HUD, name plates, panel and tabs. Route: delegated writer.

Writer trigger: 2+ non-trivial files.

## Acceptance criteria

- The app fills the viewport; on a 1366x768 and 1920x1080 window all 32 races are reachable without page scroll.
- Race buttons are clearly larger than the current 72px cards.
- Selecting a race zooms the camera, tints the stands, plays the roar and opens the panel.
- Closing the panel returns to the field with focus on the chosen race.
- On a 390px wide screen there is no horizontal overflow and every race and the panel are usable.
- No new test failures compared with the baseline; build passes.

## Checks

`npm run build`; `npx vitest --run`; browser screenshots at desktop and mobile sizes.

## Evidence

- T1 (risk: medium, commit `d7e16b0`): `npx vitest --run` 25 passed, 5 failed (baseline failures
  only); `npm run build` passed. Visual check done together with T2.
- T2 (risk: medium, commit `181c37c`): `npx vitest --run` 26 passed, 5 failed (baseline only); `npm run build`
  passed. Screenshots at 1366x768, 1920x1080, 1366x650, 1024x768 and 390x844: all 32 races
  visible on desktop, 3 columns without horizontal overflow on mobile. Short windows use three
  rows when that yields bigger sprites.
- T3 (risk: medium, commit `c48376a`): `npx vitest --run` 29 passed, 5 failed (baseline only); `npm run build`
  passed. Closing the panel deselects the race, so status, tint, zoom and `aria-pressed` reset
  together.
- T5 and reopened T1 (risk: medium, commit `d8d138d`): `npx vitest --run` 29 passed, 5 failed (baseline only);
  `npm run build` passed. Browser checks at 1366x768, 1920x1080, 1366x650 and 390x844: torches
  align with the artwork, braziers are not cropped, roster table scrolls inside the mobile
  sheet, Escape returns focus to the race, and reduced motion leaves no running animations,
  zoom or parallax.
- T4 (risk: medium, commit `99ae4a2`): `npx vitest --run` 32 passed, 5 failed (baseline only); `npm run build`
  passed. In the browser a selection click creates one running Web Audio source with no console
  errors. The sound itself was not listened to.

## Next step

Human review (including how the roar sounds), then the single PR to `develop`. Push, PR and
merge have not been done.
