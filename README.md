# Roognis Static Site

## Run locally
- Download or clone this repository.
- Open `index.html` in a browser (double-click) or start a simple server:
  ```bash
  python3 -m http.server
  ```
  then visit `http://localhost:8000`.

## Edit content
- `index.html` – landing page copy, cards, timeline, testimonials, email form.
- `about.html` – company story, principles, milestones.
- `why.html` – mission, thesis, comparison table.
- `customers.html` – target segments and use cases.
- `wishlist.html` – public roadmap and email link.
- `styles.css` – global styles and variables.
- `script.js` – menu toggle, form validation, smooth scrolling.

All assets must stay text-only. Do not add images, fonts, or other binary files.

## Tests
- Ensure Node.js is installed.
- Run `npm test` to verify basic HTML presence.

## Deploy on GitHub Pages
1. Commit and push to a GitHub repository.
2. In repository settings, enable GitHub Pages with the root folder.
3. Your site will be available at `https://<username>.github.io/<repo>/`.

## License
MIT – see `LICENSE`.
