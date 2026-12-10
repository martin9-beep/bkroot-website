# BKroot Static Website — Deployment & Launch Guide

This is a plain HTML/CSS/Vanilla JavaScript website. There is no build command, package installation, backend, database, or server-side admin account.

## 1. Pre-launch checklist

- [ ] Confirm BKroot's legal/public business name and approved logo/brand assets.
- [ ] Confirm the real domain and DNS access. Do not use the placeholder domain in `sitemap.xml.template`.
- [ ] Confirm every course fee, duration, session count, class length, syllabus, schedule, delivery mode, certificate policy and enrollment instruction.
- [ ] Test course and career detail links, the student workbook, JSON export/import, print, and the enquiry `mailto:` flow.
- [ ] Run `python scripts/preflight.py` from this folder.
- [ ] Confirm the website has no private/student data or internal notes before publishing.

## 2. Create the sitemap for the real domain

1. Copy `sitemap.xml.template` to `sitemap.xml`.
2. Replace every `https://YOUR-DOMAIN.example/` URL with the exact canonical HTTPS domain, including the correct trailing-slash convention.
3. Add `Sitemap: https://your-real-domain.example/sitemap.xml` to `robots.txt`.
4. Verify both files open at the deployed domain. Do not publish the template with placeholder URLs.

The current sitemap covers stable landing pages. Individual course/career detail pages are data-driven JavaScript pages; if search indexing of every detail page is a requirement, create crawlable static HTML pages or use a pre-rendering workflow.

## 3. Publish using Netlify (drag and drop)

1. Create/sign in to a Netlify account.
2. In Netlify, open the manual deploy / deploy manually area for a new site.
3. Drag the **contents** of this project folder (the files such as `index.html`, `css/`, `js/`, `assets/`, `_headers`, and `404.html`) into the deploy area. Do not upload only the ZIP file and do not nest the files one extra folder deep.
4. Wait for the deploy to finish and open the generated HTTPS URL.
5. In site settings, add your verified custom domain and follow Netlify's DNS instructions. Do not change DNS until you control the domain.
6. Re-test the site after the custom domain is active.

Netlify recognizes `_headers`; other static hosts may need equivalent header settings. Header rules are not a replacement for secure server-side authentication.

## 4. Publish using GitHub Pages

1. Create a GitHub repository and upload the **contents** of this folder to the repository root.
2. In repository Settings → Pages, select the deployment source/branch and the root folder, then save.
3. Wait for the published HTTPS URL and test all pages.
4. If using a project repository URL (for example `/repository-name/`), confirm relative asset links and navigation work under that path.
5. Configure a custom domain only after verifying ownership and following GitHub's current DNS instructions.

GitHub Pages does not apply Netlify's `_headers` file. Configure any required security headers through a host that supports them or an appropriate proxy/CDN.

## 5. After deployment smoke test

- Open the home page in desktop and mobile widths.
- Open each course and career card and use browser Back.
- Open Student Workbook; complete a sample flow; export JSON; import the JSON; print preview.
- Test contact links with verified values. `mailto:` only opens the visitor's configured email app; it is not a hosted form submission.
- Open `/robots.txt`, `/sitemap.xml`, and a deliberately invalid URL to verify robots, sitemap and 404 behavior.
- Check browser DevTools Console and Network for missing assets or JavaScript errors.
- Check page title, description, HTTPS and social preview metadata.

## 6. Static-site limitations — read before launch

- LocalStorage data is limited to the same browser/device and origin. It does not synchronize across visitors.
- Admin edits do not publish source changes to the hosting provider. Update files and redeploy to change the public site for everyone.
- Student workbooks remain in the student's browser unless the student explicitly exports and shares a file. There is no automatic collection or central student database.
- Enquiry uses `mailto:`. There is no server-side submission, spam filtering, or lead-management system.
- Do not claim course completion guarantees employment. Verify all public course and business claims before launch.


## Premium read-only release



## Public editing and security

## Premium read-only release

The public Admin Dashboard, Admin Editor, direct-edit toolbar and public website-content import controls are removed. Course and career content is read-only in the visitor interface. Learners can still edit and save their own student workbook responses; those responses do not alter public website content. To change the website, update its source files and redeploy.

The enquiry form is currently a front-end demo and does not transmit or store submissions. Configure a verified BKroot email or connect a secure form service before launch.
