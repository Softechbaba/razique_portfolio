# Dr. Razique Anwar · Academic website

A React (Vite) single-page site built from Dr. Anwar's CV.

## Run it

```bash
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # production files in dist/
```

Upload the contents of `dist/` to any static host (Netlify, Vercel, GitHub Pages, cPanel).

## Edit content

All text lives in `src/data.js`: bio, publications, courses, timeline, conferences, honours.
Replace `public/img/razique.jpg` for a new photo and `public/Razique_Anwar_CV.pdf` for a new CV.

## What's inside

- Preloader that draws an inflation series against a 4% target while counting to 100
- Hero with a live canvas of flowing time series that bend away from the cursor
- Letter-by-letter name reveal, rotating research topics, 3D-tilting portrait, spinning badge
- Marquee of research keywords that speeds up with scroll velocity
- Animated counters, word-by-word heading reveals, smooth scrolling (Lenis)
- Research cards with filters, spotlight and tilt hover, one-click citation copy, DOI links, expandable abstract
- Animated Phillips curve illustration
- Education and experience timeline that fills as you scroll
- Dotted world map (Natural Earth data) with flight arcs to Warsaw and Liverpool
- Dark and light themes, custom cursor, magnetic buttons, mobile menu, reduced-motion support
