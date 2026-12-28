# HOMES by Javier

A static prototype of the website for Javier Rodriguez, a San Francisco real estate agent (Vanguard Properties, DRE #02309571).

The home page is seven full-screen "spreads". Each one is a large word laid over a photograph on a field of color:

1. **Homes** – introduction
2. **(By)** – Javier
3. **(In)** – buying
4. **(Out)** – selling
5. **(Around)** – neighborhoods
6. **Winter** – this month's issue of HOME, the magazine
7. **(To)** – contact

## Run it

There is no build step. Open `index.html`, or serve the folder:

```
python3 -m http.server 8000
```

The opening animation (photographs dealt like cards) plays once per browser session. Add `?intro` to the address to see it again.

## Put it online

Any static host works.

- **GitHub Pages:** this repository has a workflow at `.github/workflows/pages.yml` that publishes on every push to `main`. Turn it on once under Settings → Pages → Source → GitHub Actions. Pages on a free account needs a public repository.
- **Cloudflare Pages, Netlify or Vercel:** connect the repository, leave the build command empty, and set the output folder to `/`. These work with a private repository.

`index.html` carries `<meta name="robots" content="noindex">` so search engines skip the prototype. Remove it at launch.

## What is real and what is not

Real, taken from javiersf.com:

- Name, brokerage, license number and office address
- The positioning, the four facts on the (By) spread, and the three first neighborhoods
- The "Start your search" link, which opens Javier's Zenlist page

Placeholder:

- Every photograph (3D renders standing in for real photography)
- The three home stories in the issue, with their prices and listing credits
- Javier's portrait, phone and email (bracketed)
- The Equal Housing Opportunity mark (bracketed)
- The contact form, which does not send
- "What's my home worth?" and "Ask for the buyer's guide", which only jump to the form

## Files

```
index.html      the seven spreads and the story sheet
css/site.css    layout, type, motion
js/site.js      spread motion, tick marks, keyboard paging, the opening, the story sheet
img/            placeholder photographs
fonts/          Playfair Display, Instrument Sans, Fraunces (all SIL Open Font License)
```

Breakpoint: one, at 820px. Motion is skipped when the visitor's device asks for reduced motion.
