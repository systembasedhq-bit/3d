# Wreck & Refine: SEO for every page

In GHL, open each page in the builder, click the **SEO & AI search optimization** icon in the top toolbar, and fill each section with the values below. Copy exactly what is in each box.

Every page uses the same values for these two sections:
- **Author:** Wreck & Refine Landscape LLC
- **Language:** English (en-US)

Titles are 60 characters or fewer and descriptions are 160 or fewer, so Google shows them without cutting them off. Every one names Rochester, NY, and the service pages also name the main services, because those are the words people search with.

The **Schema markup** box takes the JSON under each page. It tells Google and AI search tools what the business is, what it does and where. If GHL asks for a full script tag instead of plain JSON, put `<script type="application/ld+json">` before it and `</script>` after it.

After every page is filled in and published:
1. In **Sites → Websites → (this website) → Settings**, turn on the **sitemap** and choose all 12 pages.
2. In [Google Search Console](https://search.google.com/search-console), add `wreckandrefinelandscaping.com` (GHL's domain settings show the DNS record to verify it), then submit `https://wreckandrefinelandscaping.com/sitemap.xml`.
3. In the Google Business Profile, set the website link to `https://wreckandrefinelandscaping.com/` and the services to match the service pages.

---

## Home  ·  page path `/`  ·  paste-in `home.html`

**Content → Title** (55 characters)
```
Landscaping in Rochester, NY | Wreck & Refine Landscape
```
**Content → Description** (161 characters)
```
Owner-operated landscaping in Rochester, Webster, Penfield, Fairport and Pittsford, NY: cleanups, mulch, tree work, excavating, junk removal, patios and plowing.
```
**Keywords**
```
landscaping Rochester NY, landscaper Rochester NY, landscaping company Monroe County, yard cleanup Rochester NY, mulch installation Rochester NY, tree removal Rochester NY, paver patio Rochester NY, retaining walls Rochester NY, snow plowing Rochester NY, power washing Rochester NY, landscaping Webster NY, landscaping Penfield NY, landscaping Fairport NY, landscaping Pittsford NY, landscaping Greece NY, landscaping Irondequoit NY, landscape rebuild Rochester NY, landscaper near me
```
**Images → Social image** (1200×630: paste this URL, or upload the image file)
```
https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@34ee16b8bef634d184da3c7ce16eb67953a0e25b/media/og-index.jpg
```
Image alt text: `Wreck & Refine Landscape logo, slogan and phone number (585) 727-5050 over a finished front bed in Rochester, NY`

**Links & tags → Canonical URL**
```
https://wreckandrefinelandscaping.com/
```
**Schema markup**
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://wreckandrefinelandscaping.com/#website",
      "name": "Wreck & Refine Landscape",
      "alternateName": "Wreck and Refine Landscaping",
      "url": "https://wreckandrefinelandscaping.com/"
    },
    {
      "@type": "HomeAndConstructionBusiness",
      "@id": "https://wreckandrefinelandscaping.com/#business",
      "name": "Wreck & Refine Landscape LLC",
      "url": "https://wreckandrefinelandscaping.com/",
      "telephone": "+1-585-727-5050",
      "logo": "https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@5332af89bdde4207363d926c59237849d350e982/media/emblem.webp",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Rochester",
        "addressRegion": "NY",
        "addressCountry": "US"
      },
      "areaServed": [
        {
          "@type": "City",
          "name": "Rochester, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Webster, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Penfield, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Fairport, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Pittsford, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Brighton, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Irondequoit, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Greece, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Henrietta, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Perinton, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "East Rochester, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Gates, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Chili, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Spencerport, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Hilton, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Brockport, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Honeoye Falls, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Mendon, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Rush, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Scottsville, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "AdministrativeArea",
          "name": "Monroe County, NY"
        }
      ],
      "alternateName": [
        "Wreck & Refine",
        "Wreck and Refine Landscaping"
      ],
      "slogan": "Wreck the mess. Refine the rest.",
      "description": "Owner-operated landscaping in Rochester, Webster, Penfield, Fairport and Pittsford, NY: cleanups, mulch, tree work, excavating, junk removal, patios and plowing.",
      "image": "https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@34ee16b8bef634d184da3c7ce16eb67953a0e25b/media/og-index.jpg",
      "knowsAbout": [
        "Spring and fall cleanups",
        "Mulch",
        "Bed edging",
        "Weeding",
        "Planting",
        "Shrub trimming",
        "Brush clearing",
        "Tree trimming and pruning",
        "Tree removal",
        "Storm damage cleanup",
        "Stump grinding",
        "Limb and brush haul-off",
        "Excavating",
        "Sod",
        "Hydroseeding",
        "Seed and straw",
        "Topsoil",
        "Grading",
        "French drains",
        "Catch basins",
        "Shed, deck and fence demolition",
        "Debris removal",
        "Junk removal",
        "Land and lot clearing",
        "Landscape tear-outs",
        "Paver patios and walkways",
        "Flagstone steps",
        "Retaining walls",
        "Polymeric sand",
        "Concrete driveways",
        "Sidewalks and slabs",
        "Gravel driveways",
        "Stone pads",
        "Power washing",
        "Gutter cleanouts",
        "Seasonal plowing",
        "Per-trip plowing",
        "Shoveling add-ons"
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Landscaping, hardscape and snow plowing services",
        "itemListElement": [
          {
            "@type": "OfferCatalog",
            "name": "Landscaping & Cleanups",
            "url": "https://wreckandrefinelandscaping.com/landscaping-cleanups",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Spring and fall cleanups"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Mulch"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Bed edging"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Weeding"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Planting"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Shrub trimming"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Brush clearing"
                }
              }
            ]
          },
          {
            "@type": "OfferCatalog",
            "name": "Tree Work",
            "url": "https://wreckandrefinelandscaping.com/tree-work",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Tree trimming and pruning"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Tree removal"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Storm damage cleanup"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Stump grinding"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Limb and brush haul-off"
                }
              }
            ]
          },
          {
            "@type": "OfferCatalog",
            "name": "Excavating, Drainage & Grading",
            "url": "https://wreckandrefinelandscaping.com/excavating-drainage-grading",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Excavating"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Sod"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Hydroseeding"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Seed and straw"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Topsoil"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Grading"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "French drains"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Catch basins"
                }
              }
            ]
          },
          {
            "@type": "OfferCatalog",
            "name": "Demolition, Debris & Junk Removal",
            "url": "https://wreckandrefinelandscaping.com/demolition-debris-junk-removal",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Shed, deck and fence demolition"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Debris removal"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Junk removal"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Land and lot clearing"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Landscape tear-outs"
                }
              }
            ]
          },
          {
            "@type": "OfferCatalog",
            "name": "Patios, Pavers & Retaining Walls",
            "url": "https://wreckandrefinelandscaping.com/patios-pavers-retaining-walls",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Paver patios and walkways"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Flagstone steps"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Retaining walls"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Polymeric sand"
                }
              }
            ]
          },
          {
            "@type": "OfferCatalog",
            "name": "Concrete & Stone Driveways",
            "url": "https://wreckandrefinelandscaping.com/concrete-stone-driveways",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Concrete driveways"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Sidewalks and slabs"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Gravel driveways"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Stone pads"
                }
              }
            ]
          },
          {
            "@type": "OfferCatalog",
            "name": "Property Maintenance",
            "url": "https://wreckandrefinelandscaping.com/property-maintenance",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Power washing"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Gutter cleanouts"
                }
              }
            ]
          },
          {
            "@type": "OfferCatalog",
            "name": "Snow Plowing",
            "url": "https://wreckandrefinelandscaping.com/snow-plowing",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Seasonal plowing"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Per-trip plowing"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Shoveling add-ons"
                }
              }
            ]
          }
        ]
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Who actually shows up?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our crews, with the owner running the job. Wreck & Refine is owner-operated: the owner walks the property with you, prices it and checks the work through to the cleanup."
          }
        },
        {
          "@type": "Question",
          "name": "How do quotes work?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We walk the property with you and tell you plainly what it takes. No runaround."
          }
        },
        {
          "@type": "Question",
          "name": "What happens to the debris?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It goes with us. Beds get blown out, walks get swept, and the property is left clean."
          }
        },
        {
          "@type": "Question",
          "name": "Where do you work?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Homes and businesses across Rochester and Monroe County."
          }
        },
        {
          "@type": "Question",
          "name": "Do you plow commercial lots?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Snow plowing is residential and commercial, with seasonal and per-trip options."
          }
        }
      ]
    }
  ]
}
```

---

## All Services  ·  page path `/services`  ·  paste-in `services.html`

**Content → Title** (54 characters)
```
Landscaping Services in Rochester, NY | Wreck & Refine
```
**Content → Description** (155 characters)
```
Landscaping across Rochester and Monroe County: cleanups, mulch, tree work, excavating, drainage, demo and junk removal, patios, walls, driveways and snow.
```
**Keywords**
```
landscaping services Rochester NY, hardscaping Rochester NY, lawn and landscape services Monroe County, property maintenance Rochester NY, landscape contractor Rochester NY
```
**Images → Social image** (1200×630: paste this URL, or upload the image file)
```
https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@34ee16b8bef634d184da3c7ce16eb67953a0e25b/media/og-services.jpg
```
Image alt text: `Front bed rebuilt in black mulch with boulders`

**Links & tags → Canonical URL**
```
https://wreckandrefinelandscaping.com/services
```
**Schema markup**
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "name": "Landscaping Services in Rochester, NY | Wreck & Refine",
      "description": "Landscaping across Rochester and Monroe County: cleanups, mulch, tree work, excavating, drainage, demo and junk removal, patios, walls, driveways and snow.",
      "url": "https://wreckandrefinelandscaping.com/services",
      "about": {
        "@type": "HomeAndConstructionBusiness",
        "@id": "https://wreckandrefinelandscaping.com/#business",
        "name": "Wreck & Refine Landscape LLC",
        "url": "https://wreckandrefinelandscaping.com/",
        "telephone": "+1-585-727-5050",
        "logo": "https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@5332af89bdde4207363d926c59237849d350e982/media/emblem.webp",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Rochester",
          "addressRegion": "NY",
          "addressCountry": "US"
        },
        "areaServed": [
          {
            "@type": "City",
            "name": "Rochester, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Webster, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Penfield, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Fairport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Pittsford, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Brighton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Irondequoit, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Greece, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Henrietta, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Perinton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "East Rochester, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Gates, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Chili, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Spencerport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Hilton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Brockport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Honeoye Falls, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Mendon, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Rush, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Scottsville, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        ]
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://wreckandrefinelandscaping.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Services",
          "item": "https://wreckandrefinelandscaping.com/services"
        }
      ]
    }
  ]
}
```

