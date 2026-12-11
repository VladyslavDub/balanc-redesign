# Barber Balanc – website redesign concept

One-page redesign concept for Barber Balanc (Praha-Libuš), prepared as a proposal for the owners. Czech UI. Content, prices and team are taken from the current site barberbalanc.cz; the booking buttons lead to the shop's real Noona page.

Photos are illustrative (Unsplash) and would be replaced with the shop's own photos and logo in the real site.

## Run

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## What changed compared to the current site

- One clear booking button: sticky in the header, in the hero and as a fixed bar on mobile, with the −10 % first-visit offer shown once instead of a repeated banner
- Price list on the home page with a Master Barber / Barber switch
- Offers (gift vouchers, father and son package, loyalty program) as compact cards
- Team, about and contact sections shortened; directions split into Car / Public transport tabs
- Live "open now / closed" status and today's hours highlighted
- Responsive, mobile-first layout, no dependencies (plain HTML, CSS and JavaScript)

## Christmas variant

`vanoce/` is a seasonal version of the same site that reuses the base styles and script: gift vouchers first (prices from the shop's Noona page), a countdown to Christmas Eve, holiday opening hours (to be confirmed with the owner), light canvas snow in the hero (off with reduced motion and when the hero is off screen). Both versions link to each other in the top bar.

## Author

Vladyslav Dub

© 2026 Vladyslav Dub. All rights reserved. The code is published for portfolio review; please contact the author before reusing it.
