# django.email

A practical guide to sending and receiving email with Django.

The site uses a Django green palette, links to Django email packages, and keeps
every code example on relay's SMTP endpoint or inbound webhooks. It targets the
domain `django.email` and runs on GitHub Pages, so its IP is separate from
`relays.to`.

## What is inside

- `index.html`: overview, quick start, and links to the three guides.
- `sending.html`: Django 6.1 `MAILERS`, relay SMTP, message composition, HTML templates, queues, testing, deliverability, and troubleshooting.
- `receiving.html`: relay MX setup, inbound endpoints, Standard Webhooks verification, message parsing, deduplication, replies, and testing.
- `packages.html`: 20 Django email packages with links, MAILERS notes, and maintenance notes.
- `404.html`: custom not-found page.
- `CNAME`: GitHub Pages custom domain, set to `django.email`.
- `.nojekyll`: serves files as-is on GitHub Pages.
- `robots.txt` and `sitemap.xml`: search engine files for all four pages.
- `site.webmanifest`: web app metadata with Django green theme color.
- `assets/css/site.css`: Django green theme, docs layout, article styles, code blocks, and dark mode.
- `assets/js/site.js`: theme toggle, copy buttons, reading progress, table of contents highlighting, and the header `Open in` menu for ChatGPT, Claude, and Cursor.
- `assets/js/packages.js`: fetches latest releases from the PyPI JSON API and star counts from the GitHub REST API for the overview and package tables. Results are cached in `localStorage` for 6 hours.
- `assets/fonts/`: self-hosted Fira Sans and Fira Code files with their OFL licenses.
- `assets/img/`: Django green favicon, app icon, and 1200x630 Open Graph image.
- `LICENSE`: Creative Commons Attribution-NoDerivatives 4.0 International (CC BY-ND 4.0) for the original site content.
- `THIRD_PARTY_NOTICES.md`: font license notes and trademark notice.

The site loads no analytics, no cookies, no Basecoat, and no third-party scripts. The overview and package pages fetch public package metadata from `pypi.org` and `api.github.com`. No user data is sent beyond those standard GET requests.

## Content rules

Keep these rules when editing:

- Examples use relay for SMTP delivery and inbound webhooks.
- Package links go to package source repositories. Do not add links to other email providers.
- Do not label relay as a sponsor. The Impressum footer link points to https://codingjoe.dev/.
- Use Django green for brand accents. Do not reuse relay's purple and teal landing page style.
- Avoid em dashes and semicolons in prose. Keep headings specific and helpful.
- Latest release versions and star counts come from APIs at runtime. Do not hardcode them into the HTML tables.
- Package rows use `data-package` for the PyPI project name and `data-repo` for the GitHub `owner/repo` path. Keep those attributes in sync when adding or removing packages.
- Keep package descriptions timeless. Do not write version numbers or claims about which Django version a package supports. Let the API-driven table and compatibility snapshot carry current status.
- Technical terms SPF, DKIM, DMARC, MTA-STS, TLS-RPT, and ARC link to relay's know-how pages at `https://relays.to/know-how/<term>/`.

## Preview locally

Run a static file server from this folder:

```bash
python3 -m http.server 8765
```

Open `http://localhost:8765/`. The pages are static HTML, so you can edit them
directly. Package compatibility notes were checked in December 2026. Latest
release versions and GitHub star counts load from APIs at runtime.

## Publish to GitHub Pages

The repository `relays-to/django.email` is private while the pull request is
under review. GitHub Pages on the free plan requires a public repository. Make
the repository public before you enable Pages, or use a plan that supports
private Pages.

1. Merge the pull request into `main`.
2. Make the repository public if your plan requires it for GitHub Pages.
3. Open the repository settings, then **Pages**.
4. Set **Source** to **Deploy from a branch**, branch `main`, folder `/ (root)`.
5. Under **Custom domain**, enter `django.email` and click **Save**. The `CNAME`
   file already contains `django.email`.
6. Enable **Enforce HTTPS** after GitHub finishes issuing the certificate. This
   can take a few minutes, or up to 24 hours.

### DNS at Namecheap

