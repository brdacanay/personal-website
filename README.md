# Beatrice Dacanay — personal website

Single-page portfolio site for Beatrice Dacanay, a Medical Technology student at the University of Santo Tomas and Wake Technical Community College. The page covers her background, technical projects, education, leadership, skills, and contact information.

## Run locally

There is no build step. Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page markup, content, and inline SVG icons |
| `styles.css` | Colors, typography, layout, and responsive rules |
| `script.js` | Theme toggle, mobile menu, scroll reveal, active nav link, and copy-email button |
| `favicon.svg` | Anatomical heart icon used in the browser tab, header, and footer |
| `headshot.jpg` | Portrait illustration used in the hero profile panel |

## Page sections

- **About:** medical technology coursework, data work, and web development projects
- **Technical Projects:** Carolina Data Challenge 2026, HackNC 2026 (Rooted), and [CodePath WEB101](https://lively-running-theater-976.vscodeedu.app)
- **Leadership & Education:** Wake Technical Community College (expected July 2027) and University of Santo Tomas (2025–2026), plus four student leadership roles
- **Skills:** data and analytics, web development, product and communication, and science foundations
- **Contact:** email, LinkedIn, and location

## Notes

- Site colors and type scales are defined as CSS custom properties at the top of `styles.css`.
- Light is the default theme. The selected theme is saved in `localStorage` under `theme`.
- The layout is designed for desktop, tablet, and mobile, with a mobile menu below 980px.
- Reduced-motion preferences are respected, and content stays visible when JavaScript is unavailable.

## Credits

Portrait illustration: Dreamstime, image 269966302 (cropped to 640×640 for the hero panel).

## Contact

- Email: [beatrice@dacanay.org](mailto:beatrice@dacanay.org)
- LinkedIn: [linkedin.com/in/beatrice-dacanay](https://www.linkedin.com/in/beatrice-dacanay)
- Devpost: [devpost.com/brdacanay/challenges](https://devpost.com/brdacanay/challenges)
