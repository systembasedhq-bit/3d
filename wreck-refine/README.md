# Wreck & Refine: site redesign

Static, multi-page site for Wreck & Refine Landscape LLC (Rochester, NY). No framework, no build dependencies.

## Pages

| Page | File |
| --- | --- |
| Home (hero film, VSL, full-screen service panels, before/after, winter band, answers) | `site/index.html` |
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

## The VSL

`site/media/vsl.mp4` (16:9) and `vsl-tall.mp4` (9:16, phones) are a 51-second captioned video, "Wreck the mess. Refine the rest.", cut from the job photos. Re-render with:

```bash
node wreck-refine/tools/captions.cjs /tmp/cap
python3 wreck-refine/tools/vsl.py land /tmp/cap
python3 wreck-refine/tools/vsl.py tall /tmp/cap
```

The script and captions are in `tools/vsl.json`. To use a recorded VSL of the owner, save it as `vsl.mp4` and `vsl-tall.mp4`.

## GoHighLevel

`ghl/` has one paste-in block per page, built by `node wreck-refine/ghl.mjs <cdn-url>`. Each block loads the site's CSS, JS, photos and videos from jsDelivr, pinned to one commit of the small `wreck-cdn` branch. jsDelivr won't serve this branch, which is over 50 MB.

1. In GHL, create a website with one blank page per row in `ghl/pages.json`, using the path shown (`/`, `/services`, `/tree-work`, …). Give each page the title and description from that file under its SEO settings.
2. On each page, add one full-width section with a single **Custom JS/HTML** element and paste that page's file (`ghl/home.html` for `/`). The code lifts the site to the top of the page and hides GHL's empty wrapper; chat widgets and tracking scripts are left alone.
3. Estimate form: **Automation → Workflows → new workflow → Inbound Webhook trigger**. Copy its URL into `LEAD_ENDPOINT` at the top of `ghl/estimate.html`. Send one test request, then map the fields in a **Create/Update Contact** action: `name`, `phone`, `email`, `address`, `property`, `services`, `timing`, `contact`, `details`, `source`, `page`. Add an owner notification (SMS or email) and a reply to the lead.
4. Preview, then publish.

When the site changes: rebuild, copy `site/` onto `wreck-cdn`, commit and push it, then rebuild `ghl/` with the new commit:

```bash
node wreck-refine/ghl.mjs https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@<wreck-cdn-commit>/
```

## Estimate form outside GHL

Set `LEAD_ENDPOINT` in `site/site.js`, or `window.WR_CONFIG` before it loads. The form sends one form-encoded POST: no CORS preflight, and it works with GHL inbound webhooks. With no endpoint set, the form builds the request and gives the visitor a one-tap button to text it to (585) 727-5050.

## Hero film

`site/media/hero-film.mp4` (16:9) and `hero-film-tall.mp4` (9:16, used on phones) are cut from the client's real before/after photos. A green seam sweeps each wrecked yard into the finished one, and the caption card on the page flips from Wrecked to Refined in sync with it. To re-render it, run `python3 wreck-refine/tools/film.py land` and `… tall` (needs Pillow and ffmpeg).

To use real drone or phone footage instead, drop it in under the same file names. If the timing changes, update the `FILM` cut list in `build.mjs` so the caption card matches the footage.

## Photos

The project photos were cropped from screenshots of the current site, so they are softer than the originals. Swapping in the full-resolution originals under the same file names in `site/media/` makes the whole site sharper.
