# Qirat — gold jewellery demo storefront

Static site (HTML/CSS/JS, no build step). English + Arabic (RTL).

Open `index.html` in a browser, or host the folder on any static host (GitHub Pages, Netlify).

- `index.html` home · `shop.html` catalogue · `product.html?id=QRT-009` piece · `authenticity.html` verify a piece · `admin.html` demo dashboard
- `js/data.js` default shop details, gold rates, showrooms and the 20 pieces
- `js/app.js` all page logic, translations (`T.en` / `T.ar`) and the WhatsApp reservation message
- `css/qirat.css` the design
- Admin edits are stored in the browser (localStorage) and override `data.js`. Use Export JSON in the admin to back up.

## White-labelling for a new shop
1. Edit `QIRAT_DEFAULTS.shop` and `branches` in `js/data.js` (name, WhatsApp number `2011…`, phone, showrooms).
2. Replace the photos in `assets/` and update the `imgs` entries.
3. Set today's rates in `admin.html` (or `prices` in `data.js`).

Photos are from Pexels (free licence). Weights, making charges, hallmark and invoice numbers are demo values.
"# qirat" 
