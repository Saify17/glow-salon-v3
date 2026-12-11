# Party Makeup — faceless replacement candidates (prepared 2026-12-09, NOT applied)

Saify's open question (asked 2026-12-05, 12-06, 12-07 and again 2026-12-09 ~21:00 PKT):
the Party Makeup service card still shows a face close-up (lipstick applied in profile).
Swap it for a faceless image like the bridal card, or leave it?

Current image: `src/assets/svc-party.jpg` (1024x683, 74,938 B) — woman in profile,
lipstick being applied. Verified by viewing it 2026-12-09.

## Candidates (all verified by viewing — ZERO faces, all 1024x683, drop-in size)

### A — TOP PICK: `candidate-A-brushes-eyeshadow.jpg` (135,941 B)
Open rose/pink eyeshadow palette with mirror + blurred brushes in front.
Warm rose tones match Glow's rose/gold palette; reads "party glam".
Source: Openverse, CC0 — "Makeup brushes and eyeshadows"
https://www.flickr.com/photos/135396164@N05/32111986214
Direct: https://live.staticflickr.com/692/32111986214_c0f57604d7_b.jpg

### B: `candidate-B-palette-brush.jpg` (106,767 B)
Concealer / colour-corrector palette with a powder brush on top. Clean but plain,
reads more "correction" than party glam; white background feels close to the
gallery tile. CC BY-SA.
Source: Openverse — "colorful makeup palette with brush"
https://www.flickr.com/photos/150276478@N03/33837055754

### C: `candidate-C-brush-set.jpg` (180,252 B)
Professional brush roll, warm dark tones. Pro feel, clearly distinct from the
gallery tile, but darker than Glow's light theme. CC0.
Source: Openverse — "Makup brush set"
https://www.flickr.com/photos/135396164@N05/33040836690

## Distinctness check (README "zero repeats" rule)
Gallery tile `gal-brushes.jpg` is a white-background top-down flat lay
(palette + brushes + eyelash curler). Candidate A is an angled rose palette
with mirror — different composition, colour and angle. Candidate C is a dark
brush roll — also clearly different. Candidate B is the closest to the gallery
tile (white background palette) — weakest on this point.

## Swap steps (only when Saify says change it — do NOT apply before)
1. Copy the picked candidate over `src/assets/svc-party.jpg`
   (keep the old face photo ONLY here, outside src, as `old-svc-party-face.jpg`
   for reference — it must never ship in the build).
2. `src/assets/images.js`: change the party-makeup alt to
   "Rose eyeshadow palette with makeup brushes — party glam, no face"
   (or match the picked candidate).
3. `README.md` Photos table row for `svc-party.jpg`: update description +
   source/licence to the picked candidate.
4. Rebuild (`npm run build`, base `/glow-salon` for GH Pages AND a fresh
   Netlify-root build for the v5.2 zip), screenshot the services section at
   1440px + 390px, verify no face + 12px gutters, then redeploy ONLY with
   Saify's permission (no-deploy-without-permission rule).
5. The fresh Netlify zip `salon-booking-v5.2-dist.zip` (Glow v5.2, H1 + 12px)
   would need rebuilding after the swap — the current zip still has the face photo.
