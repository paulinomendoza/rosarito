# Rosarito Beach View Rental Website

Static promotional website for **Rosarito Beach View Rental** — an ocean-view coastal getaway near the K-38 surf break in Rosarito, Mexico. Built with pure HTML5, CSS3, and minimal vanilla JavaScript for zero-maintenance hosting on GitHub Pages.

## Project Structure

```text
rosarito/
├── docs/
│   └── PRD.md            # Product Requirements Document
├── index.html            # Main single-page website
├── css/
│   └── styles.css        # Responsive Baja coastal styling
├── js/
│   └── main.js           # Lightbox, mobile nav, gallery toggle, copy phone
└── images/
    ├── house/            # 6 property photos (house-01.jpg to house-06.jpg)
    └── rosarito/         # 11 Rosarito & Baja destination photos (rosarito-01.jpg to rosarito-11.jpg)
```

## Replacing or Adding Photos

1. **Optimize your photos** (recommended: `.jpg` or `.webp`, max width `1600px`, under `250KB` each for fast mobile loading).
2. **House photos:** Replace `images/house/house-01.jpg` through `house-06.jpg` (`house-03.jpg` is also used as the main Hero background and social preview image).
3. **Rosarito photos:** Replace `images/rosarito/rosarito-01.jpg` through `rosarito-11.jpg`, or add more by duplicating one of the `<figure class="gallery-item gallery-extra">` blocks in `#rosarito-gallery` in `index.html`.
4. **Captions & Alt Text:** Customize each photo's `alt` text and `<span class="gallery-caption">` caption in `index.html` to match the scene.

## Updating Price, Details, or Contact Info

All copy lives directly in `index.html`:
- **Price (`$120 / night`):** Update in the Hero badges, Quick Facts strip, Rates card, `<title>`, `<meta name="description">`, and JSON-LD block.
- **Stay Details:** Edit the *Helpful Stay Info* list in `#rates` to add your exact check-in/check-out times, minimum stay, Wi-Fi, or parking notes.
- **Contact Links:** WhatsApp (`https://wa.me/18582290184`), Call (`tel:+18582290184`), SMS (`sms:+18582290184`), and Facebook (`https://www.facebook.com/pau.menz.9`) are wired in the header, hero, rates card, contact section, footer, and mobile bottom bar.

## Preview Locally

You can open `index.html` directly in your browser, or run a quick local static server from the project folder:

```bash
python3 -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080).

## Publishing on GitHub Pages

1. Push this repository to GitHub.
2. Open your repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select your default branch (e.g., `main`) and set the folder to **`/ (root)`**, then click **Save**.
5. After 1–2 minutes, your site will be live at `https://<your-username>.github.io/<repo-name>/`.
