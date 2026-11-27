# Content

Shared by the website and the Telegram bot. One Markdown file per item.

- `events/`: needs `start` (`2026-12-21 19:00`, Köln time). Optional `end`, `place`, `map`, `link`, `image`.
- `posts/`: needs `title`, `date`.
- `podcasts/`: needs `title`, `date`, `link` (episode URL).
- `uploads/`: images, referenced as `image: "/uploads/name.jpg"`.

File names: `YYYY-MM-DD-short-name.md`. Start a file name with `_` to keep it as a draft.
Files marked (EXAMPLE) are samples, delete them before going live.

Optional on every item:
- `title_en`, `title_de`: translated titles.
- `body_en`, `body_de`: translated text (YAML `|` block). The bot shows "(Translated from Persian)" above it.
- `image`: main picture; `images`: list for an album.
- `channel`: link to the original Telegram channel post.
- `links`: list of `{label, url}` buttons (e.g. Spotify, Apple Podcasts).
