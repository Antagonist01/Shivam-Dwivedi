# Shivam Dwivedi — Portfolio

A new personal portfolio with three complete color themes, an interactive engineering-process map, filterable projects, accessible case-study dialogs, a keyboard quick finder, responsive navigation and a downloadable résumé.

## Run and verify

No installation or build step is required. The website uses HTML, CSS and JavaScript modules.

```sh
npm run dev
# Open http://127.0.0.1:3220
npm test
npm run check
```

Node.js is used for the small test suite; Python 3 serves the local preview. Production is a static website.

## Content and boundaries

- `assets/content.js` holds project descriptions, source/live links, workflow text and contact information.
- `index.html` keeps the main profile, project cards, experience and contact links available before JavaScript loads.
- The newer user-supplied résumé is the source for employment dates and professional outcomes. The figures for GateMR processing/error improvements and weekly reporting time saved are experience claims supplied by the owner, not portfolio benchmarks.
- The public JSON-backed Carbon Records Manager is distinct from the employer's MS SQL system. The footprint calculator is described as an estimation prototype with session-local history. The Power BI repository contains one Amazon dashboard workbook.
- The résumé-improvement advice was treated as suggestions, not proof of RAG, Snowflake, PySpark, vector-database or cloud-platform experience. Those claims were not added.
- No employer assets, company workspaces, generated records, private datasets, account secrets or email/Drive content were copied. The earlier Portfolio1–4 repositories were separately prepared for public hosting at the user’s request; each keeps its own design and includes its own change note.
- Paisa links to its public app; its private repository is not offered as a public source destination.
- Paisa and the other archive projects use public-site screenshots. Digital Drift uses a browser capture of the sign-in redesign. Three data-project graphics remain explicitly illustrative; no private ledger, underlying business dataset or employer desktop screen is pictured. See [capture sources](assets/screenshots/README.md).

## Themes and interactions

Violet / Solar uses purple, lilac and pale yellow. Black / Ember uses black and shades of red. Muted / Nocturne uses charcoal, plum, slate and dusty taupe. The selection is remembered locally when storage is available. Motion can be paused, and system reduced-motion preferences are respected.

Quick find opens with Ctrl+K or Command+K. Search by section, project name or technology. Project dialogs and capability tabs support keyboard navigation. Contact opens a draft in the visitor's email app; this website does not send mail or store submissions.

The opening section has a rotating woven sculpture. Brief, Build, Verify and Ship each select a different form and its process description. Hover adjusts the viewing angle on pointer devices. The pause button beside the sculpture and the footer motion control share one preference. Reduced motion keeps a still illustration, and animation stops outside the viewport or in a hidden tab. The drawing uses the current palette and browser canvas with an SVG fallback, with no additional libraries.

## Deployment

Publish the `main` branch root with GitHub Pages. `.nojekyll` keeps the assets unchanged. The main page uses relative asset paths so the website works beneath a repository URL. The custom 404 links to the configured repository base.

Live site: [shivam-dwivedi-portfolio](https://antagonist01.github.io/shivam-dwivedi-portfolio/)

Verified with seven automated tests and browser checks at 320, 393, 768, 1024 and 1440 pixels. The published GitHub Pages site was also checked on desktop and mobile layouts, including all three themes, project dialogs, search, keyboard controls, preference storage and reduced motion.

`resume.html` is the readable print version; `resume.pdf` is its generated one-page download. Keep both aligned when updating the profile. External Google Fonts have system-font fallbacks.

## Change note

Created the portfolio from the supplied résumé, tempPort reference and verified personal project metadata. Built three switchable palettes, responsive page sections, project filters/case studies, workflow interactions, keyboard search, contact-draft and clipboard feedback, reduced-motion support, PDF résumé and social-preview artwork.

By **Codex (GPT-6; reasoning: not exposed)**.

## Public project archive and design refresh

The archive contains ten smaller projects and four earlier portfolio demos with screenshots, short descriptions, public source links and live-site links. The primary project filters focus on six selected cases. Quick find also searches the archive. The old fictional-character exercises are labelled as such. The Carbon Calculator hosted demo was unavailable during verification, so its case links to source instead.

The long page now changes between a dark opening, a warm paper project section, a cool playground, a light About section and a colored Contact panel. All three palette choices remain available. Images are local WebP files, loaded lazily in cards; there are no live embeds, tracking scripts or new dependencies. [Design research and decisions](DESIGN-NOTES.md).

By **Codex (GPT-6; reasoning: not exposed)**.

The archive refresh was checked with all fourteen archive dialogs and screenshots at desktop and 320px widths, all three palettes, archive search, and HTTP checks for all sixteen linked live pages. The earlier Portfolio1–4 sites passed their own TypeScript, build, contact-helper and desktop/narrow-browser checks before publication.


The featured and archive Digital Drift cards and their case studies now use the redesigned sign-in screenshot. By Codex (GPT-6.2 Sol; reasoning: not exposed).

Removed the retired CO₂e Entry Interface from the project archive, case studies, and quick search. By Codex (GPT-6.2 Sol; reasoning: not exposed).

Added Dice Game to The Playground with a live screenshot, a play link, and the source repository. By Codex (GPT-6.2 Sol; reasoning: not exposed).

Grouped each featured project's preview, details, and actions inside a card on mobile. By Codex (GPT-6.2 Sol; reasoning: not exposed).

Restored the screenshot-first mobile project cards. By Codex (GPT-6.2 Sol; reasoning: not exposed).

Added Ops Review to Selected work with a browser screenshot, the live demo, and the public source repository.

Replaced the hero orbit diagram with an interactive woven sculpture, moved its stage choices below the drawing, and widened the illustration to reduce the gap beside the headline. Added a nearby motion control while keeping all three palettes and the stage descriptions.
