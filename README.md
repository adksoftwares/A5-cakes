# A5 Cakes Website

A premium, responsive cake bakery website for A5 Cakes.

## Included
- Responsive customer-facing homepage and cake gallery
- Cake category filters
- Existing cake selection that carries the chosen design into the detailed order form
- Custom cake request form with occasion, required date, quantity, servings, flavour, colours, notes and optional reference-photo reminder
- WhatsApp message composer for selected cake enquiries and custom orders
- Social profile links for Instagram, Facebook, TikTok and YouTube
- Brand favicon, search/social metadata and mobile navigation
- Local preview studio page for sample gallery content and contact settings
- GitHub Actions workflow prepared for GitHub Pages deployment

## Run locally
Open `index.html` in a browser, or serve this folder with any static web server.

## GitHub Pages deployment
The repository includes `.github/workflows/deploy-pages.yml`. To publish:
1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **GitHub Actions** as the source.
4. Open **Actions** and run **Deploy A5 Cakes to GitHub Pages**, or push a new commit to `main`.
5. When the workflow succeeds, GitHub will show the public Pages URL in **Settings → Pages**.

The workflow is ready, but Pages cannot be activated from the repository file editor alone. The repository owner must select GitHub Actions in Settings → Pages once. A custom domain can be connected later after the business confirms its domain.

## WhatsApp setup
The WhatsApp business number has not yet been supplied and is intentionally left unconfigured. When provided, add the verified A5 Cakes number in international format (country code + number, digits only) to `BUSINESS_WHATSAPP` in `app.js`.

The admin page currently stores edits only in the current browser's localStorage. It is a local preview tool, not a secure multi-user admin system. Gallery edits and contact settings made there do not automatically update the live website for other visitors.

## Before accepting real orders
1. Replace all demonstration gallery and hero photos with A5 Cakes' own approved cake photographs. Current Unsplash images are placeholders and are not photos of A5 Cakes' products.
2. Confirm the business location/service area, lead time, delivery or collection options, order policy and customer-facing contact details.
3. If the owner needs to manage the live gallery from any device or retain incoming enquiries, connect a secure backend/database and owner authentication.
4. Configure the verified WhatsApp number once it is supplied.
5. Enable GitHub Pages and confirm the published URL.

No online payment or payment gateway is included. The website prepares an enquiry message; the customer sends it through WhatsApp, and the order is confirmed only after A5 Cakes responds.

## Social links
- Instagram: https://www.instagram.com/a5cakes.ca/
- Facebook: https://www.facebook.com/share/19cEZfagSD/
- TikTok: https://www.tiktok.com/@a5cakesbc
- YouTube: https://youtube.com/@a5cakes
