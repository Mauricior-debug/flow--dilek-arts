# Dilek Arts

A gallery site for Dilek Yavuz. The home page is a curved white room in WebGL. Scroll or drag to move along the wall. Enter a painting for the piece itself, a plain room preview, and a bag that prepares an enquiry.

## Run

```bash
npm install
npm test
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

`npm run build` makes the production build. Next.js is pinned to 15.5.7.

## Where the art lives

Paintings used on the wall and on each piece page are in `public/art/`. Studio and section photographs are in `public/images/`. The wordmark is `public/brand/logo.png` (the studio’s own file). The square icon and splash made from that logo are `assets/icon.png` and `assets/splash.png`, and the site icon is `app/icon.png`.

Titles, prices, sizes and the original image addresses are in `lib/artworks.ts`. Prices match the works published on dilekarts.com. Studio studies have no listed price, so the page asks you to enquire.

## Add a painting

1. Export a WebP, longest side around 1600px, into `public/art/`.
2. Add an entry to the `artworks` array in `lib/artworks.ts`: slug, title, price in pence or `null`, medium, dimensions, centimetre size when it is known, pixel size, summary, and the source image URL.
3. The wall, the collection list and the piece page pick it up from that array. Keep originals as one of one. Do not invent a print price.

## Enquiry

The commission, contact and bag forms check the fields and prepare a note you can copy. They do not send email, and they do not show a sent confirmation. Card checkout is not connected.
