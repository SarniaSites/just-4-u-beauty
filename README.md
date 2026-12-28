# Just 4 U Beauty & Nail Bar

Draft website for the beauty salon inside The Tanning Zone, La Motte Street, St Helier, Jersey.

Pages: Home, Nails, Lashes and brows, Skin and body, Hair, Prices (tap treatments and send the list on WhatsApp), Visit (map and form), plus a thanks page and a 404.

## Brand

| Name | Hex | Sampled from | Used for |
|---|---|---|---|
| action | #c4284d | Between the red (#ef3e44) and pink (#e95582) petals in the logo, deepened | Buttons, links, the booking band |
| ink | #231f20 | The script lettering in the logo | Text and footer |
| soft | #655d5f | Ink, softened | Second line text |
| mist | #f8f5f5 | Near white | Every other section |

Font: Instrument Sans throughout, self-hosted, licence in `assets/fonts/`.

The logo was redrawn as an SVG from the profile picture and banner: same letters, layout and colours. Its wing is the icon and sits on the thanks and 404 pages.

Prices page: people tick treatments and it writes the WhatsApp message with their list and total.

## Editing

- Words and prices: `src/pages.mjs` (prices are one list at the top)
- Business details, page titles: top of `src/site.mjs`
- Colours: `tailwind.config.js`. Look: `src/site.css`
- Then `npm install` once, and `npm run build`

Stack: plain HTML, Tailwind 3 compiled and committed, one small script. No CDNs.

## Stock photos to swap

All from Unsplash (listed in `images/stock/credits.json`). None is presented as the salon's own work.

| File | Where |
|---|---|
| pink-manicure | Home, main photo |
| nail-table | Home card, Nails |
| brow-treatment | Home card, Lashes and brows |
| facial | Home card, Skin and body |
| blow-dry | Home card, Hair |
| back-massage | Skin and body |

Everything in `images/work/` is from the salon's own Facebook page.

## To check with the owner

- **Prices.** BIAB overlay £40, BIAB extensions £60, soft gel overlay £30 and gel toes £25 come from Letitia's "introductory prices" poster. The LVL lash lift with brow shape and tint at £40, Medi Heel pedicure £40, Skinbreeze facial £50 and cut and blow dry £30 come from availability posts, some worded as offers. Older posts show BIAB from £45, extensions from £70 and a cut and blow dry at £35.
- **Team.** Nicola is described as running the salon, and Bianca as doing the hair. Bianca is not named in the newest posts, so check she still works there and that hair is still offered.
- **Letitia.** Spelled as on her poster. One post says Leticia.
- **Address.** The street is from the Facebook page. The number 14 is from a photo of the door, and Google Maps agrees (it gives JE2 4SY, which is not on the site). Check it is the entrance customers use, and confirm the postcode.
- **Map.** It searches for the street address on purpose. Searching for The Tanning Zone pins a different tanning shop, and searching for the salon's name shows a star rating.
- **Tanning** is in the banner. Check it is booked with the salon and not with The Tanning Zone. **Microblading** appears only in a review, so it is not listed as a service.
- **Opening times** are not in the pack. The site says by appointment.
- **Fresha.** The booking link in the posts is cut short, so Fresha is mentioned without a link. Add the full link.
- **General explanations** we wrote: what BIAB, soft gel, LVL, Medi Heel and microdermabrasion involve, patch tests, skin being pink after a facial, telling us about pregnancy or medication, and that the salon confirms prices first.
- **Client photos.** Check clients are happy for the eye, hand and hair photos to be used, and that the coral toes picture is the salon's own.
- **Lips and skin.** Botox is not mentioned anywhere, on purpose. It is prescription only and UK advertising rules don't allow it to be promoted to the public. Check the filler wording against current Jersey rules.
- **Reviews** are real, shortened, with first name and initial. "Asaka" is posted under a business name.

Left out: the Black Friday voucher, hiring and chair rental posts, Valentine's and February offers, 20% off hair, Christmas posts, supplier pictures, wrinkle before and afters, the one critical review, and four nail pictures with backgrounds that look computer-made.

## Going live

- [ ] Add more real reviews if the salon has them. There are no placeholder cards to remove
- [ ] Swap the stock photos for the salon's own where they have them
- [ ] Client buys their domain in their own name (roughly £10 a year for .com)
- [ ] Help the client create a free Cloudflare account in their name, connect this repo to Cloudflare Pages (production branch main, no build command, output is the repo root) and add the domain
- [ ] Change `url` in `src/site.mjs` to the real domain and run `npm run build` (updates canonical, share tags, JSON-LD, sitemap and the form's return address)
- [ ] Change `formEmail` in `src/site.mjs` from the studio's address to the client's, run the build, then activate FormSubmit
- [ ] Confirm phone, WhatsApp and email, and get the client to sign off the wording
- [ ] Go through "To check with the owner" and the posts left out
- [ ] Optional: transfer the repo to the client's own GitHub

SarniaSites charges a one-time fee and the client owns everything.

Source: built from the Facebook pack in `_fb-pack/`, which is not published on the live site.
