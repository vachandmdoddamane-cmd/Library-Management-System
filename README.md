# OpenShelf — Digital Public Library & Book Exchange

A responsive, polished front-end demo for a community digital library and peer-to-peer physical book exchange. Built with plain HTML, CSS and JavaScript so it can be hosted free with GitHub Pages.

## Features
- Responsive landing page and navigation
- Searchable digital book catalogue with category filters
- Community book listing form
- Exchange request demo interactions
- Browser `localStorage` saves books added on the same device/browser
- No build tools or dependencies required

## Run locally
Open `index.html` in a browser. For a local server, use VS Code Live Server.

## Deploy using GitHub Pages
1. Create a GitHub repository, for example `openshelf-library`.
2. Upload `index.html`, `style.css`, `script.js` and this `README.md` to the repository root.
3. Open **Settings → Pages** in the repository.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then click **Save**.
6. Wait for the deployment and open the Pages URL shown in Settings → Pages.

## Important project notes
This is a front-end prototype, not a production library service. User listings are stored only in the visitor's browser and are not shared with other users. Login, verified roles, cloud database, private messaging, real borrow/return tracking, notifications, admin moderation and OCR/ISBN scanning are not connected yet. To support multiple users, connect a backend such as Firebase or Supabase and implement authentication, database security rules and server-side workflows.

Only add e-books or PDFs that are public domain, openly licensed, or that you have permission to distribute. The sample catalogue is illustrative and does not provide actual download links.

## Suggested next development steps
1. Add Firebase/Supabase authentication and database.
2. Create Reader, Donor and Admin roles with access controls.
3. Add real open-access book URLs and an in-browser reader.
4. Add approved-request contact sharing and due-date/return workflows.
5. Add ISBN scanning using a camera and an OCR service.
