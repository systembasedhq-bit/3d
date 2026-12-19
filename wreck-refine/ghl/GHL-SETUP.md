# Wreck & Refine: GoHighLevel setup

The whole website lives in this folder: one paste-in file per page, plus the form setup.
Every file loads its styles, photos and videos from jsDelivr, so nothing has to be uploaded to GHL.

## 1. Pages

In GHL go to **Sites → Websites**, create a website, then add one blank page per row.
The **path must match exactly**, because the menus and buttons link to these paths.

| Page name | Path | Paste this file |
| --- | --- | --- |
| Home | `/` | `home.html` |
| All Services | `/services` | `services.html` |
| Landscaping & Cleanups | `/landscaping-cleanups` | `landscaping-cleanups.html` |
| Tree Work | `/tree-work` | `tree-work.html` |
| Excavating, Drainage & Grading | `/excavating-drainage-grading` | `excavating-drainage-grading.html` |
| Demolition, Debris & Junk Removal | `/demolition-debris-junk-removal` | `demolition-debris-junk-removal.html` |
| Patios, Pavers & Retaining Walls | `/patios-pavers-retaining-walls` | `patios-pavers-retaining-walls.html` |
| Concrete & Stone Driveways | `/concrete-stone-driveways` | `concrete-stone-driveways.html` |
| Property Maintenance | `/property-maintenance` | `property-maintenance.html` |
| Snow Plowing | `/snow-plowing` | `snow-plowing.html` |
| Projects & Gallery | `/projects` | `projects.html` |
| Request an Estimate | `/estimate` | `estimate.html` |
| Contact | `/contact` | `contact.html` |

On **each** page:

1. Delete the default sections. Add **one** full-width section and set its padding to 0.
2. Add a single **Custom JS/HTML** element to it.
3. Open the matching file, select everything, paste it into the element and save.
4. Fill in the page's SEO (the **SEO & AI search optimization** icon in the builder's top toolbar) from `SEO.md`: title, description, keywords, author, social image, canonical URL and schema markup, ready to copy for every page.

The code moves the site to the top of the page and hides GHL's empty page wrapper.
Chat widgets and tracking codes keep working.

**Before pasting `estimate.html`**, do step 2 below so you can put the webhook URL in it.

## 2. Estimate form → CRM

The estimate form is built into the site. It sends every request to a GHL **Inbound Webhook**, and a workflow turns it into a contact.

### 2a. Custom fields

Go to **Settings → Custom Fields → Add Field**. Use the object **Contact** and a folder called *Estimate request*.
Create these six fields. For dropdowns, type the options **exactly** as written, because the form sends these words.

| Field name | Type | Options (exactly) |
| --- | --- | --- |
| Property Type | Dropdown (single) | `Home` · `Business / commercial` · `Rental / multi-unit` |
| Services Requested | Multi-line text | (the form sends a list, see below) |
| Project Timing | Dropdown (single) | `As soon as possible` · `In the next month` · `This season` · `Just planning ahead` |
| Preferred Contact Method | Dropdown (single) | `Call` · `Text` · `Email` |
| Project Details | Multi-line text | |
| Lead Source Page | Single-line text | |

The **address** goes in GHL's own **Street Address** field and the **source** in the built-in **Source** field, so neither needs a custom field.

*Services Requested* arrives as a comma-separated list of what the visitor ticked, for example `Mulch, Bed edging, Power washing`. Every label the form can send:

- **Landscaping & Cleanups:** Spring and fall cleanups, Mulch, Bed edging, Weeding, Planting, Shrub trimming, Brush clearing
- **Tree Work:** Tree trimming and pruning, Tree removal, Storm damage cleanup, Stump grinding, Limb and brush haul-off
- **Excavating, Drainage & Grading:** Excavating, Sod, Hydroseeding, Seed and straw, Topsoil, Grading, French drains, Catch basins
- **Demolition, Debris & Junk Removal:** Shed, deck and fence demolition, Debris removal, Junk removal, Land and lot clearing, Landscape tear-outs
- **Patios, Pavers & Retaining Walls:** Paver patios and walkways, Flagstone steps, Retaining walls, Polymeric sand
- **Concrete & Stone Driveways:** Concrete driveways, Sidewalks and slabs, Gravel driveways, Stone pads
- **Property Maintenance:** Power washing, Gutter cleanouts
- **Snow Plowing:** Seasonal plowing, Per-trip plowing, Shoveling add-ons

### 2b. Custom values

