# Illini Great Dane Club (static site)

Plain HTML, CSS, and vanilla JS — no build step.

## Local development

There is no Node build step; `package.json` exists only so you can run a local server with Yarn or npm:

```bash
cd IlliniGDCWeb.github.io
yarn dev
# or: npm run dev
# or: python3 -m http.server 8765
```

Then open the URL printed in the terminal (by default the first free port from **8765** upward). The helper `scripts/serve.py` avoids `Address already in use` when another app already took a port.

You can still run `python3 -m http.server 9000` by hand if you prefer a fixed port ([http://localhost:9000](http://localhost:9000)).

The shared navigation loads via `fetch()` from `partials/`. Browsers block `fetch()` to local files when you open `index.html` directly (`file://`), so you need a local HTTP server. `python3 -m http.server` is enough.

## Project layout

- `partials/nav.html` / `partials/footer.html` — injected by `js/main.js`
- `css/styles.css` — design tokens and layout
- `images/` — club photos (add files here; use `<img src="images/…">` when replacing `.photo` placeholders)
- `files/` — PDFs, premium lists, past catalogs

## Homepage content

The homepage markup matches the `igdc-rbw.html` prototype (hero through join band), with shared nav/footer loaded from `partials/` by `js/main.js`.

## Membership application email

Online submissions use [FormSubmit](https://formsubmit.co/) (free tier): set `window.IGDC_MEMBERSHIP_EMAIL` in `js/site-config.js` to the inbox that should receive applications. The first submission triggers a one-time confirmation email to that address. Until the email is set, the submit button stays disabled and visitors can use the PDF download on the Membership page.

The `membership.html` form fields follow the board-approved PDF (`files/IlliniMembershipApplication.pdf`, revised 11/20/24). If the PDF is revised again, update the form and homepage copy to match.

## Patron program (optional)

Set `window.IGDC_PATRON_PROGRAM_URL` in `js/site-config.js` to wherever people become patrons (Patreon, Givebutter, a form, etc.). The homepage **Patron program** block (`#support`) shows a **Become a patron** button when this is non-empty; otherwise visitors see a note to contact officers. `js/main.js` wires every `a.igdc-patron-link` after nav/footer load. If `IGDC_PATRON_PROGRAM_URL` is empty, the older `IGDC_PATREON_URL` name is still read for backward compatibility.

## Legacy site (inventory only)

To pull a **local offline copy** of the old `illinigreatdaneclub.com` site for migration planning (not for publishing), see [`legacy-site-mirror/README.md`](legacy-site-mirror/README.md) and run `./scripts/mirror-legacy-illinigdc.sh`. Crawled files stay **out of git** (see `.gitignore`).

## GitHub Pages

Push this folder to a `username.github.io` repo (or enable Pages on a project repo). Nav links use relative `.html` paths and work for project sites at `https://username.github.io/repo-name/`.
