# Spartan Mobile Detailing — website (GoHighLevel)

A 33-page local SEO website for **Spartan Mobile Detailing (Rv's and Boats)**, 501 SW 75th St, Gainesville, FL 32607.

| Folder | What it is |
|---|---|
| `ghl/` | **Paste-ready code for GHL.** One file per page, plus `SEO-SETTINGS.md` (page paths, titles and meta descriptions). |
| `site/` | The same pages as complete HTML documents, for hosting outside GHL or for previewing in a browser. |
| `assets/` | Logo (transparent), photos (WebP, EXIF/GPS stripped) and short muted video loops. Served through jsDelivr's CDN. |
| `src/` | Source: `data.mjs` (all text, services, cities, reviews), `styles.css`, `app.js`, `icons.mjs`, `build.mjs`. |

## Pages

- **Home**: cinematic logo intro (plays once per visit, can be skipped), video hero, vehicle picker, sticky scrolling service showcase, RV 50/50 spotlight, job videos, process, gallery, Google reviews, service-area map, FAQ.
- **11 service pages**: mobile car & truck, interior & odor removal, paint correction, ceramic coating, RV, boat, aircraft, fleet washing, headlight restoration, engine bay, pressure washing.
- **15 city pages**: Gainesville, Alachua, Newberry, Jonesville, High Springs, Archer, Micanopy, Hawthorne, Waldo, Melrose, Keystone Heights, Starke, Lake City, Ocala, Williston. Each one has its own local text.
- **Hubs**: Services, Service Areas, Our Work (filterable gallery with lightbox), Reviews, About, Free Quote.

SEO on each page: a unique title, meta description and canonical URL, Open Graph tags, one H1, breadcrumbs, internal links, and JSON-LD (LocalBusiness/AutoWash, Service, FAQPage and BreadcrumbList). `site/sitemap.xml` and `site/robots.txt` are included.

## Install in GoHighLevel

1. **Sites → Websites → New website** (blank). In the site settings, turn off the default header and footer, because each block has its own header, footer, mobile menu and quote popup.
2. For **each row in `ghl/SEO-SETTINGS.md`**:
   1. Add a page. Set its **path exactly as listed** (for example `rv-detailing` or `mobile-detailing-ocala-fl`). The pages link to each other by these paths.
   2. Add a **full-width section** with 0 padding, add one row with 0 padding, then add a **Custom Code** element (Custom JS/HTML).
   3. Open the matching file in `ghl/`, copy everything and paste it into the element. Save.
   4. In **Page settings → SEO meta data**, paste the title and description from the table. Use the listed social image.
3. Connect the domain (assumed to be `spartanmobiledetailing.com`), set the home page, and publish.
4. Submit `https://<domain>/sitemap.xml` in Google Search Console. GHL generates its own sitemap; the one in `site/` is for reference.
5. In the Google Business Profile, set the website to the home page. Consider linking the service and city pages in GBP posts too.

## Make the quote popup send leads (required)

The popup opens on its own after about 9 seconds or 40% scroll. It doesn't open again for 3 days after it is closed, or ever after a visitor submits it. Every "Free Quote" button also opens it, pre-filled for that page's service. It sends one JSON POST to a GHL **Inbound Webhook**:

1. **Automation → Workflows → New** → trigger **Inbound Webhook**. Copy the webhook URL.
2. **Settings → Business Profile / Site → Tracking code → Header** (global, so every page gets it):
   ```html
   <script>window.SMD_WEBHOOK_URL = "PASTE-INBOUND-WEBHOOK-URL";</script>
   ```
   Alternative: rebuild with `GHL_WEBHOOK_URL=... node src/build.mjs` to embed the URL in every block.
3. Submit one test quote on the live site, then click **Fetch sample request** in the trigger, so the fields can be mapped.
4. Add a **Create/Update Contact** action. Map `first_name`, `last_name`, `phone`, `email`, `city` and `address`. Put the rest into custom fields or a note: `vehicle_type`, `services`, `vehicle_details`, `vehicle_size`, `condition`, `preferred_date`, `notes`, `sms_consent`, `page_url`, `utm_*`.
5. Add the follow-up actions: internal notification to Weslie (SMS/email), an opportunity in the pipeline, and an instant SMS reply to the lead (only when `sms_consent` = `yes`).

Fields sent: `first_name, last_name, full_name, phone, email, vehicle_type, services, vehicle_details, vehicle_size, condition, city, address, preferred_date, notes, sms_consent, source, page_url, page_title, utm_source, utm_medium, utm_campaign, submitted_at`.

A successful submit also fires `dataLayer` `generate_lead` and the Meta Pixel `Lead` event, if either is installed.

## Edit and rebuild

All text lives in `src/data.mjs`. After you edit it, run:

```bash
cd spartan-mobile-detailing && node src/build.mjs
```

This needs Node 18 or later and no packages. Then paste the changed `ghl/` files into GHL again.

- **New photos**: add `name.webp` (1600 px wide) and `name-800.webp` to `assets/img/`, register them in `img` in `data.mjs`, and use the key on a service (`hero`, `gallery`). Commit and push, then update the commit hash in `CFG.cdn` in `build.mjs`, because the CDN URL is pinned to a commit.
- **Boat, aircraft and pressure-washing photos**: these pages use a branded panel for now, because no photos of that work were in the Drive folder. Add real photos the same way and set `hero:` on those services.
- **Offline preview**: run `LOCAL=1 node src/build.mjs`, then serve `dist/site/` with any static server, for example `npx serve dist/site`.

## Content notes

- Reviews are quoted word-for-word from Google, with last names shortened to an initial. The 4.7★ / 86-review figure is shown as text only. Self-serving review star markup is not added to the schema, because Google ignores it for local businesses and can penalize it. Update `rating` and `reviewCount` in `data.mjs` as they change.
- No business hours or prices are shown, because none were confirmed. Add `openingHours` to the schema in `build.mjs` once they are confirmed.