---

## Landscaping & Cleanups  ·  page path `/landscaping-cleanups`  ·  paste-in `landscaping-cleanups.html`

**Content → Title** (55 characters)
```
Yard Cleanups & Mulch in Rochester, NY | Wreck & Refine
```
**Content → Description** (143 characters)
```
Yard cleanups, mulch, edging, weeding, planting, shrub trimming and brush clearing in Rochester, Webster, Penfield, Fairport and Pittsford, NY.
```
**Keywords**
```
yard cleanup Rochester NY, spring cleanup Rochester NY, fall cleanup Rochester NY, mulch installation Rochester NY, bed edging Rochester NY, shrub trimming Rochester NY, brush clearing Rochester NY, landscaping Monroe County, yard cleanup Webster NY, mulch Penfield NY, fall cleanup Fairport NY, landscape cleanup Pittsford NY
```
**Images → Social image** (1200×630: paste this URL, or upload the image file)
```
https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@34ee16b8bef634d184da3c7ce16eb67953a0e25b/media/og-landscaping-cleanups.jpg
```
Image alt text: `Front bed rebuilt in black mulch with boulders, clean curve along the walk`

**Links & tags → Canonical URL**
```
https://wreckandrefinelandscaping.com/landscaping-cleanups
```
**Schema markup**
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "name": "Landscaping & Cleanups",
      "serviceType": [
        "Spring and fall cleanups",
        "Mulch",
        "Bed edging",
        "Weeding",
        "Planting",
        "Shrub trimming",
        "Brush clearing"
      ],
      "description": "The yard you keep putting off. We clear it out, cut clean edges, lay fresh mulch and leave the beds looking finished, with every bag of debris hauled away.",
      "url": "https://wreckandrefinelandscaping.com/landscaping-cleanups",
      "image": "https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@34ee16b8bef634d184da3c7ce16eb67953a0e25b/media/og-landscaping-cleanups.jpg",
      "provider": {
        "@type": "HomeAndConstructionBusiness",
        "@id": "https://wreckandrefinelandscaping.com/#business",
        "name": "Wreck & Refine Landscape LLC",
        "url": "https://wreckandrefinelandscaping.com/",
        "telephone": "+1-585-727-5050",
        "logo": "https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@5332af89bdde4207363d926c59237849d350e982/media/emblem.webp",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Rochester",
          "addressRegion": "NY",
          "addressCountry": "US"
        },
        "areaServed": [
          {
            "@type": "City",
            "name": "Rochester, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Webster, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Penfield, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Fairport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Pittsford, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Brighton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Irondequoit, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Greece, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Henrietta, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Perinton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "East Rochester, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Gates, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Chili, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Spencerport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Hilton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Brockport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Honeoye Falls, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Mendon, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Rush, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Scottsville, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        ]
      },
      "areaServed": [
        {
          "@type": "City",
          "name": "Rochester, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Webster, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Penfield, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Fairport, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Pittsford, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Brighton, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Irondequoit, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Greece, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Henrietta, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Perinton, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "East Rochester, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Gates, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Chili, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Spencerport, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Hilton, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Brockport, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Honeoye Falls, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Mendon, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Rush, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Scottsville, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "AdministrativeArea",
          "name": "Monroe County, NY"
        }
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Landscaping & Cleanups",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Spring and fall cleanups",
              "description": "Leaves, sticks and winter debris cleared from beds and lawn, perennials cut back and everything hauled off the property."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Mulch",
              "description": "Beds weeded and edged first, then fresh mulch laid at an even depth so it looks right and holds moisture."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Bed edging",
              "description": "A crisp cut line between lawn and bed so mulch stays put and the whole yard reads clean from the street."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Weeding",
              "description": "Beds pulled clean, roots included, before anything new goes down."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Planting",
              "description": "Shrubs, perennials and flowers placed and planted where they will actually do well."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Shrub trimming",
              "description": "Overgrown shrubs and hedges shaped back to size and off the house, walks and windows."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Brush clearing",
              "description": "Vines, saplings and overgrowth cut out and hauled away to take back a corner of the property."
            }
          }
        ]
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://wreckandrefinelandscaping.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Services",
          "item": "https://wreckandrefinelandscaping.com/services"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Landscaping & Cleanups",
          "item": "https://wreckandrefinelandscaping.com/landscaping-cleanups"
        }
      ]
    }
  ]
}
```

---

## Tree Work  ·  page path `/tree-work`  ·  paste-in `tree-work.html`

**Content → Title** (57 characters)
```
Tree Removal & Trimming in Rochester, NY | Wreck & Refine
```
**Content → Description** (152 characters)
```
Tree removal, trimming, storm cleanup and stump grinding in Rochester, Webster, Irondequoit, Penfield and Greece, NY. Debris hauled off. (585) 727-5050.
```
**Keywords**
```
tree removal Rochester NY, tree trimming Rochester NY, tree service Rochester NY, stump grinding Rochester NY, storm damage cleanup Rochester NY, limb removal Monroe County, tree removal Webster NY, tree service Irondequoit NY, stump grinding Penfield NY, tree trimming Greece NY
```
**Images → Social image** (1200×630: paste this URL, or upload the image file)
```
https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@34ee16b8bef634d184da3c7ce16eb67953a0e25b/media/og-tree-work.jpg
```
Image alt text: `Bucket truck working on a tree removal at sundown`

**Links & tags → Canonical URL**
```
https://wreckandrefinelandscaping.com/tree-work
```
**Schema markup**
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "name": "Tree Work",
      "serviceType": [
        "Tree trimming and pruning",
        "Tree removal",
        "Storm damage cleanup",
        "Stump grinding",
        "Limb and brush haul-off"
      ],
      "description": "Limbs over the roof, trees that need to come down, a yard full of storm debris. We cut it back, take it down and haul every piece of it away.",
      "url": "https://wreckandrefinelandscaping.com/tree-work",
      "image": "https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@34ee16b8bef634d184da3c7ce16eb67953a0e25b/media/og-tree-work.jpg",
      "provider": {
        "@type": "HomeAndConstructionBusiness",
        "@id": "https://wreckandrefinelandscaping.com/#business",
        "name": "Wreck & Refine Landscape LLC",
        "url": "https://wreckandrefinelandscaping.com/",
        "telephone": "+1-585-727-5050",
        "logo": "https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@5332af89bdde4207363d926c59237849d350e982/media/emblem.webp",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Rochester",
          "addressRegion": "NY",
          "addressCountry": "US"
        },
        "areaServed": [
          {
            "@type": "City",
            "name": "Rochester, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Webster, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Penfield, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Fairport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Pittsford, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Brighton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Irondequoit, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Greece, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Henrietta, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Perinton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "East Rochester, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Gates, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Chili, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Spencerport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Hilton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Brockport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Honeoye Falls, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Mendon, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Rush, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Scottsville, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        ]
      },
      "areaServed": [
        {
          "@type": "City",
          "name": "Rochester, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Webster, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Penfield, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Fairport, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Pittsford, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Brighton, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Irondequoit, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Greece, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Henrietta, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Perinton, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "East Rochester, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Gates, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Chili, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Spencerport, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Hilton, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Brockport, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Honeoye Falls, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Mendon, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Rush, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Scottsville, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "AdministrativeArea",
          "name": "Monroe County, NY"
        }
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Tree Work",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Tree trimming and pruning",
              "description": "Limbs cut back off the house, roof, driveway and wires, and trees shaped so they grow in healthy."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Tree removal",
              "description": "Dead, damaged or unwanted trees taken down in sections and cleaned up."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Storm damage cleanup",
              "description": "Downed limbs and trees cleared after a storm so the property is usable again."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Stump grinding",
              "description": "Stumps ground below grade and the spot topsoiled so the lawn can fill back in."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Limb and brush haul-off",
              "description": "Piles of limbs, brush and yard waste loaded up and hauled away."
            }
          }
        ]
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://wreckandrefinelandscaping.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Services",
          "item": "https://wreckandrefinelandscaping.com/services"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Tree Work",
          "item": "https://wreckandrefinelandscaping.com/tree-work"
        }
      ]
    }
  ]
}
```

