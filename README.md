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