Go to **Settings → Custom Values → Add**. These are used in the text messages below, so a phone number or the area only has to be changed in one place.

| Name | Value | Use it as |
| --- | --- | --- |
| Business Name | `Wreck & Refine Landscape` | `{{custom_values.business_name}}` |
| Business Phone | `(585) 727-5050` | `{{custom_values.business_phone}}` |
| Owner Alert Phone | `+15857275050` | `{{custom_values.owner_alert_phone}}` |
| Service Area | `Rochester and Monroe County` | `{{custom_values.service_area}}` |
| Slogan | `Wreck the mess. Refine the rest.` | `{{custom_values.slogan}}` |
| Estimate Page | `https://wreckandrefinelandscaping.com/estimate` | `{{custom_values.estimate_page}}` |

GHL makes each key from the name you type. If yours comes out different, use the one GHL shows next to the value.

### 2c. The workflow

1. **Automation → Workflows → Create Workflow → Start from scratch.** Name it *Website estimate request*.
2. **Add trigger → Inbound Webhook.** Copy the webhook URL it shows.
3. Open `estimate.html`. Near the top, paste the URL between the quotes:
   `window.WR_CONFIG = { LEAD_ENDPOINT: 'https://services.leadconnectorhq.com/hooks/…' };`
   Then paste the file into the `/estimate` page and publish it.
   Do the same in `home.html`: the home page's estimate card and its pop-up send to the same webhook. Their requests arrive with `source` set to *Home page form* or *Home video popup*, and with only name, phone, service and address filled in.
4. Fill in the form on the live `/estimate` page once (use your own details).
5. Back in the trigger, click **Fetch Sample Requests** and pick the request you just sent. Save the trigger.
6. **Add action → Create/Update Contact** and map the fields:

| GHL contact field | Value to pick / type |
| --- | --- |
| First Name | `{{inboundWebhookRequest.first_name}}` |
| Last Name | `{{inboundWebhookRequest.last_name}}` |
| Phone | `{{inboundWebhookRequest.phone}}` |
| Email | `{{inboundWebhookRequest.email}}` |
| Street Address | `{{inboundWebhookRequest.address}}` |
| Source | `{{inboundWebhookRequest.source}}` |
| Property Type | `{{inboundWebhookRequest.property}}` |
| Services Requested | `{{inboundWebhookRequest.services}}` |
| Project Timing | `{{inboundWebhookRequest.timing}}` |
| Preferred Contact Method | `{{inboundWebhookRequest.contact}}` |
| Project Details | `{{inboundWebhookRequest.details}}` |
| Lead Source Page | `{{inboundWebhookRequest.page}}` |

   (After step 5 the values appear in the dropdown under *Inbound Webhook*; picking them there is the same as typing these.)

7. **Add action → Add Contact Tag:** `website estimate`.
8. *(Optional)* **Add action → Create/Update Opportunity:** pipeline *Estimates*, stage *New request*, name `{{contact.name}} – {{contact.services_requested}}`.
9. **Add action → Send Internal Notification → SMS** to `{{custom_values.owner_alert_phone}}`:

   ```
   New estimate request: {{contact.name}}
   {{contact.phone}}
   {{contact.address1}} ({{contact.property_type}})
   Wants: {{contact.services_requested}}
   Timing: {{contact.project_timing}} · Prefers: {{contact.preferred_contact_method}}
   {{contact.project_details}}
   ```

10. **Add action → Send SMS** (to the contact):

    ```
    Hi {{contact.first_name}}, this is {{custom_values.business_name}}. We got your estimate request for {{contact.services_requested}}. The owner will reach out shortly to set up a walk-through. Questions? Call or text {{custom_values.business_phone}}.
    ```

11. **Save and Publish** the workflow. Send one more test from the site, and check that the contact, the tag and both texts arrive.

**What the form sends** (form-encoded POST):
`name`, `first_name`, `last_name`, `phone`, `email`, `address`, `property`, `services`, `timing`, `contact`, `details`, `source` (always `Website estimate form`) and `page` (the page URL).

Until a webhook URL is pasted in, the form still works: it hands the visitor a pre-written text to (585) 727-5050.

## 3. Check before publishing

- Preview each page on a phone and on a computer.
- On the home page:
  - The hero film plays by itself.
  - The one-minute video starts as soon as you scroll to it.
  - Each service fills the screen as you scroll.
- **Services** in the top menu opens the dropdown, and every link goes to a page that exists.
- Tapping a photo on Projects & Gallery opens it full screen.
