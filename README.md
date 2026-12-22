# PickMyFlix

A responsive movie-night roulette wheel. Choose a vibe, set a runtime limit, and spin for a pick. Watchlist and recent picks stay in the browser on that device.

## Run locally

Open `index.html` in a modern browser. The site is static and has no build step or API key. Movie poster artwork is looked up through Wikipedia when available; original, generated poster art is shown as a fallback.

## Publish on GitHub Pages

The repository is configured to serve its root on the `main` branch. After GitHub Pages finishes its first build, the site is available at `https://dave-vrx.github.io/PICKMYFLIX/`.

## Catalog

The picker includes a hand-curated starter catalog of Netflix-associated films. Streaming rights and regional availability change, so the Netflix search link lets you confirm each title in your own catalog. To add a film, add an entry to the `films` array near the top of `app.js` in this order:

```js
["Movie title", 2024, 112, "Drama · Mystery", ["thriller", "mind"], "A short, spoiler-free description."]
```

Runtime is in minutes. Mood keys currently include `action`, `comedy`, `romance`, `thriller`, `mind`, `family`, `acclaimed`, `based`, and `comfort`.

## Credits

Created by Dave-VR, with idea credit to Alannah.
