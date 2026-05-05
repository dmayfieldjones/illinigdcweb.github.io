# Legacy site snapshot (local only)

This folder holds an **offline copy** of the old public site at `illinigreatdaneclub.com`, generated for **inventory and migration planning**. It is **not** meant to be the live club website.

## Why mirror?

- Search and compare old pages against the new GitHub Pages site without clicking the live server.
- Decide what to **rewrite**, what to **link as PDF**, and what to **leave behind**.

## How to create / refresh the mirror

From the repo root:

```bash
chmod +x scripts/mirror-legacy-illinigdc.sh
./scripts/mirror-legacy-illinigdc.sh
```

Optional: deeper crawl (slower):

```bash
DEPTH=10 ./scripts/mirror-legacy-illinigdc.sh
```

Output path: `legacy-site-mirror/wget-mirror/www.illinigreatdaneclub.com/`

Browse locally (relative links work better over HTTP):

```bash
cd legacy-site-mirror/wget-mirror/www.illinigreatdaneclub.com
python3 -m http.server 8766
# open http://127.0.0.1:8766/
```

## Git / privacy

The **crawled files are gitignored** so the repo stays small and you do not accidentally republish old assets. Only this `README.md` is tracked.

## Archive strategy (new site vs old content)

Goals you described: **new-member-focused** main site, **no patchy / sporadic** legacy crumbs mixed into primary navigation.

Reasonable patterns:

| Approach | Best for |
|----------|----------|
| **Offline mirror only** (this folder) | Board reference, migration checklist, no public “museum” |
| **Single “Archive” page** on the new site | Short explanation + links to **curated** PDFs in `files/` (premium lists, one historical article) |
| **Separate repo or branch** “illini-archive” | Lots of HTML/PDF history; optional GitHub Pages at a path like `/archive/` |
| **ZIP on Google Drive / club records** | Full mirror + originals for officers; nothing public |

Avoid copying dozens of legacy `.html` pages into the new repo unless the board explicitly wants them online; prefer **one summary page** plus **hand-picked** documents.

## Legal / courtesy

Mirroring is for **internal club use** during migration. Respect copyrights on photos and articles; the new site should use **club-owned or licensed** material only.
