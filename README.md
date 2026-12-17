# Layover

Equipment-free strength and stretching sessions for travel. Choose a routine and duration, then follow the built-in interval timer.

[Open Layover](https://digitarald.github.io/layover-pocket-fitness/)

## Install and use offline

Use the browser’s Install app action, or Share → Add to Home Screen on iPhone. Open the app once while connected and allow it to finish loading. After the service worker caches the app, reopen the same address offline to use the planner, field guide, and timer. External reference links require a connection.

## Run locally

From the repository root, run `python3 -m http.server 8000 --directory dist` and open `http://localhost:8000`. The app needs no build step. Serve it over HTTPS when hosting it. When updating cached files, bump the cache version in `dist/sw.js`.

To try the three planner mockups locally, run `python3 scripts/build-planner-preview.py` and open `http://localhost:8000/design/planners/`.

## License

Apache-2.0. See [LICENSE](LICENSE).

## Mobile app

Use Node 24 and npm from the repository root. Run `npm ci`, `npm test`, and
`npm run typecheck`. For a local development build, run `npm run android -w apps/mobile`
with the Android SDK or `npm run ios -w apps/mobile` on macOS with Xcode.
Run `npm run mobile` to reconnect an installed development client.

The mobile app imports the planner, exercises, font and sketch atlases directly
from `dist/`. Keep that directory in source control. Metro generates the three
bowl samples locally when bundling. The GitHub Pages PWA still runs without npm.

From `apps/mobile`, use `npx expo export --platform all` to verify bundling.
For signed device builds, link the Expo project and verify the application IDs
before running `eas build --profile preview --platform all`. The production
profile uses separate signing credentials. The Android CI artifact is an
ARM64 test APK signed with a debug key. It is unsuitable for store submission.

Before beta, test a complete workout on both platforms in airplane mode,
including a side switch, audio with music and headphones, a call, device lock,
forced quit and paused recovery. Check large text, screen readers, vibration,
and sharing an illustrated print from the collection.
