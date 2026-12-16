# Wreck & Refine: site redesign

Static, multi-page site for Wreck & Refine Landscape LLC (Rochester, NY). No framework, no build dependencies.

## Pages

| Page | File |
| --- | --- |
| Home (hero film with estimate card, estimate pop-up, full-screen service panels, before/after, winter band, answers) | `site/index.html` |
| All Services (the **Services** nav link) | `site/services.html` |
| Landscaping & Cleanups | `site/landscaping-cleanups.html` |
| Tree Work | `site/tree-work.html` |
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

## The home film

`site/media/hero-film.mp4` (16:9) and `hero-film-tall.mp4` (9:16, for portrait screens) are the one video on the site. It opens on the lawn before and after wipe (*Wrecked* and *Refined* tags ride the green seam), then runs the owner's own job clips: grading for a new lawn, tree work from the bucket truck, a stump pull, power washing, paver base prep, a concrete driveway pour, a stamped concrete walk, and winter plowing. Each shot carries a green service tag. Portrait phone clips sit side by side in the wide cut and landscape clips stack in the tall cut, so no clip is enlarged past its source. iPhone HDR footage is converted to normal color on the way in. The Wreck & Refine logo is a badge on the page in the top right corner, not part of the video. The film plays muted behind the home headline, next to a short estimate form. After about 12 seconds of watching, a pop-up offers an estimate for any service (once per visit, and never after a request has been sent). Re-render with:

```bash
WR_FULL=/path/full WR_ALIGNED=/path/aligned WR_CLIPS=/path/clips python3 wreck-refine/tools/film.py land
WR_FULL=/path/full WR_ALIGNED=/path/aligned WR_CLIPS=/path/clips python3 wreck-refine/tools/film.py tall
```

`WR_FULL` and `WR_ALIGNED` are the photo folders described under Photos, so the stills are cut from full-resolution originals. `WR_CLIPS` is the folder holding the original job videos; the file names, the part of each clip used and its speed are in the `SRC` table at the top of `tools/film.py`. The tags use `tools/fonts/Archivo.ttf` (SIL Open Font License), the site's display font.

## GoHighLevel

`ghl/` has one paste-in block per page. `ghl/GHL-SETUP.md` is the step-by-step guide for GHL: pages, the form's custom fields and custom values, and the workflow. Each block loads the site's CSS, JS, photos and videos from jsDelivr, a free file host that serves files straight from GitHub. jsDelivr won't serve a branch with more than 50 MB of files, so the files are split across small branches of at most 45 MB each: `wreck-cdn`, `wreck-cdn-2` and `wreck-cdn-3`. Each URL is pinned to the commit of the branch that holds the file. `ghl/cdn.json` lists which file is on which branch.

1. In GHL, create a website with one blank page per row in `ghl/pages.json`, using the path shown (`/`, `/services`, `/tree-work`, …). Give each page the title and description from that file under its SEO settings.
2. On each page, add one full-width section (padding 0) with a single **Custom JS/HTML** element and paste that page's file (`ghl/home.html` for `/`). The code lifts the site to the top of the page and hides GHL's empty wrapper; chat widgets and tracking scripts are left alone.
3. Estimate form: **Automation → Workflows → new workflow → Inbound Webhook trigger**. Copy its URL into `LEAD_ENDPOINT` at the top of `ghl/estimate.html`. Send one test request, then map the fields in a **Create/Update Contact** action: `name`, `phone`, `email`, `address`, `property`, `services`, `timing`, `contact`, `details`, `source`, `page`. Add an owner notification (SMS or email) and a reply to the lead.
4. Preview, then publish.

When the site changes, rebuild it, re-pack the branches, push them, then rebuild `ghl/`:

```bash
node wreck-refine/build.mjs
```

```bash
node wreck-refine/tools/cdn.mjs /tmp/wr-cdn
```

```bash
git push origin wreck-cdn wreck-cdn-2 wreck-cdn-3
```

```bash
node wreck-refine/ghl.mjs
```

Then paste the changed blocks into GHL again. Page SEO (titles, descriptions, keywords, share images, schema) lives in `seo.mjs`; `ghl.mjs` writes it to `ghl/SEO.md`, and `python3 wreck-refine/tools/og.py` remakes the 1200×630 share images before the re-pack.

## Estimate form outside GHL

Set `LEAD_ENDPOINT` in `site/site.js`, or `window.WR_CONFIG` before it loads. The form sends one form-encoded POST: no CORS preflight, and it works with GHL inbound webhooks. With no endpoint set, the form builds the request and gives the visitor a one-tap button to text it to (585) 727-5050.

## Using real footage

To use real drone or phone footage instead of the photo film (for example the owner on camera), save it as `site/media/hero-film.mp4` (16:9) and `hero-film-tall.mp4` (9:16). Nothing on the page depends on the film's timing.

## Photos

All photos come from the client's Drive folder "Landscape photos-2" (281 photos). Each photo on the site is listed in `data.mjs`:

- `photos`: each one's source file, caption and service category.
- `projects`: the before/after pairs.

Each category page shows its own pairs and photos. The Projects & Gallery page shows them all, grouped by category, and any photo opens full screen.

- **Drag sliders.** Pairs marked `slide: true` were shot from about the same spot. `tools/align.py` lines them up (feature matching) and crops both to the area they share, so the wipe lands cleanly. Pairs taken from different angles sit side by side instead.
- **Exporting.** `tools/export.py` writes each photo as WebP: `<name>.webp` at up to 2400 px for full-screen covers and 1600 px for the rest, plus `<name>-m.webp` for phones. It also writes `media/manifest.json` (pixel sizes) for the page builder.

To change photos:

1. Convert the originals to full-size JPEGs named after the Drive file (`IMG_1234.jpg`) in one folder (iPhone HEIC needs `pillow-heif`).
2. Edit `data.mjs`.
3. Run these:

```bash
python3 wreck-refine/tools/align.py wreck-refine/tools/pairs.json /path/full /path/aligned
```

```bash
python3 wreck-refine/tools/export.py /path/full /path/aligned
```

```bash
node wreck-refine/build.mjs
```

There are no snow photos in the folder yet, so the plow shot from the old site is still in use.
