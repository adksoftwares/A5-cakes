# A5 Cakes Website

A premium, responsive cake bakery website for A5 Cakes.

## Included
- Responsive customer-facing homepage and cake gallery
- Category filters and cake enquiry actions
- Custom cake request form with occasion, date, quantity, flavour, colours, notes and reference-photo selection
- WhatsApp message composer for selected cake enquiries and custom orders
- Social profile links for Instagram, Facebook, TikTok and YouTube
- A local-preview studio page for editing sample gallery content and contact settings
- Accessible labels, keyboard-friendly controls and mobile navigation

## Run locally
Open `index.html` in a browser, or serve this folder with any static web server.

## WhatsApp setup
The WhatsApp business number has not yet been supplied. Add the A5 Cakes number in international format (country code + number, digits only) to the `whatsapp` setting in `app.js` before publishing. Example format only: `16045551234`.

The admin page currently stores edits in the current browser's localStorage. It is a local preview tool, not a secure multi-user admin system. Changes made there do not automatically update the public website for other visitors.

## Important production requirements
This repository currently contains the website frontend. Before treating it as a production ordering system:
1. Configure the verified A5 Cakes WhatsApp Business number in `app.js`.
2. Replace demo gallery photos with A5 Cakes' own approved cake photos and confirm permission to use every image.
3. Connect a secure backend/database and owner authentication if the owner needs to manage the live gallery from any device or retain order enquiries.
4. Deploy on a hosting provider and connect the business domain.
5. Confirm the bakery's location, service area, lead time, order policy and contact details.

No online payment or payment gateway is included. A WhatsApp message is an enquiry; the order is confirmed only after A5 Cakes responds.

## Social links
- Instagram: https://www.instagram.com/a5cakes.ca/
- Facebook: https://www.facebook.com/share/19cEZfagSD/
- TikTok: https://www.tiktok.com/@a5cakesbc
- YouTube: https://youtube.com/@a5cakes
