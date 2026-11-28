# Yugeshwarar B — Data Analyst Portfolio

A responsive, light-blue portfolio recreated from the supplied reference image. It uses plain HTML, CSS and JavaScript modules. Each visible page section has its own JavaScript file, and each layout area has a dedicated CSS file.

## Run the portfolio

1. Extract the ZIP file.
2. Open the `yugeshwarar-portfolio` folder in VS Code.
3. Install the VS Code extension **Live Server** (if not already installed).
4. Right-click `index.html` and choose **Open with Live Server**.

You can also run a local server from this folder with Python: `python -m http.server 5500`, then visit `http://localhost:5500`.

> Do not open `index.html` as a `file://` URL: JavaScript modules work best through a local server.

## Folder structure

- `index.html` — page structure and stylesheet imports
- `css/` — separate styling files for header, hero, about/skills, projects, credentials/contact and footer
- `js/main.js` — imports and assembles the sections
- `js/sections/` — one JavaScript file per portfolio section
- `assets/` — cropped visual assets taken from your supplied reference image

## Personalise before publishing

- Replace `assets/Yugeshwarar_B_CV.pdf` with your real CV PDF (same filename), or change the CV link in `js/sections/header.js`.
- In `js/sections/contact.js`, replace `your.email@example.com` and each `#` social link with your real email, LinkedIn, GitHub and YouTube URLs.
- In `js/sections/projects.js`, replace each `link:"#"` with the matching GitHub repository, live dashboard or project URL. Replace `View All Projects` link as well.
- Review the text in `about.js`, `education.js` and `certifications.js` before publishing.

## Design notes

The supplied screenshot is used as the visual reference. Its portrait and small decorative/project illustrations are cropped into the `assets` folder to keep the recreated layout visually close. The layout adapts to mobile screens; the desktop layout is the closest match to the reference.