---

## Excavating, Drainage & Grading  ·  page path `/excavating-drainage-grading`  ·  paste-in `excavating-drainage-grading.html`

**Content → Title** (47 characters)
```
Excavating, Drainage & Grading in Rochester, NY
```
**Content → Description** (149 characters)
```
Excavating, grading, french drains, catch basins, topsoil and new lawns in Rochester, Webster, Penfield, Henrietta and Pittsford, NY. (585) 727-5050.
```
**Keywords**
```
excavating Rochester NY, excavation contractor Rochester NY, yard grading Rochester NY, french drain installation Rochester NY, yard drainage Rochester NY, catch basin installation Monroe County, sod installation Rochester NY, hydroseeding Rochester NY, topsoil Rochester NY, excavating Webster NY, yard grading Webster NY, french drain Penfield NY, drainage contractor Monroe County, skid steer work Rochester NY
```
**Images → Social image** (1200×630: paste this URL, or upload the image file)
```
https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@34ee16b8bef634d184da3c7ce16eb67953a0e25b/media/og-excavating-drainage-grading.jpg
```
Image alt text: `Renovated front lawn, thick and striped, in front of a split-level house`

**Links & tags → Canonical URL**
```
https://wreckandrefinelandscaping.com/excavating-drainage-grading
```
**Schema markup**
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "name": "Excavating, Drainage & Grading",
      "serviceType": [
        "Excavating",
        "Sod",
        "Hydroseeding",
        "Seed and straw",
        "Topsoil",
        "Grading",
        "French drains",
        "Catch basins"
      ],
      "description": "Machine work done right: digging out, cutting grade so water runs away from the house, drains where it pools, then topsoil and a lawn that lasts.",
      "url": "https://wreckandrefinelandscaping.com/excavating-drainage-grading",
      "image": "https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@34ee16b8bef634d184da3c7ce16eb67953a0e25b/media/og-excavating-drainage-grading.jpg",
      "provider": {
        "@type": "HomeAndConstructionBusiness",
        "@id": "https://wreckandrefinelandscaping.com/#business",
        "name": "Wreck & Refine Landscape LLC",
        "url": "https://wreckandrefinelandscaping.com/",
        "telephone": "+1-585-727-5050",
        "logo": "https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@5332af89bdde4207363d926c59237849d350e982/media/emblem.webp",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Rochester",
          "addressRegion": "NY",
          "addressCountry": "US"
        },
        "areaServed": [
          {
            "@type": "City",
            "name": "Rochester, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Webster, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Penfield, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Fairport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Pittsford, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Brighton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Irondequoit, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Greece, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Henrietta, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Perinton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "East Rochester, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Gates, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Chili, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Spencerport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Hilton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Brockport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Honeoye Falls, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Mendon, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Rush, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Scottsville, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        ]
      },
      "areaServed": [
        {
          "@type": "City",
          "name": "Rochester, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Webster, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Penfield, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Fairport, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Pittsford, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Brighton, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Irondequoit, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Greece, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Henrietta, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Perinton, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "East Rochester, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Gates, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Chili, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Spencerport, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Hilton, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Brockport, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Honeoye Falls, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Mendon, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Rush, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Scottsville, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "AdministrativeArea",
          "name": "Monroe County, NY"
        }
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Excavating, Drainage & Grading",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Excavating",
              "description": "Skid steer work: digging out old landscaping, beds, pads and trenches, and hauling the spoil away."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Sod",
              "description": "Ground cleared, graded and rolled, then sod laid tight for a finished lawn on day one."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Hydroseeding",
              "description": "Seed, mulch and fertilizer sprayed on together in one pass. Good value for larger areas."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Seed and straw",
              "description": "The straightforward way to fill bare and thin spots: soil prepped, seeded and covered with straw."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Topsoil",
              "description": "Topsoil brought in to fill low spots and build a proper base for new lawn or beds."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Grading",
              "description": "The ground reshaped so water runs away from the house instead of toward it."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "French drains",
              "description": "A gravel trench with perforated pipe that collects water from wet spots and carries it away."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Catch basins",
              "description": "Drain boxes set at low points to catch surface water and send it underground."
            }
          }
        ]
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://wreckandrefinelandscaping.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Services",
          "item": "https://wreckandrefinelandscaping.com/services"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Excavating, Drainage & Grading",
          "item": "https://wreckandrefinelandscaping.com/excavating-drainage-grading"
        }
      ]
    }
  ]
}
```

---

## Demolition, Debris & Junk Removal  ·  page path `/demolition-debris-junk-removal`  ·  paste-in `demolition-debris-junk-removal.html`

**Content → Title** (50 characters)
```
Demolition, Debris & Junk Removal in Rochester, NY
```
**Content → Description** (155 characters)
```
Shed, deck and fence demolition, debris and junk removal, lot clearing and landscape tear-outs in Rochester, Webster, Penfield and Greece, NY. Hauled away.
```
**Keywords**
```
junk removal Rochester NY, debris removal Rochester NY, shed demolition Rochester NY, deck removal Rochester NY, fence removal Rochester NY, yard debris removal Monroe County, storm debris cleanup Rochester NY, land clearing Rochester NY, lot clearing Monroe County, junk removal Webster NY, junk removal Penfield NY, debris removal Greece NY, landscape tear out Rochester NY
```
**Images → Social image** (1200×630: paste this URL, or upload the image file)
```
https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@34ee16b8bef634d184da3c7ce16eb67953a0e25b/media/og-demolition-debris-junk-removal.jpg
```
Image alt text: `Old shed crushed under storm-felled trees, waiting to be cut up and hauled off`

**Links & tags → Canonical URL**
```
https://wreckandrefinelandscaping.com/demolition-debris-junk-removal
```
**Schema markup**
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "name": "Demolition, Debris & Junk Removal",
      "serviceType": [
        "Shed, deck and fence demolition",
        "Debris removal",
        "Junk removal",
        "Land and lot clearing",
        "Landscape tear-outs"
      ],
      "description": "The wreck part. Old sheds, decks and fences torn down, storm debris and brush piles cleared, junk loaded up, and all of it hauled away so the property can start over.",
      "url": "https://wreckandrefinelandscaping.com/demolition-debris-junk-removal",
      "image": "https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@34ee16b8bef634d184da3c7ce16eb67953a0e25b/media/og-demolition-debris-junk-removal.jpg",
      "provider": {
        "@type": "HomeAndConstructionBusiness",
        "@id": "https://wreckandrefinelandscaping.com/#business",
        "name": "Wreck & Refine Landscape LLC",
        "url": "https://wreckandrefinelandscaping.com/",
        "telephone": "+1-585-727-5050",
        "logo": "https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@5332af89bdde4207363d926c59237849d350e982/media/emblem.webp",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Rochester",
          "addressRegion": "NY",
          "addressCountry": "US"
        },
        "areaServed": [
          {
            "@type": "City",
            "name": "Rochester, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Webster, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Penfield, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Fairport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Pittsford, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Brighton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Irondequoit, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Greece, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Henrietta, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Perinton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "East Rochester, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Gates, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Chili, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Spencerport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Hilton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Brockport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Honeoye Falls, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Mendon, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Rush, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Scottsville, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        ]
      },
      "areaServed": [
        {
          "@type": "City",
          "name": "Rochester, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Webster, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Penfield, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Fairport, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Pittsford, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Brighton, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Irondequoit, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Greece, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Henrietta, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Perinton, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "East Rochester, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Gates, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Chili, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Spencerport, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Hilton, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Brockport, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Honeoye Falls, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Mendon, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Rush, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Scottsville, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "AdministrativeArea",
          "name": "Monroe County, NY"
        }
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Demolition, Debris & Junk Removal",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Shed, deck and fence demolition",
              "description": "Old sheds, decks, fences and playsets taken apart, loaded up and hauled off."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Debris removal",
              "description": "Storm debris, brush piles, yard waste and construction leftovers cleared off the property."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Junk removal",
              "description": "Old furniture, appliances and clutter cleared out of garages, basements, sheds and yards."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Land and lot clearing",
              "description": "Overgrown lots and wooded edges cleared of brush, small trees and debris."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Landscape tear-outs",
              "description": "Tired beds, shrubs, stone, timbers and old walks ripped out so the yard can be rebuilt."
            }
          }
        ]
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://wreckandrefinelandscaping.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Services",
          "item": "https://wreckandrefinelandscaping.com/services"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Demolition, Debris & Junk Removal",
          "item": "https://wreckandrefinelandscaping.com/demolition-debris-junk-removal"
        }
      ]
    }
  ]
}
```

