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

Deploy this static site on Netlify by importing the GitHub repository. Use the `main` branch, leave the build command empty, and set the publish directory to `.`. Add `samarthinfotechkudal.in` as the primary custom domain and `www.samarthinfotechkudal.in` as an alias in Netlify. Configure the DNS records Netlify provides at the domain registrar, then confirm HTTPS is active. Netlify can redirect the alias to the primary domain automatically.

The canonical URLs, social metadata, structured data, `robots.txt`, and `sitemap.xml` use `https://samarthinfotechkudal.in/`. After Netlify is serving the domain, disable the old GitHub Pages deployment in the repository settings.

## Notes

- The site uses HTML, CSS, and vanilla JavaScript; no build step is required.
- The contact form validates fields and prepares an email in the visitor's default email application. It does not submit enquiries to a server.
- The contact email is `samarthinfotechkudal@gmail.com`.
- Google Fonts and the embedded Google Map require an internet connection.
