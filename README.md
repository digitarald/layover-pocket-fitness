# Layover · Workouts on the go

Choose 10, 15, 20 or 30 minutes for a guided strength workout or stretch. All you need is a little floor space. Layover works offline at home, at the gym or on the road.

[Open Layover](https://digitarald.github.io/layover-pocket-fitness/)

## Install and use offline

Use the browser’s Install app action, or Share → Add to Home Screen on iPhone. Open the app once while connected and allow it to finish loading. After the service worker caches the app, reopen the same address offline to use the planner, workout guide, and timer. External reference links require a connection.

## Shared app

The Expo project in `apps/mobile` renders the planner, settings, timer, collection
and print on iOS, Android and web. Edit those screens once in `src`. Use the
platform-specific files for browser or device APIs. Exercise definitions, the
planner, icons and illustrations live in `packages/content`. Session timing and
logging live in `packages/engine`. Metro generates the bowl samples at build time.

Use Node 24 and run `npm ci`, `npm test` and `npm run typecheck` from the root.

- Browser development: `npm run web`.
- Local native build: `npm run android -w apps/mobile` with the Android SDK or
  `npm run ios -w apps/mobile` on macOS with Xcode. Use `npm run mobile`
  to reconnect a development client.
- Local PWA: run `LAYOVER_BASE_URL='' npm run build:web`, then
  `python3 -m http.server 8000 --directory build/site` and open
  `http://localhost:8000/`. Check Settings for offline readiness.

## Publishing

`npm run build:web` defaults to the GitHub Pages path `/layover-pocket-fitness`.
The build fingerprints the service worker and precaches the exported application,
including lazy chunks. Updates activate after older tabs close. Design studies
under `design/` are separate from the workout flow and loaded on demand.

CI runs the browser tests against the exported project path and publishes
the tested directory. To run those checks locally, build with the default
path and run `node tests/workout.cjs` with Playwright installed and
`WORKOUT_CHROMIUM` set to a Chromium executable.

From `apps/mobile`, use `npx expo export --platform all` to verify bundling.
For signed device builds, link the Expo project and verify the application IDs
before running `eas build --profile preview --platform all`. The production
profile uses separate signing credentials. The Android CI artifact is an
ARM64 test APK signed with a debug key. It is unsuitable for store submission.

Before beta, test a complete workout on both platforms in airplane mode,
including a side switch, audio with music and headphones, a call, device lock,
forced quit and paused recovery. Check large text, screen readers, vibration,
and sharing an illustrated print from the collection.

## License

Apache-2.0. See [LICENSE](LICENSE).