---

## Patios, Pavers & Retaining Walls  ·  page path `/patios-pavers-retaining-walls`  ·  paste-in `patios-pavers-retaining-walls.html`

**Content → Title** (47 characters)
```
Paver Patios & Retaining Walls in Rochester, NY
```
**Content → Description** (145 characters)
```
Paver patios, walkways, flagstone steps and retaining walls in Rochester, Webster, Fairport, Pittsford and Brighton, NY. Full landscape rebuilds.
```
**Keywords**
```
paver patio Rochester NY, retaining wall contractor Rochester NY, paver walkway Rochester NY, flagstone steps Rochester NY, hardscaping Rochester NY, polymeric sand Monroe County, paver patio Webster NY, retaining wall Fairport NY, paver walkway Pittsford NY, landscape rebuild Webster NY, hardscaping Brighton NY
```
**Images → Social image** (1200×630: paste this URL, or upload the image file)
```
https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@34ee16b8bef634d184da3c7ce16eb67953a0e25b/media/og-patios-pavers-retaining-walls.jpg
```
Image alt text: `Paver walk curving between block seat walls to the front steps of a stone house`

**Links & tags → Canonical URL**
```
https://wreckandrefinelandscaping.com/patios-pavers-retaining-walls
```
**Schema markup**
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "name": "Patios, Pavers & Retaining Walls",
      "serviceType": [
        "Paver patios and walkways",
        "Flagstone steps",
        "Retaining walls",
        "Polymeric sand"
      ],
      "description": "Hardscape done in the right order: dig out, build and compact the base, then lay it straight. A patio or wall is only as good as what is under it.",
      "url": "https://wreckandrefinelandscaping.com/patios-pavers-retaining-walls",
      "image": "https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@34ee16b8bef634d184da3c7ce16eb67953a0e25b/media/og-patios-pavers-retaining-walls.jpg",
      "provider": {
        "@type": "HomeAndConstructionBusiness",
        "@id": "https://wreckandrefinelandscaping.com/#business",
        "name": "Wreck & Refine Landscape LLC",
        "url": "https://wreckandrefinelandscaping.com/",
        "telephone": "+1-585-727-5050",
        "logo": "https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@5332af89bdde4207363d926c59237849d350e982/media/emblem.webp",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Rochester",
          "addressRegion": "NY",
          "addressCountry": "US"
        },
        "areaServed": [
          {
            "@type": "City",
            "name": "Rochester, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Webster, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Penfield, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Fairport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Pittsford, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Brighton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Irondequoit, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Greece, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Henrietta, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Perinton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "East Rochester, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Gates, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Chili, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Spencerport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Hilton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Brockport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Honeoye Falls, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Mendon, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Rush, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Scottsville, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        ]
      },
      "areaServed": [
        {
          "@type": "City",
          "name": "Rochester, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Webster, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Penfield, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Fairport, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Pittsford, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Brighton, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Irondequoit, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Greece, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Henrietta, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Perinton, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "East Rochester, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Gates, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Chili, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Spencerport, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Hilton, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Brockport, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Honeoye Falls, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Mendon, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Rush, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Scottsville, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "AdministrativeArea",
          "name": "Monroe County, NY"
        }
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Patios, Pavers & Retaining Walls",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Paver patios and walkways",
              "description": "Excavated, base built and compacted, pavers laid to line and locked in with edging."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Flagstone steps",
              "description": "Natural stone steps set solid so a slope is easy and safe to walk."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Retaining walls",
              "description": "Block or stone walls that hold back soil and turn a slope into usable flat ground."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Polymeric sand",
              "description": "Joint sand that hardens in place to lock pavers and keep weeds out. Also used to refresh an older patio."
            }
          }
        ]
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://wreckandrefinelandscaping.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Services",
          "item": "https://wreckandrefinelandscaping.com/services"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Patios, Pavers & Retaining Walls",
          "item": "https://wreckandrefinelandscaping.com/patios-pavers-retaining-walls"
        }
      ]
    }
  ]
}
```

---

## Concrete & Stone Driveways  ·  page path `/concrete-stone-driveways`  ·  paste-in `concrete-stone-driveways.html`

**Content → Title** (52 characters)
```
Concrete Driveways in Rochester, NY | Wreck & Refine
```
**Content → Description** (141 characters)
```
Concrete driveways, sidewalks, slabs, gravel drives and stone pads in Rochester, Webster, Penfield, Greece and Henrietta, NY. (585) 727-5050.
```
**Keywords**
```
concrete driveway Rochester NY, concrete contractor Rochester NY, gravel driveway Rochester NY, concrete sidewalk Rochester NY, concrete slab Monroe County, stone driveway Rochester NY, concrete driveway Webster NY, driveway contractor Penfield NY, gravel driveway Greece NY
```
**Images → Social image** (1200×630: paste this URL, or upload the image file)
```
https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@34ee16b8bef634d184da3c7ce16eb67953a0e25b/media/og-concrete-stone-driveways.jpg
```
Image alt text: `New concrete driveway with a decorative border at a new-build house`

**Links & tags → Canonical URL**
```
https://wreckandrefinelandscaping.com/concrete-stone-driveways
```
**Schema markup**
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "name": "Concrete & Stone Driveways",
      "serviceType": [
        "Concrete driveways",
        "Sidewalks and slabs",
        "Gravel driveways",
        "Stone pads"
      ],
      "description": "Driveways, walks and pads built on a base that is compacted properly, so they stay flat and drain the way they should.",
      "url": "https://wreckandrefinelandscaping.com/concrete-stone-driveways",
      "image": "https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@34ee16b8bef634d184da3c7ce16eb67953a0e25b/media/og-concrete-stone-driveways.jpg",
      "provider": {
        "@type": "HomeAndConstructionBusiness",
        "@id": "https://wreckandrefinelandscaping.com/#business",
        "name": "Wreck & Refine Landscape LLC",
        "url": "https://wreckandrefinelandscaping.com/",
        "telephone": "+1-585-727-5050",
        "logo": "https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@5332af89bdde4207363d926c59237849d350e982/media/emblem.webp",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Rochester",
          "addressRegion": "NY",
          "addressCountry": "US"
        },
        "areaServed": [
          {
            "@type": "City",
            "name": "Rochester, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Webster, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Penfield, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Fairport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Pittsford, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Brighton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Irondequoit, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Greece, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Henrietta, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Perinton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "East Rochester, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Gates, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Chili, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Spencerport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Hilton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Brockport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Honeoye Falls, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Mendon, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Rush, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Scottsville, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        ]
      },
      "areaServed": [
        {
          "@type": "City",
          "name": "Rochester, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Webster, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Penfield, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Fairport, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Pittsford, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Brighton, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Irondequoit, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Greece, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Henrietta, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Perinton, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "East Rochester, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Gates, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Chili, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Spencerport, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Hilton, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Brockport, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Honeoye Falls, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Mendon, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Rush, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Scottsville, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "AdministrativeArea",
          "name": "Monroe County, NY"
        }
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Concrete & Stone Driveways",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Concrete driveways",
              "description": "Formed, poured and finished on a compacted stone base."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Sidewalks and slabs",
              "description": "Front walks, side paths and pads for sheds, grills and equipment."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Gravel driveways",
              "description": "New gravel drives, or a worn one regraded and topped up so it sheds water again."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Stone pads",
              "description": "Compacted stone bases for sheds, hot tubs, trailers and extra parking."
            }
          }
        ]
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://wreckandrefinelandscaping.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Services",
          "item": "https://wreckandrefinelandscaping.com/services"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Concrete & Stone Driveways",
          "item": "https://wreckandrefinelandscaping.com/concrete-stone-driveways"
        }
      ]
    }
  ]
}
```

