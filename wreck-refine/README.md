# Wreck & Refine: site redesign

Static, multi-page site for Wreck & Refine Landscape LLC (Rochester, NY). No framework, no build dependencies.

## Pages

| Page | File |
| --- | --- |
| Home (hero film, services index, before/after, winter band, answers) | `site/index.html` |
| All Services (the **Services** nav link) | `site/services.html` |
| Landscaping & Cleanups | `site/landscaping-cleanups.html` |
| Lawns, Grading & Drainage | `site/lawns-grading-drainage.html` |
| Patios, Pavers & Retaining Walls | `site/patios-pavers-retaining-walls.html` |
| Concrete & Stone Driveways | `site/concrete-stone-driveways.html` |
| Property Maintenance | `site/property-maintenance.html` |
| Snow Plowing | `site/snow-plowing.html` |
| Projects & Gallery | `site/projects.html` |
| Request an estimate | `site/estimate.html` |
| Contact | `site/contact.html` |

**Services** in the nav goes to the All Services page. The chevron or a hover opens a mega menu, where each category links to its own page and each service links to its section on that page (for example `lawns-grading-drainage.html#french-drains`). Every "Ask about…" button opens the estimate form with that service already ticked (`estimate.html?s=french-drains`).

## Editing

All copy, services and projects live in `data.mjs`. After you change it, rebuild:

```bash
node wreck-refine/build.mjs
```

## Hooking the estimate form to the CRM

Paste an inbound webhook URL (GoHighLevel, Zapier, Make…) into `LEAD_ENDPOINT` at the top of `site/site.js`. The form POSTs JSON: name, phone, email, address, property, timing, contact, services[] and details. With no endpoint set, the form builds the request and gives the visitor a one-tap button to text it to (585) 727-5050.

## Hero film

`site/media/hero-film.mp4` (16:9) and `hero-film-tall.mp4` (9:16, used on phones) are cut from the client's real before/after photos. A green seam sweeps each wrecked yard into the finished one, and the caption card on the page flips from Wrecked to Refined in sync with it. To re-render it, run `python3 wreck-refine/tools/film.py land` and `… tall` (needs Pillow and ffmpeg).

To use real drone or phone footage instead, drop it in under the same file names. If the timing changes, update the `FILM` cut list in `build.mjs` so the caption card matches the footage.

## Photos

The project photos were cropped from screenshots of the current site, so they are softer than the originals. Swapping in the full-resolution originals under the same file names in `site/media/` makes the whole site sharper.
