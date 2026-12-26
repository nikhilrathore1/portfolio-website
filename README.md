# Nikhil Rathore | Developer portfolio

[Visit the portfolio](https://nikhilrathore-portfolio.netlify.app/)

A static site built with HTML, CSS and JavaScript. Run `python -m http.server 8000` in the repository root and open [localhost](http://localhost:8000/). No build step is required.

## Editing the site

- Edit the introduction, projects, skills, résumé link and contact details in `index.html`. The homepage no longer reads the legacy projects JSON.
- Theme and responsive layout rules live in `assets/css/style.css`. Navigation, the sample attendance register and form handling live in `assets/js/script.js`.
- Drag the computer or focus it and use the arrow keys. The cover image loads first. On interaction, `assets/js/orbit.js` reads 72 Blender views from `assets/3d/orbit.bin`. Keep the cover and frame bundle together.
- The register on the homepage and the [SAMS demo](https://nikhilrathore-portfolio.netlify.app/attendance/) use separate fictional samples. The [Dart source and build instructions](examples/sams/) cover the full browser demo.

## Contact and deployment

Publish the repository root on Netlify with form detection enabled. After deployment, check for `portfolio-contact` under Forms. Keep the static form name and hidden form-name value identical. The bot-field input is a honeypot.

A local static server does not process submissions. For local tests, mock the POST to / and verify validation, duplicate prevention, error recovery and navigation to `thank-you.html`. Configure email notifications separately in Netlify.

See LICENSE for site terms and the license files in `assets/fonts` for the bundled fonts.