---

## Property Maintenance  ·  page path `/property-maintenance`  ·  paste-in `property-maintenance.html`

**Content → Title** (48 characters)
```
Power Washing & Gutter Cleaning in Rochester, NY
```
**Content → Description** (139 characters)
```
Power washing for siding, decks, walks, patios and fences, plus gutter cleanouts, in Rochester, Webster, Penfield, Fairport and Greece, NY.
```
**Keywords**
```
power washing Rochester NY, pressure washing Rochester NY, gutter cleaning Rochester NY, deck washing Rochester NY, paver cleaning Rochester NY, house washing Monroe County, power washing Webster NY, pressure washing Penfield NY, gutter cleaning Fairport NY
```
**Images → Social image** (1200×630: paste this URL, or upload the image file)
```
https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@34ee16b8bef634d184da3c7ce16eb67953a0e25b/media/og-property-maintenance.jpg
```
Image alt text: `Power washer writing I am dirty into a grimy concrete walk`

**Links & tags → Canonical URL**
```
https://wreckandrefinelandscaping.com/property-maintenance
```
**Schema markup**
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "name": "Property Maintenance",
      "serviceType": [
        "Power washing",
        "Gutter cleanouts"
      ],
      "description": "The jobs that keep a property looking cared for between the big projects, handled by the same crew that does the landscaping.",
      "url": "https://wreckandrefinelandscaping.com/property-maintenance",
      "image": "https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@34ee16b8bef634d184da3c7ce16eb67953a0e25b/media/og-property-maintenance.jpg",
      "provider": {
        "@type": "HomeAndConstructionBusiness",
        "@id": "https://wreckandrefinelandscaping.com/#business",
        "name": "Wreck & Refine Landscape LLC",
        "url": "https://wreckandrefinelandscaping.com/",
        "telephone": "+1-585-727-5050",
        "logo": "https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@5332af89bdde4207363d926c59237849d350e982/media/emblem.webp",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Rochester",
          "addressRegion": "NY",
          "addressCountry": "US"
        },
        "areaServed": [
          {
            "@type": "City",
            "name": "Rochester, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Webster, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Penfield, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Fairport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Pittsford, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Brighton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Irondequoit, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Greece, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Henrietta, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Perinton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "East Rochester, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Gates, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Chili, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Spencerport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Hilton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Brockport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Honeoye Falls, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Mendon, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Rush, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Scottsville, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        ]
      },
      "areaServed": [
        {
          "@type": "City",
          "name": "Rochester, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Webster, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Penfield, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Fairport, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Pittsford, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Brighton, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Irondequoit, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Greece, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Henrietta, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Perinton, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "East Rochester, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Gates, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Chili, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Spencerport, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Hilton, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Brockport, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Honeoye Falls, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Mendon, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Rush, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Scottsville, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "AdministrativeArea",
          "name": "Monroe County, NY"
        }
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Property Maintenance",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Power washing",
              "description": "Siding, decks, walks, patios and fences washed back to clean."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Gutter cleanouts",
              "description": "Gutters and downspouts cleared out so water goes where it should."
            }
          }
        ]
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://wreckandrefinelandscaping.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Services",
          "item": "https://wreckandrefinelandscaping.com/services"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Property Maintenance",
          "item": "https://wreckandrefinelandscaping.com/property-maintenance"
        }
      ]
    }
  ]
}
```

---

## Snow Plowing  ·  page path `/snow-plowing`  ·  paste-in `snow-plowing.html`

**Content → Title** (46 characters)
```
Snow Plowing in Rochester, NY | Wreck & Refine
```
**Content → Description** (143 characters)
```
Residential and commercial snow plowing in Rochester, Webster, Penfield, Irondequoit and Greece, NY. Seasonal or per trip. Call (585) 727-5050.
```
**Keywords**
```
snow plowing Rochester NY, snow removal Rochester NY, commercial snow plowing Rochester NY, residential snow plowing Monroe County, driveway plowing Rochester NY, seasonal snow plowing contract Rochester, snow plowing Webster NY, snow removal Penfield NY, snow plowing Irondequoit NY, snow plowing Greece NY
```
**Images → Social image** (1200×630: paste this URL, or upload the image file)
```
https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@5332af89bdde4207363d926c59237849d350e982/media/og-snow-plowing.jpg
```
Image alt text: `Black pickup with a red Western plow pushing fresh snow off a driveway`

**Links & tags → Canonical URL**
```
https://wreckandrefinelandscaping.com/snow-plowing
```
**Schema markup**
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "name": "Snow Plowing",
      "serviceType": [
        "Seasonal plowing",
        "Per-trip plowing",
        "Shoveling add-ons"
      ],
      "description": "Rochester winters, handled. Get on the route for the season or call us per trip, for homes and commercial lots.",
      "url": "https://wreckandrefinelandscaping.com/snow-plowing",
      "image": "https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@5332af89bdde4207363d926c59237849d350e982/media/og-snow-plowing.jpg",
      "provider": {
        "@type": "HomeAndConstructionBusiness",
        "@id": "https://wreckandrefinelandscaping.com/#business",
        "name": "Wreck & Refine Landscape LLC",
        "url": "https://wreckandrefinelandscaping.com/",
        "telephone": "+1-585-727-5050",
        "logo": "https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@5332af89bdde4207363d926c59237849d350e982/media/emblem.webp",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Rochester",
          "addressRegion": "NY",
          "addressCountry": "US"
        },
        "areaServed": [
          {
            "@type": "City",
            "name": "Rochester, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Webster, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Penfield, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Fairport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Pittsford, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Brighton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Irondequoit, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Greece, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Henrietta, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Perinton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "East Rochester, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Gates, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Chili, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Spencerport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Hilton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Brockport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Honeoye Falls, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Mendon, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Rush, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Scottsville, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        ]
      },
      "areaServed": [
        {
          "@type": "City",
          "name": "Rochester, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Webster, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Penfield, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Fairport, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Pittsford, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Brighton, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Irondequoit, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Greece, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Henrietta, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Perinton, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "East Rochester, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Gates, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Chili, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Spencerport, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Hilton, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Brockport, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Honeoye Falls, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Mendon, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Rush, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "City",
          "name": "Scottsville, NY",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        },
        {
          "@type": "AdministrativeArea",
          "name": "Monroe County, NY"
        }
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Snow Plowing",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Seasonal plowing",
              "description": "On the route all winter. Driveways and lots cleared after every qualifying snowfall."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Per-trip plowing",
              "description": "No season commitment: call us when you need a plow and pay per trip."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Shoveling add-ons",
              "description": "Walks, steps and entries cleared by hand along with the plow."
            }
          }
        ]
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://wreckandrefinelandscaping.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Services",
          "item": "https://wreckandrefinelandscaping.com/services"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Snow Plowing",
          "item": "https://wreckandrefinelandscaping.com/snow-plowing"
        }
      ]
    }
  ]
}
```

