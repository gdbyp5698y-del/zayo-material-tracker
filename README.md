# Zayo Material Tracker (view only)

A read-only web page showing Zayo fiber reels, other inventory and the material request log.
It needs no sign-in and no server: just these files on GitHub Pages.

## Files

| File | What it is |
|---|---|
| `index.html` | The tracker page |
| `data.json` | The inventory data the page shows |
| `export-from-sharepoint.js` | Script that makes a fresh `data.json` from SharePoint |

## Put it on GitHub Pages

1. Create a new repository on GitHub (for example `zayo-material-tracker`).
2. Upload `index.html`, `data.json` and `README.md` (Add file → Upload files → Commit).
3. Go to **Settings → Pages**. Under *Build and deployment*, set Source to **Deploy from a branch**, Branch to **main**, folder **/ (root)**, then Save.
4. After a minute the site is live at `https://<your-github-name>.github.io/<repo-name>/`. Send that link.

**Who can see it:** a site published from a public repository can be opened by anyone with the link, and the repository itself (including `data.json`) can be viewed by anyone on GitHub. This data includes names, serial numbers and job locations. To limit access, use a private repository; publishing Pages from a private repository requires a paid GitHub plan (Pro, Team or Enterprise).

## Update the data

1. Sign in to SharePoint and open the ZayoMaterials **Site contents** page.
2. Press **F12**, open the **Console** tab, paste all of `export-from-sharepoint.js`, press Enter.
3. A `data.json` file downloads.
4. In the GitHub repo, upload it (Add file → Upload files), replacing the old one, and commit.

The page shows "Data as of …" with the time the export was made. Viewers just refresh to see new data.

## Notes

- Equipment, the delivery schedule and stock on hand are intentionally left out.
- The page caches the last data it loaded, so it still opens if the connection drops.
