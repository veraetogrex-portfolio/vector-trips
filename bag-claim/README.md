# VECTOR Trips — Bag Claim: Trips, Baggage & Live tracking

**Your bag moved to Belt 8 — watch your route redraw.**

![VECTOR Trips — Bag Claim: Trips, Baggage & Live tracking preview](preview.gif)

**Live demo:** [veraetogrex-portfolio.github.io/vector-trips/bag-claim](https://veraetogrex-portfolio.github.io/vector-trips/bag-claim/) · **Mockup:** [full-screen version](https://veraetogrex-portfolio.github.io/vector-trips/bag-claim/mockup/vector-trips-bag-claim.html)

An interactive desktop travel app for arrival day: a belt change notice that rewires a baggage hall plan, a walking route confirmed with a stamp and drawn on the plan, a bag journal with sharing of a meeting point, and live tracking of the bag round its belt. Vanilla HTML/CSS/JS, zero dependencies.

## Try it

- The app opens on Trips for Mina Park: flight V218 Westhaven → Northport has arrived at 18:24. Her grey suitcase BG418 is due on Belt 6 at 18:46; the Hall B plan next to it marks Belt 6 and the bag, and Trip events list every scan since check-in.
- About a second in, the airport moves the bag: a Belt changed notice opens next to the suitcase, Belt 6 turns into a warm dashed outline and a new event lands on top. Click the notice (or press Enter on it): the card reads 6 → 8, the ETA becomes 18:47, Belt 8 lights up violet and the bag marker slides to its chute.
- Open Baggage and click Use Belt 8 route: a small window asks to confirm your walking route — passport control to Belt 8, 190 m, 3 min, 2 turns, was Belt 6 · 100 m. Confirm route drops a lime Route updated stamp; the window goes and the new path draws on the plan with two turns. Cancel keeps the old route.
- Open Bag details: pick Redirected · 18:42 in the bag journal and Belt 8 lights up in the bag's route. Share meeting point opens a window for Alex Park with pillar M3 and a switch to show your belt; Share with Alex sends it.
- Open Live tracking and click Belt 8: a ring marks it, BG418 comes round the far side of the belt to the pickup side while your marker walks the confirmed path, and On Belt 8 lands in the events at 18:47. Trips in the sidebar starts the arrival over.

## Use it

Three files and a folder of photos, no build step, no dependencies:

```
index.html   markup: four sections in one app shell
style.css    styles and motion
script.js    logic: belt change, route confirm, bag journal, sharing, live tracking
assets/      photos and portraits
```

Download the repo and open `bag-claim/index.html`, or copy `bag-claim/` into your project.

## License

MIT
