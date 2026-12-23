# SAMARTH INFOTECH Website

A responsive static website for SAMARTH INFOTECH, serving customers in Kudal, Sindhudurg, Maharashtra.

## Pages

- `index.html` — Home
- `services.html` — Services
- `about.html` — About SAMARTH INFOTECH
- `contact.html` — Contact details and enquiry form

## Run locally

Open `index.html` in a browser, or use Visual Studio Code with the Live Server extension.

## Deployment

The GitHub Actions workflow in `.github/workflows/static.yml` deploys the repository to GitHub Pages when changes are pushed to `main`. Configure a custom domain under the repository's **Settings → Pages**, then update the canonical URLs, social metadata, structured data, `robots.txt`, and `sitemap.xml` to use that domain.

## Notes

- The site uses HTML, CSS, and vanilla JavaScript; no build step is required.
- The contact form validates fields and prepares an email in the visitor's default email application. It does not submit enquiries to a server.
- Google Fonts and the embedded Google Map require an internet connection.
