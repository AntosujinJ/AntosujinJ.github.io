# Anto Sujin J — Portfolio

A fast, animated single-page portfolio (dark neon AI theme). Pure HTML/CSS/JS — no build step.

## Files
```
index.html        # markup
styles.css        # all styling + animations
script.js         # neural-net background, typing, scroll reveals, tilt, counters
assets/
  anto-cutout.png       # background-removed full-body hero image
  anto-portrait.jpeg    # about section
  anto-car.jpeg
  Anto_Sujin_J_Resume.pdf
```

## Run locally
Just open `index.html` in a browser, or serve it:
```bash
npx serve .
# or
python -m http.server 8000
```

## Deploy (pick one — all free)

### GitHub Pages
1. Create a repo and push these files.
2. Repo → Settings → Pages → Source: `main` branch, `/root`.
3. Live at `https://<username>.github.io/<repo>/`.

### Netlify (drag & drop)
1. Go to https://app.netlify.com/drop
2. Drag this whole `portfolio` folder onto the page. Done.

### Vercel
1. `npm i -g vercel` then run `vercel` in this folder, or import the repo at vercel.com.

## Edit your details
- Email / phone / links: bottom `#contact` section in `index.html`.
- Projects, skills, education: edit the matching sections in `index.html`.
- Colors/theme: CSS variables at the top of `styles.css` (`:root`).
- Typing phrases: `phrases` array in `script.js`.
