# Boeut Sourvireakboth · Portfolio

A responsive portfolio application built with HTML, CSS, and vanilla JavaScript modules. It uses hash routes for separate portfolio views and static HTML files for each project detail page.

## Run locally

Serve the folder over HTTP so browser modules load correctly.

```powershell
python -m http.server 8000
```

Open `http://localhost:8000`.

## Structure

```text
index.html                 Application shell and portfolio views
projects/                  Six individual project detail pages
css/style.css              Theme tokens and application components
css/theme-tokens.css       Semantic text and surface color aliases
css/responsive.css         Sidebar and content layouts for small screens
css/projects.css           Project detail styles
css/motion.css             Scroll reveals and reduced-motion support
css/interactions.css       Button, link, and badge hover states
css/contact.css            Responsive contact panel, form, and footer
css/shape.css              Selective border radii
css/profile.css            Responsive profile photo presentation
css/typography.css         Larger text scale and font hierarchy
css/documents.css          CV and certificate previews
css/certificate-preview.css Certificate image preview styling
css/refinements.css        Featured project layouts and small-screen overrides
css/previews.css           Responsive image frames and lightbox presentation
js/main.js                 Portfolio page setup
js/theme.js                System preference and saved theme handling
js/navigation.js           Hash routes and mobile sidebar
js/projects.js             Featured projects and category filters
js/project-details.js      Shared project detail renderer
js/lightbox.js             Accessible screenshot preview dialog
js/contact.js              Validation and Formspree submission state
data/contact-config.js     Formspree endpoint configuration
js/animations.js           One-time Intersection Observer reveals
data/projects.js           Project descriptions, links, and feature notes
data/skills.js             Skills and IT support categories
assets/images/profile/     Supplied profile photograph location
assets/images/screenshots/ Supplied screenshots and project visuals
assets/images/screenshots/cpp-*-concept.svg Purpose-made desktop UI illustrations
assets/images/screenshots/it-support-technical-visual.svg IT support concept illustration
assets/documents/certificates/ Original certificate PDF location
assets/documents/cv/       CV PDF location
assets/icons/              Favicon
```

## Personal files and details

- The supplied photo is at `assets/images/profile/profile.jpg` and is used in the Overview and About views. The original file is retained as `my image.jpg`.
- The supplied certificate is copied to `assets/documents/certificates/IT_Essentials_8.pdf`. The Certificate view detects the file and exposes its PDF link.
- The supplied CV is copied to `assets/documents/cv/cv.pdf` and linked from the sidebar and CV view.
- Supplied screenshots for the spa site, New Year countdown, and F&B customer/admin views are used in featured project layouts and detail galleries. Click a preview to open the larger lightbox view. The original screenshots are displayed without cropping.
- No verified C++ application screenshots or accessible repository source files were available. Each C++ project has its own desktop-interface concept illustration with a persistent label stating that it is illustrative, not an application screenshot. These visuals do not claim to reproduce verified features.
- No personal IT Support photograph was found among the supplied assets. The IT Support view uses a purpose-made technical concept illustration, not a stock workplace photo or depiction of a specific incident.
- Student Management and Bus Ticket Booking repository README and common source paths returned 404 during inspection. Their descriptions only use details in the supplied brief. Hotel Management, spa, New Year, and F&B descriptions were checked against their repository README content.

## Update projects

Edit `data/projects.js` to change descriptions, technologies, repository URLs, live demo URLs, admin links, and detail text. Keep `demo` empty for projects without a live site. Each detail page uses the matching `detail` filename from its project object.

To add a project, add a data object and an HTML detail page based on one of the existing pages. The shared renderer matches a page by project `id` or its `detail` filename.

## Contact form

The Contact section displays the supplied email and phone number, includes direct email, phone, Telegram, and GitHub links, and validates the message fields. Actual form delivery uses a Formspree endpoint and is not active until an endpoint is configured in `data/contact-config.js`. Create a Formspree form with `sourvireakbothboeut@gmail.com` as its verified recipient, then set `contactFormEndpoint` to the provided `https://formspree.io/f/<form-id>` URL. No private API key belongs in this static site. Formspree uses the submitted `email` field for Reply-To; the form includes a `_gotcha` honeypot. The send handler shows loading, success, and failure states, and clears fields only after a successful response.

## Deploy

### GitHub Pages

Push this folder to a GitHub repository, then enable Pages for the repository root. No build command is required.

### Vercel

Import the repository, set the project root to the repository root, leave the build command empty, and set the output directory to `.`.

The project uses relative asset and page paths. Google Fonts and Tailwind CDN need an internet connection. The theme uses saved light/dark preference and the system theme on first visit. Scroll reveals respect reduced-motion settings.
