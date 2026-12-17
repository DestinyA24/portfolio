# Destiny Anifowoshe — professional portfolio

This standalone personal portfolio is built with HTML, CSS and modern JavaScript. It requires no build system, server, databases, account credentials, or paid subscriptions. The project is structured as a personal work showcase, not a live online store or commercial SaaS.

## Preview on your computer

1. Extract the ZIP.
2. Open `index.html` in a browser. All styling, fonts, project diagrams and the PDF are local.
3. For the copy-email button and a preview that more closely resembles the hosted site, open the folder in Visual Studio Code or a terminal, then run `python -m http.server 8000` (if Python is installed). Visit `http://localhost:8000`. Stop the server with Ctrl+C.

## Publish on GitHub Pages at no cost (personal portfolio)

1. Review every file and the included PDF before publishing: GitHub Pages is public. Only publish information you are comfortable sharing.
2. Sign in to GitHub and create a new **public** repository, for example `portfolio`.
3. From the repository's main page, choose **Add file → Upload files**. Upload the extracted *contents*, including the `assets` folder, so `index.html` is at the repository root. Keep filenames and folders intact. Commit changes to the `main` branch. The `.nojekyll` file is optional for this site but recommended.
4. Open repository **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**. Select `main` and `/(root)`, then save.
6. When deployment finishes, the Pages settings screen shows your site's public link. A project site is normally at `https://YOUR-USERNAME.github.io/portfolio/`. If you named the repository `YOUR-USERNAME.github.io`, the site is normally at the root URL instead.
7. Open the published site on phone and desktop. Confirm the PDF opens, the menu works, the sample brief works, and your social account URLs and email are correct.

Official documentation:
- https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits

**Important:** GitHub Pages is intended to showcase projects, not host an online business, e-commerce store or commercial SaaS. This package is an informational personal portfolio with offline sample demonstrations and a contact email; it has no checkout, ordering, customer accounts, data intake or commercial service backend. If you later turn it into a business site primarily facilitating commercial transactions or providing SaaS, use a host that permits that use.

## Edit the site

- `index.html`: all copy, project case studies, services, social links and contact links.
- `styles.css`: color tokens, typography, layout, local font references and breakpoints.
- `script.js`: mobile menu, copy email and local demonstration examples.
- `assets/Destiny_Anifowoshe_Portfolio.pdf`: public-facing copy of the portfolio, with no exact follower counts; social profile names and links included.
- `assets/fonts/`: bundled open-licensed WOFF fonts and license notices.
- `assets/favicon.png`: DA monogram icon.

To add a verified URL for Why of the Mind, NumbersNvrEnd, LinkedIn or the itutorppls website, edit the relevant text in `index.html` and add a normal anchor link. Do not invent links. itutorppls's supplied Instagram, TikTok and YouTube URLs are direct profile links with tracking parameters removed. Add only the professional headshot you choose to publish; the current portfolio uses a monogram. No private phone number, home address, internal script IDs, or credentials are included.

The Contract Bid Desk demonstration contains fictional examples and rule-based local behavior; there is no live AI service, real solicitation retrieval, or bid submission. The diagrams are illustrative, not screenshots. Project status and achievement claims are based on the supplied PDF and personal details, not independent verification. The PDF snapshot can be updated separately.

## Privacy and maintenance

No analytics, cookies, forms that transmit data, remote script dependencies or API keys. Email links open the visitor's configured email app. Third-party social links navigate to their respective websites. All links within the site use relative paths so project subdirectories work.
