# Jaswant Singh — Portfolio

Static portfolio for video editing, graphic design and UI/UX. The site uses HTML, CSS and vanilla JavaScript with local fonts, icons and media.

## Preview

Run `python -m http.server 8000 --bind 127.0.0.1` here, then open http://127.0.0.1:8000/.

## Edit

- Update the profile, contact destinations and projects in `details.js`. The first three video projects also appear in the home carousel.
- Shared navigation and profile rendering use `shared.js`. Project galleries use `app.js`.
- Theme and animation files are `mint.css` and `mint.js`.
- Contact buttons open email or WhatsApp drafts. The visitor sends the message from their chosen app.

## Deployment

Import the repository into Vercel with the Other preset. Use the repository root, no build command and no dependencies. The production branch is `main`.
