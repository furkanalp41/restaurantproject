# Hero media drop-in

The Home hero (`/`) expects two assets at this path:

- `hero.mp4`     — looping, muted, 1920×1080 or higher, 8–14s, ~3–6 MB
- `hero-poster.jpg` — JPEG poster for the video, same aspect ratio

Both are referenced from `components/home/Hero.tsx`. While missing, the
section falls back to a layered radial gradient + film-grain overlay
which is intentionally cinematic on its own. Drop the assets in here
and they will be picked up automatically — no code changes needed.

Suggested footage:
- Slow pour of clear consommé into a porcelain bowl
- A single ember being placed beside a plate
- The chef plating, hands only, low light
