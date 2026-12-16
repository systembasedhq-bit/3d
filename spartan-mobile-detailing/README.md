# Spartan Mobile Detailing — website (GoHighLevel)

A 33-page local SEO website for **Spartan Mobile Detailing (Rv's and Boats)**, 501 SW 75th St, Gainesville, FL 32607.

| Folder | What it is |
|---|---|
| `ghl/` | **Paste-ready code for GHL.** One file per page, plus `SEO-SETTINGS.md` (page paths, titles and meta descriptions). |
| `site/` | The same pages as complete HTML documents, for hosting outside GHL or for previewing in a browser. |
| `assets/` | Logo (transparent), photos (WebP, EXIF/GPS stripped) and short muted video loops. Served through jsDelivr's CDN. |
| `src/` | Source: `data.mjs` (all text, services, cities, reviews), `styles.css`, `app.js`, `icons.mjs`, `build.mjs`. |

## Pages

- **Home**: a 20-second cinematic film (VSL) of real Spartan jobs with captions → it resolves into the animated logo with the owner's name, phone and email → beside it, a contact-first quote form. Then the vehicle picker, sticky service showcase, commercial & equipment section, RV 50/50 spotlight, "detail shop on wheels" van/branding section, process, Google reviews, service-area map and FAQ.
- **Other pages**: the cinematic logo intro plays once per visit (skipped if the visitor already watched the film).
- **11 service pages**: mobile car & truck, interior & odor removal, paint correction, ceramic coating, RV, boat, aircraft, commercial fleet & equipment washing, headlight restoration, engine bay, pressure washing.
- **15 city pages**: Gainesville, Alachua, Newberry, Jonesville, High Springs, Archer, Micanopy, Hawthorne, Waldo, Melrose, Keystone Heights, Starke, Lake City, Ocala, Williston. Each one has its own local text.
- **Hubs**: Services, Service Areas, Our Work (filterable gallery with lightbox), Reviews, About, Free Quote.

**No repeated photos.** Each photo and video clip appears on exactly one page; the build stops with an error if one is used twice. The Our Work gallery is filled automatically with every photo not used elsewhere. City pages carry no photos (local text, map, services, reviews), so they don't repeat the same pictures 15 times.

SEO on each page: a unique title, meta description and canonical URL, Open Graph tags, one H1, breadcrumbs, internal links, and JSON-LD (LocalBusiness/AutoWash, Service, FAQPage and BreadcrumbList). `site/sitemap.xml` and `site/robots.txt` are included.

## Install in GoHighLevel

1. **Sites → Websites → New website** (blank). In the site settings, turn off the default header and footer, because each block has its own header, footer, mobile menu and quote popup.
2. For **each row in `ghl/SEO-SETTINGS.md`**:
   1. Add a page. Set its **path exactly as listed** (for example `rv-detailing` or `mobile-detailing-ocala-fl`). The pages link to each other by these paths.
   2. Add a **full-width section** with 0 padding, add one row with 0 padding, then add a **Custom Code** element (Custom JS/HTML).
   3. Open the matching file in `ghl/`, copy everything and paste it into the element. Save.
   4. In **Page settings → SEO meta data**, paste the title and description from the table. (Each page's social share image is already set in its code.)
3. Connect the domain (`spartandetailingfl.com`; if it changes, edit `domain` in `src/data.mjs` and rebuild), set the home page, and publish.
4. Submit `https://<domain>/sitemap.xml` in Google Search Console. GHL generates its own sitemap; the one in `site/` is for reference.
5. In the Google Business Profile, set the website to the home page. Consider linking the service and city pages in GBP posts too.

## Make the quote forms send leads (required)

There are three forms, all posting JSON to one GHL **Inbound Webhook**:

| Form | Where | `source` value |
|---|---|---|
| Film quote (contact first) | Home page, after the film | `Home film quote` |
| Quote pop-up | Every other page (opens itself after ~9 s or 40% scroll; not again for 3 days after closing, never after a submit) and every "Free Quote" button | `Website quote pop-up` |
| Inline form | `/free-quote` | `Free quote page` |

Each POST carries a `stage`:
- `contact_captured`: sent by the film form as soon as the visitor gives name, phone and email (step 1), before the vehicle questions. This saves the lead even if they stop half way.
- `quote_completed`: sent by every form when the last step is submitted, with the same `lead_id`.

Once a visitor has given their details, every other form on the site is pre-filled and the questions greet them by first name.

Setup:

1. **Automation → Workflows → New** → trigger **Inbound Webhook**. Copy the webhook URL.
2. **Settings → Business Profile / Site → Tracking code → Header** (global, so every page gets it):
   ```html
   <script>window.SMD_WEBHOOK_URL = "PASTE-INBOUND-WEBHOOK-URL";</script>
   ```
   Alternative: rebuild with `GHL_WEBHOOK_URL=... node src/build.mjs` to embed the URL in every block.
3. Submit one test quote on the live site, then click **Fetch sample request** in the trigger, so the fields can be mapped.
4. Add a **Create/Update Contact** action (GHL matches the contact by phone/email, so the two stages update one contact). Map `first_name`, `last_name`, `phone`, `email`, `city` and `address`. Put the rest into custom fields or a note: `vehicle_type`, `services`, `vehicle_details`, `vehicle_size`, `condition`, `preferred_date`, `notes`, `sms_consent`, `page_url`, `utm_*`.
5. Branch on `stage`: for `contact_captured` add the tag `website-partial`, wait ~20 minutes, and if the contact still has no `website-quote` tag, alert Weslie to call. For `quote_completed` add the tag `website-quote`, then the follow-up actions: internal notification to Weslie (SMS/email), an opportunity in the pipeline, and an instant SMS reply to the lead (only when `sms_consent` = `yes`).

Fields sent: `stage, lead_id, first_name, last_name, full_name, phone, email, vehicle_type, services, vehicle_details, vehicle_size, condition, city, address, preferred_date, notes, sms_consent, source, page_url, page_title, utm_source, utm_medium, utm_campaign, submitted_at`.

A successful submit also fires `dataLayer` `generate_lead` and the Meta Pixel `Lead` event, if either is installed.

## Edit and rebuild

All text lives in `src/data.mjs`. After you edit it, run:

```bash
cd spartan-mobile-detailing && node src/build.mjs
```

This needs Node 18 or later and no packages. Then paste the changed `ghl/` files into GHL again.

- **New photos**: add `name.webp` (1600 px wide) and `name-800.webp` to `assets/img/`, register them in `img` in `data.mjs`, and use the key on a service (`hero`, `gallery`). Commit and push, then update the commit hash in `CFG.cdn` in `build.mjs`, because the CDN URL is pinned to a commit.
- **Aircraft and pressure-washing photos**: these pages use a branded panel for now, because no photos of Spartan doing that work were supplied. Add real photos the same way and set `hero:` on those services. Don't use photos pulled from Google: they belong to other people and would show work Spartan didn't do.
- **Film (VSL)**: `assets/video/spartan-vsl-wide.mp4` (desktop) and `spartan-vsl-tall.mp4` (phones) are built from the job clips; captions are HTML, timed by `vsl.cues` in `data.mjs`.
- **Offline preview**: run `LOCAL=1 node src/build.mjs`, then serve `dist/site/` with any static server, for example `npx serve dist/site`.

## Content notes

- Reviews are quoted word-for-word from Google, with last names shortened to an initial. The 4.7★ / 86-review figure is shown as text only. Self-serving review star markup is not added to the schema, because Google ignores it for local businesses and can penalize it. Update `rating` and `reviewCount` in `data.mjs` as they change.
- No business hours or prices are shown, because none were confirmed. Add `openingHours` to the schema in `build.mjs` once they are confirmed.
