# django.email

A static landing page and long-form guide for sending email with Django.

The site targets the domain `django.email` and runs on GitHub Pages, so its IP
is separate from `relays.to`. The page links to `https://relays.to` from the
guide, calls to action, and footer.

## What is inside

- `index.html`: the landing page and full guide. It is self-contained and needs no build step.
- `404.html`: the custom not-found page.
- `CNAME`: the GitHub Pages custom domain, set to `django.email`.
- `.nojekyll`: tells GitHub Pages to serve files as-is.
- `robots.txt` and `sitemap.xml`: basic search engine files.
- `site.webmanifest`: web app metadata.
- `assets/css/site.css`: layout, typography, theme tokens, and article styles.
- `assets/css/basecoat.min.css`: vendored BasecoatUI component base.
- `assets/js/site.js`: theme toggle, copy buttons, reading progress, and table of contents highlighting.
- `assets/fonts/`: self-hosted Fira Sans, Fira Code, and Space Mono files with their OFL licenses.
- `assets/img/`: favicon, app icon, relay mark, and the 1200x630 Open Graph image.
- `THIRD_PARTY_NOTICES.md`: license notes for Basecoat and the fonts.

The page loads no analytics, no cookies, and no third-party scripts.

## Preview locally

Run a static file server from this folder:

```bash
python3 -m http.server 8765
```

Open `http://localhost:8765/`.

## Publish to GitHub Pages

Pick the owner first. Use the `relays-to` organization if the site should live
with the relay brand. Use `codingjoe` if it should live under the personal
account. The repository name can be `django.email` in both cases.

GitHub Pages on the free plan requires a public repository. The repository can
start private for review. Make it public before you enable Pages, or use a plan
that supports private Pages.

1. Create a repository named `django.email` under the chosen owner. It can be
   private while the pull request is under review.
2. Push the contents of this folder to the `main` branch.
3. Make the repository public if your plan requires it for GitHub Pages.
4. Open the repository settings, then **Pages**.
5. Set **Source** to **Deploy from a branch**, branch `main`, folder `/ (root)`.
6. Under **Custom domain**, enter `django.email` and click **Save**. The `CNAME`
   file in this folder already contains `django.email`.
7. Enable **Enforce HTTPS** after GitHub finishes issuing the certificate. This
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
domain. The landing page only needs web DNS records.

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

The page links to `https://relays.to` in the guide, calls to action, and footer.
The links are normal editorial links. Do not add `rel="nofollow"` or
`rel="sponsored"` if the links should count for search rankings. Keep the
content useful and specific to Django email so the page earns its place.

## Editing the page

The page is static HTML, so you can edit `index.html` directly.

Keep these details in sync when you change the content:

- The canonical URL, Open Graph URL, and Twitter image use `https://django.email/`.
- `CNAME` contains `django.email`.
- The stats bar lists the number of packages and code examples. Update it if
  you add or remove packages or code blocks.
- The package table and package cards include versions and GitHub star counts.
  The current snapshot is December 2026.
- The hero and call-to-action code blocks repeat the relay SMTP configuration.
  Update both if relay's host or port requirements change.

## Local checks

Open the page in a browser and verify:

- Light and dark themes switch correctly.
- Code blocks copy to the clipboard.
- Table of contents links jump to the right sections.
- Tables scroll horizontally on a narrow screen.
- `404.html` renders at `/404.html`.
