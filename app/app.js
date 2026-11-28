// DealTruth Friday — rendering, search, filters, sorting and the
// cross-store comparison table. All prices come from deals.js; every
// percentage and dollar saving is computed here from sale and usual,
// so a card can never show a discount its two prices do not support.
const VERDICT_RANK = { NEW: 0, STRONG: 1, FAIR: 2, WEAK: 3 };
const VERDICT_LABEL = { NEW: "NEW LOW", STRONG: "STRONG", FAIR: "FAIR", WEAK: "WEAK" };

const COMPARE = [
  { name: "Apple AirPods Pro 3", cells: { Amazon: "$149", Walmart: "$149", "Best Buy": "$149.99", Target: null, "Apple Store": "$249 + $50 gift card" } },
  { name: "Nintendo Switch 2 + Mario Kart World bundle", cells: { Amazon: "$499.99", Walmart: "$499.99", "Best Buy": null, Target: "$499.99", "Apple Store": null } },
  { name: "Apple MacBook Air 13-inch M5, 16GB / 512GB", cells: { Amazon: "$999", Walmart: null, "Best Buy": "$999", Target: null, "Apple Store": "$1,299 + $200 gift card" } },
  { name: "Apple Watch Series 12 42mm GPS", cells: { Amazon: "$299", Walmart: null, "Best Buy": "$299", Target: null, "Apple Store": "$399 + $50 gift card" } },
  { name: "Dyson Airwrap i.d. Multi-Styler — also $499.99 at Costco", cells: { Amazon: "$499", Walmart: null, "Best Buy": null, Target: null, "Apple Store": null } },
];

