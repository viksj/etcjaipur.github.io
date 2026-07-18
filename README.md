# ETC Rooftop Restaurant & Cafe Website

Production-ready static website for ETC Rooftop Restaurant & Cafe in Murlipura, Jaipur. Built with semantic HTML5, CSS3, and vanilla JavaScript only.

## File Structure

- `index.html` - homepage with hero, quick info, menu preview, gallery, reviews, map, and enquiry form
- `menu.html` - searchable and filterable editable menu layout
- `about.html` - brand story and verified-location content
- `gallery.html` - filterable gallery with accessible lightbox
- `reviews.html` - Google rating summary and profile links
- `contact.html` - contact details, map, FAQ, and WhatsApp enquiry form
- `privacy-policy.html` - honest static-site privacy policy
- `404.html` - custom not-found page
- `css/` - global styling, components, responsive rules
- `js/` - business configuration, data arrays, UI behavior, forms, schema
- `assets/images/` - generated local placeholder assets
- `robots.txt`, `sitemap.xml`, `favicon.svg` - SEO support

## Run Locally

Open `index.html` directly in a browser, or run a basic static server from this folder:

```powershell
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Deploy

Upload all files and folders to any static host. After deployment, replace every `https://example.com` placeholder in HTML metadata, `js/business-config.js`, `robots.txt`, and `sitemap.xml` with the final domain.

## Update Business Information

Edit `js/business-config.js`:

- `name`, `shortName`, `category`
- `phoneDisplay`, `phoneLink`
- `whatsappNumber`
- `address`
- `googleBusinessUrl`
- `rating`, `reviewCount`
- `openingHours`
- `socialLinks`
- `siteUrl`
- `mapEmbedUrl`

The rating and review count are owner-supplied and should be kept current. The site displays a note that review count may change over time.

## Update Phone and WhatsApp

Use Indian international format:

- Visible phone: `phoneDisplay`
- Click-to-call: `phoneLink`
- WhatsApp: `whatsappNumber`

Current WhatsApp number is `919571010222`.

## Update Opening Hours

Opening hours were not verified in this environment. Add verified hours to `BUSINESS.openingHours`, update visible page copy, and add schema `openingHoursSpecification` only after verification.

## Add or Remove Menu Items

Edit `js/menu.js`. Replace placeholder entries in `MENU_ITEMS` with verified menu data. Only add prices, vegetarian markers, bestseller badges, or dietary labels when verified.

## Replace Images and Video

Current images are generated local placeholders:

- `assets/images/etc-rooftop-evening-hero.png`
- `assets/images/vegetarian-indian-dining-spread.png`
- `assets/images/cafe-beverages-mocktails-dessert.png`
- `assets/images/warm-restaurant-cafe-seating.png`

Replace them with original restaurant photography when available. Keep descriptive filenames, meaningful alt text, fixed dimensions, and lazy loading. Convert to WebP/AVIF during deployment if your tooling supports it.

## Add Genuine Reviews

No genuine review excerpts were accessible from this environment. Add review cards only after verifying public display name, rating, short excerpt, date, and Google profile link. Do not fabricate testimonials.

## Update Google Maps

Update `BUSINESS.googleBusinessUrl` for directions/profile links. Update `BUSINESS.mapEmbedUrl` if the address or embed changes. The current embed uses a query URL and does not require an API key.

## Add Social Links

Add verified links to `BUSINESS.socialLinks` and then add visible footer or social sections. Do not invent Instagram or other handles.

## Custom Domain

After the domain is connected, update:

- `<link rel="canonical">` on every HTML page
- Open Graph image URLs
- `BUSINESS.siteUrl`
- `robots.txt`
- `sitemap.xml`

## Basic Validation Checks

- Open every page and test navigation links.
- Test click-to-call links.
- Test WhatsApp enquiry validation and message generation.
- Test menu search and category filters.
- Test gallery filters and lightbox keyboard controls.
- Check mobile widths from 320px upward for horizontal overflow.
- Validate generated JSON-LD with Google's Rich Results Test or Schema.org validator.
- Confirm no unverified claims were introduced.

## Unverified Placeholders

- Opening hours
- Menu items, prices, dietary markers, bestseller badges
- Genuine review excerpts, reviewer names, review dates
- Star distribution and review themes
- Facilities, amenities, services, delivery, parking, Wi-Fi, events, live music
- Social media links
- Geo coordinates
- Final domain/canonical URLs
- WebP/AVIF conversion, if required by deployment workflow