The domain currently uses Namecheap's parking records. Open **Domain List**,
then **Manage**, then **Advanced DNS**. Remove these records if they exist:

- `A` record for `@` pointing to `162.255.119.221` (Namecheap parking)
- `CNAME` record for `www` pointing to `parkingpage.namecheap.com`
- Any `URL Redirect` record for `@` or `www`

Add these records for the apex domain:

| Type | Host | Value | TTL |
| --- | --- | --- | --- |
| A | `@` | `185.199.108.153` | Automatic |
| A | `@` | `185.199.109.153` | Automatic |
| A | `@` | `185.199.110.153` | Automatic |
| A | `@` | `185.199.111.153` | Automatic |
| AAAA | `@` | `2606:50c0:8000::153` | Automatic |
| AAAA | `@` | `2606:50c0:8001::153` | Automatic |
| AAAA | `@` | `2606:50c0:8002::153` | Automatic |
| AAAA | `@` | `2606:50c0:8003::153` | Automatic |

Add this record for the `www` subdomain:

| Type | Host | Value | TTL |
| --- | --- | --- | --- |
| CNAME | `www` | `relays-to.github.io` | Automatic |

If the repository lives under `codingjoe`, use `codingjoe.github.io` for the
`www` CNAME target instead.

Do not add a wildcard `*` record. GitHub recommends against wildcard DNS for
Pages sites because of domain takeover risk.

Do not add MX records for `django.email` unless you plan to receive mail on the
domain. The site only needs web DNS records.

### Verify the domain

Verify `django.email` on GitHub before you rely on the Pages settings. This
protects the domain from takeover if the repository is renamed or deleted.

1. Open the Pages settings for the personal account or the `relays-to`
   organization.
2. Click **Add a domain**, enter `django.email`, and copy the TXT record value.
3. Add a TXT record at Namecheap:
   - Host: `_github-pages-challenge-<owner>.django.email`
   - Value: the token GitHub shows
   - TTL: Automatic
4. Wait for DNS to update, then return to GitHub and click **Verify**.
5. Keep the TXT record in place.

Replace `<owner>` with `relays-to` or `codingjoe`, depending on where you
created the repository.

### Check DNS and HTTPS

Run these checks after the records propagate:

```bash
dig django.email +noall +answer -t A
dig django.email +noall +answer -t AAAA
dig www.django.email +noall +answer -t CNAME
```

The A records should return the four GitHub Pages IPv4 addresses. The AAAA
records should return the four GitHub Pages IPv6 addresses. The `www` CNAME
should return your GitHub Pages hostname.

After DNS is correct, enable **Enforce HTTPS** in the Pages settings. GitHub
Pages serves the apex domain and redirects `www.django.email` to it.

`relays.to` resolves to `188.245.198.157`. GitHub Pages uses its own IP range,
so a link from `django.email` to `relays.to` crosses domains and IPs.

## Backlink notes

The pages link to `https://relays.to` from guide text, relay resource boxes, and
the footer. The links are normal editorial links. Do not add `rel="nofollow"` or
`rel="sponsored"` if the links should count for search rankings. Keep the
content useful and specific to Django email so the pages earn their place.

## Local checks

Open the pages in a browser and verify:

- Light and dark themes switch correctly on all four pages.
- The `Open in` menu opens ChatGPT, Claude, and Cursor with a prompt that points to the canonical page URL.
- Code blocks copy to the clipboard.
- Table of contents links jump to the right sections on sending, receiving, and packages.
- Package tables show latest PyPI versions and GitHub star counts, with exact counts in the tooltip.
- Reloading the package page after the first load reuses the 6-hour `localStorage` cache.
- Tables scroll horizontally on a narrow screen.
- `404.html` renders at `/404.html`.

## License

Original content in this repository, including article text, layout, styles,
and original images, is licensed under the Creative Commons
Attribution-NoDerivatives 4.0 International License (CC BY-ND 4.0). See
`LICENSE` for the full legal code and
https://creativecommons.org/licenses/by-nd/4.0/ for the license summary.

Third-party fonts remain under the SIL Open Font License 1.1 as listed in
`THIRD_PARTY_NOTICES.md`.