function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
}
function pctOf(d) { return Math.round((d.usual - d.sale) / d.usual * 100); }
function savedOf(d) { return d.usual - d.sale; }
function storeUrl(d) {
  const q = encodeURIComponent(d.n);
  if (d.st === "Amazon") return "https://www.amazon.com/s?k=" + q;
  if (d.st === "Best Buy") return "https://www.bestbuy.com/site/searchpage.jsp?st=" + q;
  if (d.st === "Walmart") return "https://www.walmart.com/search?q=" + q;
  if (d.st === "Target") return "https://www.target.com/s?searchTerm=" + q;
  if (d.st === "Costco") return "https://www.costco.com/CatalogSearch?dept=All&keyword=" + q;
  if (d.st === "LEGO.com") return "https://www.lego.com/en-us/search?q=" + q;
  return "https://www.apple.com/us/search/" + q;
}
function sortDeals(list, mode) {
  const out = list.slice();
  if (mode === "saved") out.sort((a, b) => savedOf(b) - savedOf(a));
  else if (mode === "pct") out.sort((a, b) => pctOf(b) - pctOf(a));
  else if (mode === "price") out.sort((a, b) => a.sale - b.sale);
  else out.sort((a, b) => (VERDICT_RANK[a.v] - VERDICT_RANK[b.v]) || (savedOf(b) - savedOf(a)));
  return out;
}
function cardHtml(d, hero) {
  const pct = pctOf(d);
  const saved = savedOf(d);
  const saveText = saved > 0 ? "Save " + money(Math.round(saved * 100) / 100) : "No price cut";
  return "<article class=\"card" + (hero ? " hero" : "") + "\">"
    + "<div class=\"top\"><span>" + d.c + "</span><span>" + d.st + "</span></div>"
    + "<h3>" + d.n + "</h3><p class=\"spec\">" + d.s + "</p>"
    + "<div class=\"price\"><span class=\"sale\">" + money(d.sale) + "</span>"
    + "<span class=\"was\">" + money(d.usual) + "</span>"
    + "<span class=\"pct\">-" + pct + "%</span>"
    + "<span class=\"saved\">" + saveText + "</span></div>"
    + "<p class=\"why\"><span class=\"b " + d.v.toLowerCase() + "\">" + VERDICT_LABEL[d.v] + "</span> " + d.why + "</p>"
    + "<p class=\"meta\">Checked " + d.chk + " 2026 · Source: " + d.src + "</p>"
    + "<a class=\"link\" href=\"" + storeUrl(d) + "\">View at " + d.st + " ↗</a></article>";
}
function renderHeroes() {
  // Curated openers: the three new lows shoppers recognise first —
  // the $149 earbuds, the $169.99 headphones, the $999 laptop.
  const pick = (pred) => DEALS.find(pred);
  const top = [
    pick((d) => d.n === "Apple AirPods Pro 3" && d.st === "Amazon"),
    pick((d) => d.n === "Sony WH-1000XM5"),
    pick((d) => d.n === "Apple MacBook Air 13-inch M5" && d.st === "Amazon" && d.s.indexOf("512GB") !== -1),
  ].filter(Boolean);
  document.getElementById("heroRow").innerHTML = top.map((d) => cardHtml(d, true)).join("");
}
function renderChips(state) {
  const cats = ["All"].concat(Array.from(new Set(DEALS.map((d) => d.c))).sort());
  document.getElementById("catChips").innerHTML = cats.map((c) =>
    "<button type=\"button\" class=\"chip" + (state.cat === c ? " on" : "") + "\" data-cat=\"" + c + "\">" + c + "</button>").join("");
  document.querySelectorAll("#catChips .chip").forEach((b) => b.addEventListener("click", () => {
    state.cat = b.dataset.cat; renderChips(state); applyFilters(state);
  }));
}
function renderStores(state) {
  const stores = ["All stores"].concat(Array.from(new Set(DEALS.map((d) => d.st))).sort());
  document.getElementById("storeSel").innerHTML = stores.map((s) =>
    "<option" + (state.store === s ? " selected" : "") + ">" + s + "</option>").join("");
}
function applyFilters(state) {
  const q = state.q.trim().toLowerCase();
  let list = DEALS.filter((d) => {
    if (state.cat !== "All" && d.c !== state.cat) return false;
    if (state.store !== "All stores" && d.st !== state.store) return false;
    if (state.verdict && d.v !== state.verdict) return false;
    if (pctOf(d) < state.min) return false;
    if (q && (d.n + " " + d.s + " " + d.st + " " + d.c).toLowerCase().indexOf(q) === -1) return false;
    return true;
  });
  list = sortDeals(list, state.sort);
  document.getElementById("grid").innerHTML = list.map((d) => cardHtml(d, false)).join("");
  document.getElementById("emptyNote").hidden = list.length > 0;
  document.getElementById("countLine").textContent = "Showing " + list.length + " of " + DEALS.length + " deals";
}
function renderCompare() {
  const stores = ["Amazon", "Walmart", "Best Buy", "Target", "Apple Store"];
  document.getElementById("compareBody").innerHTML = COMPARE.map((row) => {
    const nums = stores.map((s) => row.cells[s] ? parseFloat(row.cells[s].replace(/[^0-9.]/g, "")) : null);
    const best = Math.min.apply(null, nums.filter((n) => n !== null));
    const cells = stores.map((s, i) => {
      const v = row.cells[s];
      if (!v) return "<td>—</td>";
      const isBest = nums[i] === best;
      return "<td" + (isBest ? " class=\"best\"" : "") + ">" + v + (isBest ? " <span class=\"star\">★ best</span>" : "") + "</td>";
    }).join("");
    return "<tr><th scope=\"row\">" + row.name + "</th>" + cells + "</tr>";
  }).join("");
}
function readParams(state) {
  const p = new URLSearchParams(location.search);
  if (p.get("q")) { state.q = p.get("q"); document.getElementById("searchBox").value = state.q; }
  if (p.get("cat")) state.cat = p.get("cat");
  if (p.get("store")) state.store = p.get("store");
  if (p.get("min")) { state.min = parseInt(p.get("min"), 10) || 0; document.getElementById("minSel").value = String(state.min); }
  if (p.get("verdict")) { state.verdict = p.get("verdict"); document.getElementById("verdictSel").value = state.verdict; }
  if (p.get("sort")) { state.sort = p.get("sort"); document.getElementById("sortSel").value = state.sort; }
  return p.get("view");
}
document.addEventListener("DOMContentLoaded", () => {
  const state = { q: "", cat: "All", store: "All stores", min: 0, verdict: "", sort: "best" };
  const view = readParams(state);
  renderHeroes();
  renderChips(state);
  renderStores(state);
  renderCompare();
  applyFilters(state);
  document.getElementById("searchBox").addEventListener("input", (e) => { state.q = e.target.value; applyFilters(state); });
  document.getElementById("storeSel").addEventListener("change", (e) => { state.store = e.target.value; applyFilters(state); });
  document.getElementById("minSel").addEventListener("change", (e) => { state.min = parseInt(e.target.value, 10); applyFilters(state); });
  document.getElementById("verdictSel").addEventListener("change", (e) => { state.verdict = e.target.value; applyFilters(state); });
  document.getElementById("sortSel").addEventListener("change", (e) => { state.sort = e.target.value; applyFilters(state); });
  if (view === "compare") {
    // Compare view: show the header, the verdict legend and the
    // comparison table only, so the table fills the screenshot.
    const sections = document.querySelectorAll("main > section");
    [1, 2, 3].forEach((i) => { if (sections[i]) sections[i].style.display = "none"; });
    const el = document.getElementById("compareTable");
    if (el) el.scrollIntoView();
  }
});
