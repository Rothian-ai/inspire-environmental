# Video placeholders

The current inspireenvironmental.com site has no self-hosted video files — the
homepage hero uses still photography, and the three product videos are hosted
on Vimeo:

| Purpose | Vimeo ID | Where it belongs |
| --- | --- | --- |
| "Why SPI?" | 1028942268 | SPI/PV Surveys service page |
| "Venterra VAST – Acoustic Modelling" | 1163709485 | Sound Field Modelling service page |
| "INSPIRE Popup Maps" | 1166101564 | Data Visualization service page |

## Upgrade path

To enable the fullscreen cinematic video hero on the homepage, drop a file here:

- `hero-ocean.mp4` — a slow underwater/ocean loop (H.264, ≤ 8 MB, muted-friendly)

…then swap the `<img>` in `src/components/home/Hero.tsx` for:

```tsx
<video autoPlay muted loop playsInline poster="/images/hero-ocean.jpg" className="h-full w-full object-cover">
  <source src="/videos/hero-ocean.mp4" type="video/mp4" />
</video>
```
