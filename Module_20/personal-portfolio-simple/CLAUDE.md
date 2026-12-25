# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Project overview

A single-page personal portfolio for **Kawsar Ahmed Shajib**, a FullStack web developer and designer. It is a university/course assignment. It is plain HTML, CSS and JavaScript: no framework, package manager, build step or backend.

- Display name in the header and hero: `Kawsar Ahmed`
- Full name in About and footer: `Kawsar Ahmed Shajib`
- Title line: `A FullStack Web Developer. I do code and make content about it!`
- Contact email: `kawsar117@gmail.com`

## Structure

    index.html      all content and sections
    css/style.css   theme tokens, layout, responsive rules
    js/script.js    theme toggle, mobile menu, skill bars, contact form, footer year
    assets/         images (profile.jpg) and Kawsar_Ahmed_CV.pdf
    README.md       setup and submission notes for humans

## Running and checking

- Open `index.html` in a browser, or run `python3 -m http.server 8000` and visit http://localhost:8000.
- Check JavaScript syntax with `node --check js/script.js`.
- There are no automated tests. After a visual change, check widths of about 375px, 768px and 1280px, in both light and dark system themes.

## Assignment requirements

Keep all of these working when changing anything.

| ID  | Feature                                                             | Where it lives      |
| --- | ------------------------------------------------------------------- | ------------------- |
| F01 | Organized, reusable structure                                       | folder layout above |
| F02 | Hero: name, title, photo, AI-written intro, CTA buttons             | `#home`             |
| F03 | About: introduction, background, interests, goals                   | `#about`            |
| F04 | Skills by category with progress bars                               | `#skills`           |
| F05 | Education, experience, internships, certifications                  | `#education`        |
| F06 | At least 3 projects with description, stack, GitHub and live links  | `#projects`         |
| F07 | Email, LinkedIn, GitHub, Facebook, Twitter, Instagram, contact form | `#contact`          |
| F08 | Color scheme, typography, smooth scroll, hover effects              | `css/style.css`     |
| F09 | Mobile, tablet and desktop support                                  | media queries       |

## How the code works

**Theme toggle.** Defaults to the system `prefers-color-scheme` preference. A tiny inline script in `<head>` reads `localStorage.getItem('theme')` before render to avoid a flash. Clicking `#theme-toggle` flips `data-theme` on `<html>` between `light` and `dark`, saves it to `localStorage`, and updates the button label and `aria-label`.

**Navigation.** `#menu` is hidden on desktop. At 700px and below it toggles the `open` class on `#nav` and updates `aria-expanded`. Clicking a nav link closes the menu.

**Skill bars.** Each `<label data-level="0-100">` inside `#skills` is enhanced by `script.js` with a label row, an animated percentage readout, and a `.bar` progressbar (`role="progressbar"`). When `#skills` scrolls into view, cards rise in and bars fill with a staggered animation (and subtle sheen) using `IntersectionObserver`, falling back to static bars when `prefers-reduced-motion: reduce` is enabled. To add a skill, add one label; do not hand-write bar markup.

**Project filtering.** `script.js` reads each `article.card`'s optional `data-tags` (or `.stack` text, comma-separated) and injects filter buttons plus a live result count above the project grid. Clicking a filter toggles `hidden` on non-matching cards and updates `aria-pressed`.

**Download CV.** The hero `#download-cv` button links directly to `assets/Kawsar_Ahmed_CV.pdf` with the `download` attribute so browsers download the PDF with no server or external library. Replace that PDF file to update the CV. `script.js` adds brief non-blocking button feedback on click.

**Contact form.** Submitting builds a `mailto:` link. Nothing is sent by the site itself, so never show a "Message sent" confirmation. If a form service is added later, handle both success and failure.

**Profile photo.** `assets/profile.jpg` sits over the `KA` initials. If the file is missing, the `onerror` handler removes the image and the initials show.

## Style conventions

- Colors are CSS variables on `:root`: `--bg`, `--card`, `--ink`, `--muted`, `--accent`, `--on`, `--mark`, `--edge`. Use these instead of new hex values, and give any new color a dark-mode value.
- Fonts: Bricolage Grotesque for headings, Source Sans 3 for body text, each with a system fallback.
- Breakpoints: 900px (tablet) and 700px (mobile).
- Layout classes: `.grid` (two columns), `.grid.three` (three columns), `.card`, `.line` (timeline list), `.btn` and `.btn.alt`.
- Use 2-space indentation, semantic elements and sentence-case headings.
- Keep visible focus styles, form labels, image alt text and the reduced-motion rule.

## Content rules

- **Do not invent facts about Kawsar.** No made-up schools, employers, dates, certificates, results or testimonials. Ask for the details or leave a `[bracketed]` placeholder.
- The three projects are samples. Do not describe them as real work until Kawsar confirms or replaces them.
- Skill levels are placeholder self-ratings that Kawsar needs to confirm.
- Write in the first person, in short, plain sentences.

## Open items

- [ ] Add `assets/profile.jpg` (portrait, 4:5)
- [ ] Fill in education, experience and internship details
- [ ] Confirm CCNA and training entries, with issuer and year
- [ ] Replace sample projects and their links
- [ ] Added real social profile URLs (where necessary)
- [ ] Confirm skill levels
- [ ] Update `assets/Kawsar_Ahmed_CV.pdf` whenever portfolio details change
- [ ] Deployed to GitHub Pages, Netlify or Vercel
- [ ] Netlify Link : https://personal-portfolio-kawsar.netlify.app/
- [ ] GitHub Link : https://github.com/KawsarShajib/personal-portfolio-simple

## Working agreements

- Keep the site dependency-free unless Kawsar asks otherwise.
- Make small, focused changes and keep the three-file separation.
- Never commit API keys. An AI feature that needs a key requires a backend, not client-side code.
- Update this file and `README.md` when the structure or behavior changes.
