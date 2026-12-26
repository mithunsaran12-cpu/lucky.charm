# Lucky Charm – showcase website

Open `index.html` to view the site (or upload the whole folder to any web host – no build step needed).
Brand pink sampled from your logo: **#ED0278** (set once in `css/style.css`).

## Things you will edit most
| What | Where |
|---|---|
| Change a price / product text / add a product or limited edition | `js/products.js` |
| Phone number, Instagram ID, stats, team, investors, gallery photos | `js/config.js` |
| Replace a photo | overwrite the file in `assets/images/...` (keep the same name), or change its path in `js/products.js` |
| Customization charge (+₹100) | `customizationCharge` in `js/config.js` |

Prices are written in ONE place (`js/products.js`) and every card, popup and page reads from it.

## Add a product
Copy a block in `LC_PRODUCTS`, give it a new unique `id`, a `category`, `name`, `price`, `description` and `images`.

## Add a limited edition (bracelet or chain)
Add a product with `category: "limited"` – it appears automatically on `limited-editions.html`.

## Add a category
1. Add it to `LC_CATEGORIES` in `js/products.js`.
2. Copy `glass-bead-bracelets.html`, rename it, and change `data-category="..."` to your new category id.

## Instagram enquiry
"Message Us on Instagram" opens the profile (app on phones, browser on computers) and copies a ready-made
message containing the product name. Instagram does not allow websites to pre-fill or send messages, so the
customer taps Message, pastes and sends it themselves.
