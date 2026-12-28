# Ironclad

Personal lift-tracking web app. Open it at https://taylorlewis-svg.github.io/Ironclad/ and use Share > Add to Home Screen on iPhone.

All data is stored on the device (localStorage); use Setup > Backup to save a copy.

## Files

- `index.html`: page markup; loads `app.css`, `bodymap.js` and `app.js`.
- `app.js`: the whole app (library, saved data, screens, actions). Bump `VER`, add a `PATCH` entry, bump the cache name in `sw.js`, and bump the `?v=` on the three files in `index.html` for every release, so phones pick it up right away.
- `app.css`: styles and themes.
- `bodymap.js`: body map artwork (react-native-body-highlighter, MIT; see `vendor/body-map-LICENSE.txt`).
- `sw.js`: offline support (network first, cache fallback).
