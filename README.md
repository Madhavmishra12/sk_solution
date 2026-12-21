# SR Solutions website

Plain HTML, CSS and JavaScript. There is no build step: edit a file, upload it, done.
Open `index.html` in a browser to preview.

## Before going live

1. **Domain:** find `https://madhavmishra12.github.io/sk_solution` in all `.html` files, `sitemap.xml` and `robots.txt`, and replace it with the real domain.
2. **Photos:** the site uses free stock photos (Unsplash, commercial use allowed). Replace them with real SR Solutions product photos when you have them, starting with Wooden Trophies.
3. **Client logos and testimonials** are hidden on `index.html` until you have real ones. Search for `HIDDEN PLACEHOLDER`, fill them in, then delete the word `hidden`.

## Files

| File | What it is |
|---|---|
| `index.html` | Home |
| `about.html` | About, mission, vision, commitment |
| `services.html` | The 4 services |
| `products.html` | 22 filterable category cards and the photo gallery |
| `contact.html` | Contact details and enquiry form |
| `style.css` | All styles. Colours are at the top |
| `script.js` | Menu, product filter, gallery pop-up, sliders, brand preview, enquiry form |
| `sitemap.xml`, `robots.txt` | For search engines |
| `images/logo.svg`, `images/logo-white.svg` | Logo for the header, and for the dark footer |
| `images/favicon.svg`, `favicon.png`, `apple-touch-icon.png` | Browser tab and phone icons |
| `images/og-image.jpg` | Preview shown when a link is shared (1200 x 630) |
| `vendor/` | Swiper 11, the free (MIT) slider used on the home page |
| `images/hero/` | 4 home slideshow photos, each with a `-mobile` version for phones |
| `images/banners/` | Photo at the top of each inner page, and `cta.jpg` near the bottom |
| `images/services/` | 4 service photos |
| `images/products/` | 22 category photos, e.g. `caps.jpg` |
| `images/gallery/` | Gallery photos, e.g. `caps-1.jpg`, `caps-2.jpg` |
| `images/occasions/` | 6 "Shop by occasion" photos |
| `images/preview/` | 4 blank products for "See your brand on it" |
| `images/about/` | 2 photos used on Home and About |
| `images/clients/` | 6 client logos (section hidden for now) |
| `images/PHOTO-SOURCES.txt` | Where each stock photo came from |

## Replacing images

Save the new photo with **the same file name** in the same folder. No code change is needed.

| Folder | Size (JPG) |
|---|---|
| `products`, `gallery` | 1000 x 750 px |
| `services` | 900 x 1125 px |
| `occasions` | 800 x 1000 px |
| `hero` | 2400 x 1400 px, and 900 x 1300 for `-mobile` |
| `banners` | 2200 x 900 px (`cta.jpg` and `commitment.jpg` 2200 x 1000) |
| `clients` | 320 x 140 px PNG |

- Keep each photo under about 300 KB (squoosh.app is a free compressor).
- Captions and `alt` text are in the HTML next to each image. Update them if the photo shows something different.
- To add a gallery photo, copy one `<li>...</li>` in that category in `products.html` and change the file name and caption.
- If you replace a `preview` photo, the logo position is the `left`, `top` and `width` on the `stamp` next to it in `index.html`.

## The logo

`logo.svg` (slate, for white backgrounds) and `logo-white.svg` (for dark backgrounds) were traced from a screenshot of the client's logo.
If the client has the original vector file, save it over these two with the same names.
The browser tab icon (`favicon.svg`, `favicon.png`, `apple-touch-icon.png`) uses a bolder version of the SR mark so it stays readable when tiny.
`mark-white-soft.svg` is the faint logo pattern behind "Shop by budget".

## Changing text, phone or email

- The header and footer are repeated in all 5 HTML files, so change them in each.
- Phone and email: search all HTML files for `919217976077`, `92179 76077` and `srsolutions160@gmail.com`, then update the two values at the top of `script.js`.

## Uploading to hosting

1. Log in to the hosting control panel (cPanel, hPanel or similar) and open **File Manager**.
2. Open `public_html`.
3. Upload everything in this folder, keeping the `images` and `vendor` folders as they are. A ZIP is quickest: upload, then Extract. `index.html` must sit directly inside `public_html`.
4. Turn on the free SSL certificate and open the site with `https://`.
5. Test the menu, a product Enquire button and the enquiry form on a phone.
6. Add the site to Google Search Console and submit `sitemap.xml`.

FTP (for example FileZilla) works too: upload the same files to `public_html`.
