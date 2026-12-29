# Nahom Interiors

Portfolio and customer-reach website for **Nahom Interiors**, an interior design
& finishing studio in Addis Ababa, Ethiopia.

- Phone / WhatsApp: +251 910 580 746
- Instagram: [@nahom_na](https://www.instagram.com/nahom_na)
- TikTok: [@nahomaddis14](https://www.tiktok.com/@nahomaddis14)

## Design

- **Orix Creative direction** (Dribbble research): dark forest-green theme,
  full-bleed hero photography, huge condensed uppercase headlines, tiny quiet
  navigation, stats row in thin rules, asymmetric project layout.
- **HAVI'S DESIGN functionality & motion**: full-screen menu, sticky frosted
  header, services marquee, slow fade-up scroll reveals, count-up stats,
  inverting service cards, dark selected-work chapter, portfolio with filters
  and project pages, listings with search/filter, journal, 4-step consultation
  booking wizard (calendar rules, time slots, status tracking), enquiry form,
  floating quick-contact assistant, back-to-top.
- **Three.js** hero layer: slowly rotating architectural wireframe volumes and
  ring pendants with bronze dust, mouse parallax, reduced-motion safe.
- Customer reach is built in: booking and enquiry submissions open WhatsApp
  with a prefilled message to Nahom, plus click-to-call, Instagram and TikTok
  links throughout. No backend required.

## Run it

```bash
npm install
npm run dev      # local development
npm run build    # production build into dist/
npm run preview  # preview the production build
```

Deploy the `dist/` folder to any static host (Vercel, Netlify, Cloudflare
Pages, GitHub Pages). Routing uses hash URLs (`#/work`, `#/journal`, …), so no
server rewrites are needed.

## Editing content

Everything about the business lives in `src/data.js` — phone, socials, hours,
stats, services, process, projects, journal articles, listings, meeting types
and time slots. Replace the placeholder stats with Nahom's real numbers there.

Project images are Nahom's own design renders, optimised and embedded in
`src/assets/images.js` so the site is fully self-contained. To swap an image,
replace its base64 entry or import a file from `src/assets/` instead.
