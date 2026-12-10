# BKroot AI Software Solutions — Premium Static Website

A responsive, read-only public website built with HTML, CSS and Vanilla JavaScript.

## Design and features
- Premium corporate + education-focused visual design.
- Layered hero illustration with CSS perspective and 3D depth.
- Hover tilt on course and career cards for pointer devices.
- Scroll-reveal transitions, animated accents, gradient surfaces and layered shadows.
- Responsive navigation and layouts for desktop, tablet and mobile.
- Four course detail pages generated from the bundled catalogue data.
- Eighteen career paths with individual role pages and learning roadmaps.
- Two-session fresher stream guidance and interactive student workbook.
- Student workbook data can be saved in the learner's own browser and exported as JSON.
- SEO metadata, favicon, social artwork, manifest, 404 page and deployment headers.

## Run locally
1. Extract the ZIP.
2. Open a terminal in the `BKroot-Static-Website` folder.
3. Run:

   ```bash
   python -m http.server 5500
   ```

4. Open `http://localhost:5500` in your browser.

## Public content and editing
- The public Admin Dashboard, Admin Editor, direct-edit toolbar and website-content import/export controls have been removed.
- Visitors cannot change the public course catalogue or career content through the website UI.
- Public content is bundled in `js/data.js` and the relevant HTML/JS files. To make changes, edit the source files and redeploy.
- Student workbook fields remain editable because they are the learner's own answers and planning notes. They do not modify public website content.
- The site is static and has no backend, database or server-side authentication.

## Important launch checks
- Confirm course fees, syllabus, schedule, delivery mode, certificate policy and enrollment process with BKroot.
- Add verified BKroot email, phone, WhatsApp and social profile details before launch.
- The enquiry form is currently a front-end demo. It does not send or store enquiries. Connect a secure form service or backend before accepting live enquiries.
- Replace the placeholder domain in `sitemap.xml.template` with the real verified domain before publishing a sitemap.
- `scripts/preflight.py` checks local HTML references. It does not replace browser testing or a live deployment test.
- `_headers` is compatible with Netlify; GitHub Pages does not apply it.
- Motion respects the user's reduced-motion preference. The 3D pointer tilt is disabled on touch devices.

## Validation
Run:

```bash
python scripts/preflight.py
```

JavaScript syntax can be checked with:

```bash
for f in js/*.js; do node --check "$f"; done
```


## BKroot brand refresh
- The supplied transparent BKroot logo is used across the site.
- Dark/light theme toggle is available on all main pages.
- Course cards use remote Unsplash image URLs; an internet connection is required to load those photos.
- Enquiry and student-guidance submissions use FormSubmit AJAX to `martin9gabrial@gmail.com`.
- On first use, FormSubmit may send an activation email to the destination inbox. The owner must verify/activate the endpoint before submissions are delivered.
- Student guidance answers are not stored in localStorage and there are no workbook download or print controls. A static website cannot technically prevent screenshots, developer tools, or manual copying. For stronger confidentiality, use a backend with authentication, access control, retention rules and server-side submission handling.
- Office location opens the Google Maps link supplied by BKroot. Phone: +91 62638 33027.