---

## Projects & Gallery  ·  page path `/projects`  ·  paste-in `projects.html`

**Content → Title** (49 characters)
```
Landscaping Before & After Photos | Rochester, NY
```
**Content → Description** (149 characters)
```
Before and after photos from Wreck & Refine jobs around Rochester and Monroe County: landscape rebuilds, cleanups, mulch, tree work, lawns and walls.
```
**Keywords**
```
landscaping before and after Rochester NY, landscaping projects Rochester NY, paver walkway photos, yard cleanup before and after, Wreck & Refine projects, landscape rebuild before and after, Webster NY landscaping projects
```
**Images → Social image** (1200×630: paste this URL, or upload the image file)
```
https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@34ee16b8bef634d184da3c7ce16eb67953a0e25b/media/og-projects.jpg
```
Image alt text: `Finished paver walkway at a Rochester, NY home`

**Links & tags → Canonical URL**
```
https://wreckandrefinelandscaping.com/projects
```
**Schema markup**
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "name": "Landscaping Before & After Photos | Rochester, NY",
      "description": "Before and after photos from Wreck & Refine jobs around Rochester and Monroe County: landscape rebuilds, cleanups, mulch, tree work, lawns and walls.",
      "url": "https://wreckandrefinelandscaping.com/projects",
      "about": {
        "@type": "HomeAndConstructionBusiness",
        "@id": "https://wreckandrefinelandscaping.com/#business",
        "name": "Wreck & Refine Landscape LLC",
        "url": "https://wreckandrefinelandscaping.com/",
        "telephone": "+1-585-727-5050",
        "logo": "https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@5332af89bdde4207363d926c59237849d350e982/media/emblem.webp",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Rochester",
          "addressRegion": "NY",
          "addressCountry": "US"
        },
        "areaServed": [
          {
            "@type": "City",
            "name": "Rochester, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Webster, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Penfield, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Fairport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Pittsford, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Brighton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Irondequoit, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Greece, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Henrietta, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Perinton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "East Rochester, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Gates, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Chili, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Spencerport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Hilton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Brockport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Honeoye Falls, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Mendon, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Rush, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Scottsville, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        ]
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://wreckandrefinelandscaping.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Projects & Gallery",
          "item": "https://wreckandrefinelandscaping.com/projects"
        }
      ]
    }
  ]
}
```

---

## Request an Estimate  ·  page path `/estimate`  ·  paste-in `estimate.html`

**Content → Title** (60 characters)
```
Get a Landscaping Estimate in Rochester, NY | Wreck & Refine
```
**Content → Description** (150 characters)
```
Free landscaping estimate in Rochester, Webster, Penfield, Fairport, Pittsford and across Monroe County. Tree work, patios, driveways and plowing too.
```
**Keywords**
```
landscaping estimate Rochester NY, landscaping quote Rochester NY, hardscape estimate Monroe County, snow plowing quote Rochester NY
```
**Images → Social image** (1200×630: paste this URL, or upload the image file)
```
https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@34ee16b8bef634d184da3c7ce16eb67953a0e25b/media/og-estimate.jpg
```
Image alt text: `New concrete driveway poured by Wreck & Refine`

**Links & tags → Canonical URL**
```
https://wreckandrefinelandscaping.com/estimate
```
**Schema markup**
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "name": "Get a Landscaping Estimate in Rochester, NY | Wreck & Refine",
      "description": "Free landscaping estimate in Rochester, Webster, Penfield, Fairport, Pittsford and across Monroe County. Tree work, patios, driveways and plowing too.",
      "url": "https://wreckandrefinelandscaping.com/estimate",
      "about": {
        "@type": "HomeAndConstructionBusiness",
        "@id": "https://wreckandrefinelandscaping.com/#business",
        "name": "Wreck & Refine Landscape LLC",
        "url": "https://wreckandrefinelandscaping.com/",
        "telephone": "+1-585-727-5050",
        "logo": "https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@5332af89bdde4207363d926c59237849d350e982/media/emblem.webp",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Rochester",
          "addressRegion": "NY",
          "addressCountry": "US"
        },
        "areaServed": [
          {
            "@type": "City",
            "name": "Rochester, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Webster, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Penfield, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Fairport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Pittsford, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Brighton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Irondequoit, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Greece, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Henrietta, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Perinton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "East Rochester, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Gates, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Chili, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Spencerport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Hilton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Brockport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Honeoye Falls, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Mendon, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Rush, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Scottsville, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        ]
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://wreckandrefinelandscaping.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Request an estimate",
          "item": "https://wreckandrefinelandscaping.com/estimate"
        }
      ]
    }
  ]
}
```

