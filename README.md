# Hamza Ayub Khan · Portfolio

Personal portfolio site, built with React 19, Vite and Tailwind CSS 4. Editorial design: warm paper and ink, serif display type (Instrument Serif) with Geist for text, one accent colour, light and dark themes. Mobile-first, no backend, prints cleanly.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:5173
```

`npm run build` writes the production site to `dist/`. `npm run preview` serves that build locally.

## Edit the content

All text, links, projects and skills are in **`src/data/portfolio.js`**. Change a value there and the page updates; no component code needs to change.

| To change | Edit in `portfolio.js` |
| --- | --- |
| Name, role, email, phone, status line | `profile` |
| Hide the phone number | set `profile.phone` to `null` |
| Photo | replace `public/hamza.webp` and `public/hamza.jpg` (portrait, 4:5, about 960×1200) |
| Hero headline (words in `*asterisks*` are italic) | `headline`, `intro` |
| Case-study projects at the top | `featuredProjects` |
| The project index list | `moreProjects` (add `links.github` or `links.live` when a repo goes public) |
| Job history, education, certificates | `experience`, `education`, `certifications` |
| About text and toolkit | `about`, `skills` |

To update the résumé, replace `public/Hamza_Ayub_Khan_Resume.pdf` with a file of the same name.

## Deploy (free)

**Vercel (recommended):** push this folder to a GitHub repo, open [vercel.com/new](https://vercel.com/new), import the repo and click Deploy. Vercel detects Vite on its own. Every push after that redeploys the site.

**Netlify:** import the repo, build command `npm run build`, publish directory `dist`.

**GitHub Pages:** run `npm run build` and publish the `dist/` folder (for example with the `gh-pages` branch or a Pages workflow). The build uses relative paths, so it works under `username.github.io/repo-name/` too.

## Structure

```
public/              favicon, photo, résumé PDF (served as-is)
src/
  data/portfolio.js  all content
  components/        Navbar, Hero, Work, Experience, About, Contact, Footer
  components/ui.jsx  shared pieces: Section and Row (the 3/9 grid), Reveal, LocalTime
  index.css          theme colours (light + dark), type, link and print styles
```
