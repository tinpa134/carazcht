# carazcht

Home of imagination. (Good imagination.)

This project is a small digital storybook built as a single-page reading experience.

## Run locally

From the project folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser.

## Customize

- Edit the chapter list in `script.js`
- Change the visual theme in `styles.css`
- Update the page copy in `index.html`

The site includes `robots.txt` and `sitemap.xml` to help search engines discover it. Search indexing is controlled by each search engine and is not guaranteed.

## Reader analytics

The site can report visits with Google Analytics and a privacy-friendly GoatCounter view counter.

1. Create a Google Analytics 4 property and copy its Measurement ID (for example `G-ABC1234567`).
2. Create a GoatCounter site and copy its site code (the name before `.goatcounter.com`).
3. Add both values to `index.html`:

```html
<meta name="google-analytics-id" content="G-ABC1234567" />
<meta name="goatcounter-code" content="mysite" />
```

The tracking scripts do not run until valid values are configured. Chapter navigation is reported as a page view inside the single-page reader.
