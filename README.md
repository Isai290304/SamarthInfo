# The IT World — Static Website

A clean, responsive, multi-page HTML/CSS/JavaScript recreation based on the publicly visible content and page structure of https://theitworldindia.in/.

## Open in Visual Studio Code

1. Extract `the-it-world-site.zip` to a folder.
2. Open Visual Studio Code.
3. Select **File → Open Folder** and choose the `the-it-world-site` folder.
4. Open `index.html` in a browser, or install the **Live Server** extension and choose **Open with Live Server**.

## Project structure

```text
the-it-world-site/
├── index.html
├── services.html
├── about.html
├── contact.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    └── js/
        └── main.js
```

## Included

- Four responsive pages: Home, Services, About Us and Contact Us.
- Shared stylesheet and JavaScript file.
- Responsive mobile navigation.
- Service detail anchor links.
- Click-to-call, email and Google Maps links.
- Contact form validation and `mailto:` handoff.

## Important notes

- This is a front-end recreation, not a download of the original site's private source code.
- The page copy and business contact details are based on publicly visible website content. Layout, styling and interactions have been recreated as clean editable code; exact pixel matching was not possible from the text-only page inspection.
- Service photography and Google Fonts load from external providers, so an internet connection is needed for those assets. Replace the image URLs in `assets/css/style.css` with your own licensed/local images if required.
- The contact form does not save or send data to a server. It opens the visitor's default email application with a prepared message. A real form submission requires a backend or form service.
