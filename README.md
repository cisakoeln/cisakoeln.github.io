# CISA Köln website

Website of the Cologne Iranian Students Association (CISA), University of Cologne.
Persian first, plus English and German. No logins, no cookies, no tracking.

- `content/` events, news, podcast episodes and photos as Markdown. The CISA Telegram bot reads and writes the same files.
- `site/` the website (Astro, static).
- `brand/` logo and the woven Nastaliq artwork (`brand/art/calligraphy.py` makes them).

Every push to `main` rebuilds the site and publishes it with GitHub Pages.

Local preview:

    cd site && npm install && npm run dev
