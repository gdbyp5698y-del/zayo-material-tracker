// Zayo Material Tracker - export data.json from SharePoint
//
// How to use:
// 1. Sign in and open https://networkconnex.sharepoint.com/sites/ZayoMaterials/_layouts/15/viewlsts.aspx
// 2. Press F12 (or Ctrl+Shift+J) to open the browser console.
// 3. Paste this whole file into the console and press Enter.
// 4. A file named data.json downloads. Upload it to the GitHub repo, replacing the old data.json.
//
// Equipment, the delivery schedule and stock-on-hand are left out on purpose.

(async function () {
  const SITE = "/sites/ZayoMaterials";
  const H = { headers: { Accept: "application/json;odata=nometadata" } };
  const lists = {
    Reels: "Reels",
    ReelEvents: "Reel Events",
    Other: "Other Inventory",
    Requests: "Material Requests",
    Materials: "Materials",
    Projects: "Projects",
    Warehouses: "Warehouses",
  };
  const drop = /^(OData_|_|Compliance|FileSystemObjectType|ServerRedirected|ContentTypeId|GUID|AuthorId|EditorId|Attachments|Id$)/;
  const out = {};
  for (const [key, title] of Object.entries(lists)) {
    let url = `${SITE}/_api/web/lists/getbytitle('${title}')/items?$top=2000`;
    let rows = [];
    while (url) {
      const j = await fetch(url, H).then((r) => {
        if (!r.ok) throw new Error(title + ": " + r.status);
        return r.json();
      });
      rows = rows.concat(j.value || []);
      url = j["odata.nextLink"] || null;
    }
    out[key] = rows.map((x) => {
      const o = {};
      for (const [a, b] of Object.entries(x)) {
        if (!drop.test(a) && b !== null) o[a] = b;
      }
      return o;
    });
  }
  const data = { zmt: 1, at: new Date().toISOString(), lists: out };
  const blob = new Blob([JSON.stringify(data)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "data.json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  console.log(
    "data.json downloaded:",
    Object.entries(out).map(([k, v]) => k + " " + v.length).join(", ")
  );
})();
