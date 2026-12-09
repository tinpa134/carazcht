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

The site supports Google Tag Manager, direct Google Analytics, and a privacy-friendly GoatCounter view counter.

Google Tag Manager is installed with the container ID `GTM-TBXSZT7G`. To collect visits, configure and publish a Google tag in that container:

1. In Tag Manager, create a **Google tag** using your Google Analytics Measurement ID (starts with `G-`) and set it to fire on all pages.
2. To report chapter navigation too, create a **Custom Event** trigger named `storybook_page_view`, then a Google Analytics event tag using that trigger. Set the event name to `chapter_view`, with `page_title` and `page_location` event parameters mapped to Data Layer Variables of the same names.
3. Submit and publish the container in Tag Manager.

Alternatively, set `google-analytics-id` in `index.html` to a `G-` Measurement ID for direct Analytics tracking instead of Tag Manager. For GoatCounter, set `goatcounter-code` to the site code (the name before `.goatcounter.com`). Chapter navigation is reported as individual reader events.
