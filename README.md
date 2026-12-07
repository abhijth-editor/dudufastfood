# Dudu Street Food website

A simple restaurant website: menu with prices, food photos, gallery, opening hours and contact details. Plain HTML, CSS and JavaScript. No payments, no sign-in, no ordering, no server and no database.

```
index.html          the website
css/style.css       styling
js/config.js        phone, email, hours, menu, photos: edit this file
js/script.js        behaviour (menu filters and search, gallery, navigation)
assets/             logo, icons and food photos
404.html, robots.txt, netlify.toml
```

## Put it online with Netlify (about 2 minutes)
1. Unzip `dudu-food.zip`.
2. Go to https://app.netlify.com/drop and drag the unzipped `dudu-food` folder onto the page.
3. Netlify gives you a live address. You can change the name or add your own domain in the Netlify site settings.
To update the site later, drag the updated folder onto the same site (Deploys, then drag and drop).

## Change things: `js/config.js`
- `phoneDisplay`: the number shown on the site and dialled by the "Call now" buttons.
- `email`, `hours`, `whatsappNumber` (for the "Chat on WhatsApp" button; leave `""` to hide it), `mapsUrl` (paste your Google Maps share link so "Get directions" opens your exact shop).
- `menu`: each dish has `name`, `price`, `group` (rice, noodles, starters), `category` (veg or nonveg), `description` and `image`. Copy a block to add a dish.
- Photos: put image files in `assets/images/` (WebP or JPG, about 1200 px wide) and use their names in `config.js`. A dish without a photo shows an illustrated plate.

## Notes
- Several food photos were supplied by the owner and may belong to other people (food blogs, videos). Before the site goes public, make sure you have the right to use each one, or replace them with your own photos.
- Prices are copied from the menu board. Change them in `js/config.js` whenever they change.
- The logo is in `assets/logo/logo.png`.
