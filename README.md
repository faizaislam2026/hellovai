# Faiza Islam – Portfolio (plain HTML/CSS/JS)

No build, no install. Open `index.html` in a browser to preview.

## Edit content
Everything is in `js/data.js`: contact info, `photo`, `cvUrl`, social links (empty url = hidden), projects, services, skills, FAQ, English/Bangla text.
- Photo: put it in `images/profile/`, set `photo: "images/profile/faiza.jpg"`
- CV: put the PDF in `files/`, set `cvUrl: "files/faiza-islam-cv.pdf"`
- Projects: put images in `images/projects/`, add an entry to `projects`

## Contact form
Opens the visitor's email app or WhatsApp with the message prefilled. No server or API key needed.

## Deploy on Vercel
1. Push this folder to GitHub (files must be at the repo root, `index.html` visible on the repo's first page).
2. vercel.com → Add New Project → import repo. Framework Preset: **Other**. Leave Build Command and Output Directory empty. Deploy.
3. Custom domain: Project → Settings → Domains.
4. After you know your live URL, replace `https://your-domain.vercel.app` in `index.html`, `robots.txt` and `sitemap.xml`.
