# Luxury Wedding Day Website

A complete frontend wedding invitation site: HTML5, Tailwind CSS, vanilla JavaScript, Lucide icons, Google Fonts.
Three languages (Kurdish Sorani, Arabic, English) with RTL/LTR switching.

## Run locally
1. Unzip the folder.
2. Open `index.html` in a browser, or serve it: `python3 -m http.server 8080` and visit http://localhost:8080
3. Tailwind CSS (compiled) and Lucide icons are bundled. Only Google Fonts and the Unsplash photos need an internet connection.

Open with `?lang=ckb`, `?lang=ar` or `?lang=en` to preselect a language.

## Customize (everything lives in `js/translations.js`)
- **Top of the file (`window.WEDDING`)**: date, time, timezone offset, map query or your own Google Maps / directions links, hero and venue images, gallery photos, schedule times and icons, guideline icons, default language.
- **`window.I18N`**: names, city, venue name, address and every text, per language. Edit the `b` (bride) and `g` (groom) values in all three languages.
- Images: use an Unsplash id (`photo-...`) or a local path such as `assets/images/hero.jpg`. Broken images fall back to a plain champagne placeholder.
- Icons: any name from https://lucide.dev/icons works in `schedule` and `rules`.
- Colors and fonts: `tailwind.config.js` and the variables at the top of `css/style.css`.
- Inline English text in `index.html` is only the pre-JavaScript fallback; the live text comes from `translations.js`.

## Structure
```
wedding-website/
├── index.html
├── assets/ (images, icons, fonts)
├── css/ (style.css, envelope.css)
├── js/ (main.js, countdown.js, envelope.js, translations.js)
└── README.md
```

## Production notes
- After changing Tailwind classes, rebuild the stylesheet: `npm install` then `npm run build` (use `npm run watch` while editing).
- Replace the Unsplash placeholders with your own optimized photos (WebP, around 1600px wide).
- Have a native speaker review the Kurdish and Arabic texts before sending invitations.

## Opening invitation (envelope)
- Shown first; the site stays hidden until the visitor clicks "Enter Our Wedding Website". Use the round arrow button (bottom corner) to replay it.
- In `js/translations.js`: `intro.enabled`, `intro.particles`, `initials` (wax seal text) and the names, date, time and city all feed the envelope and card. `?intro=0` skips it.
- Sound effects are synthesized in the browser, off by default, toggled with the speaker button. Reduced-motion users get the same sequence without animation.

## Notes
- The sample date 20 June 2027 falls on a Sunday; the weekday is calculated automatically from `date` in `js/translations.js`. Change the date to 19 June 2027 if the wedding is on a Saturday.