---

## Contact  ·  page path `/contact`  ·  paste-in `contact.html`

**Content → Title** (59 characters)
```
Contact Wreck & Refine Landscape | Rochester, NY Landscaper
```
**Content → Description** (151 characters)
```
Call, text or email Wreck & Refine, (585) 727-5050. Owner-operated landscaping for Rochester, Webster, Penfield, Fairport, Pittsford and Monroe County.
```
**Keywords**
```
Wreck & Refine Landscape, Wreck and Refine Landscaping, landscaper near me Rochester NY, contact landscaper Rochester NY, landscaper Webster NY, landscaping company Penfield NY, landscaper Fairport NY
```
**Images → Social image** (1200×630: paste this URL, or upload the image file)
```
https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@34ee16b8bef634d184da3c7ce16eb67953a0e25b/media/og-contact.jpg
```
Image alt text: `Wreck & Refine bucket truck at sundown`

**Links & tags → Canonical URL**
```
https://wreckandrefinelandscaping.com/contact
```
**Schema markup**
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "name": "Contact Wreck & Refine Landscape | Rochester, NY Landscaper",
      "description": "Call, text or email Wreck & Refine, (585) 727-5050. Owner-operated landscaping for Rochester, Webster, Penfield, Fairport, Pittsford and Monroe County.",
      "url": "https://wreckandrefinelandscaping.com/contact",
      "about": {
        "@type": "HomeAndConstructionBusiness",
        "@id": "https://wreckandrefinelandscaping.com/#business",
        "name": "Wreck & Refine Landscape LLC",
        "url": "https://wreckandrefinelandscaping.com/",
        "telephone": "+1-585-727-5050",
        "logo": "https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@5332af89bdde4207363d926c59237849d350e982/media/emblem.webp",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Rochester",
          "addressRegion": "NY",
          "addressCountry": "US"
        },
        "areaServed": [
          {
            "@type": "City",
            "name": "Rochester, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Webster, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Penfield, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Fairport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Pittsford, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Brighton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Irondequoit, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Greece, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Henrietta, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Perinton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "East Rochester, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Gates, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Chili, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Spencerport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Hilton, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Brockport, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Honeoye Falls, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Mendon, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Rush, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "City",
            "name": "Scottsville, NY",
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Monroe County, NY"
            }
          },
          {
            "@type": "AdministrativeArea",
            "name": "Monroe County, NY"
          }
        ]
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://wreckandrefinelandscaping.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Contact",
          "item": "https://wreckandrefinelandscaping.com/contact"
        }
      ]
    }
  ]
}
```

