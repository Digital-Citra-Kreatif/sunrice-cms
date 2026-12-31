import { j as e, a as U, t as s, r as G, l as H } from "./admin-CTGYU8bD.js";
import { c as K, u as n, _ as b } from "./ui-BzV6lfEf.js";
import { E as oe } from "./EntriesPicker-DuX1My1U.js";
import { F as ue } from "./FieldError-C0qjhafp.js";
import { q as de, T as me, r as he, t as ge } from "./TermsPicker-C4kYGxGi.js";
import { V as pe } from "./VersionConflict-BImnDt8Q.js";
import { c as X, r as xe } from "./tree-BdgFD7PS.js";
import { U as fe } from "./UnsavedNote-CbGGjiOJ.js";
import { L as ye } from "./loader-circle-CjVcQmAV.js";
import { P as je } from "./plus-Cn7AaagX.js";
import { L as be, T as ve } from "./tags-RK9FkZvx.js";
import { L as Se } from "./link-2-HefnCw8K.js";
import { S as _e } from "./settings-2-B2-hLaF4.js";
import { P as ke } from "./pencil-BROVvpkc.js";
import { T as Ce } from "./trash-Djw7mwln.js";
const Z = {
  name: "list-indent-decrease",
  size: 24,
  node: [
    ["path", { d: "M21 5H11", key: "us1j55" }],
    ["path", { d: "M21 12H11", key: "wd7e0v" }],
    ["path", { d: "M21 19H11", key: "saa85w" }],
    ["path", { d: "m7 8-4 4 4 4", key: "o5hrat" }]
  ],
  aliases: ["outdent", "indent-decrease"]
};
Z.node;
const Ne = K(Z);
const ee = {
  name: "list-indent-increase",
  size: 24,
  node: [
    ["path", { d: "M21 5H11", key: "us1j55" }],
    ["path", { d: "M21 12H11", key: "wd7e0v" }],
    ["path", { d: "M21 19H11", key: "saa85w" }],
    ["path", { d: "m3 8 4 4-4 4", key: "1a3j6y" }]
  ],
  aliases: ["indent", "indent-increase"]
};
ee.node;
const we = K(ee);
const te = {
  name: "tag",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
        key: "vktsd0"
      }
    ],
    ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
  ]
};
te.node;
const Le = K(te);
let le = 0;
function se(t, a = 0) {
  return t.flatMap(({ children: r, ...i }) => [{ ...i, key: `m${++le}`, depth: a }, ...se(r ?? [], a + 1)]);
}
function Ie(t) {
  const a = [], r = [{ depth: -1, children: a }];
  for (const { key: i, depth: m, ...x } of t) {
    for (; r.length > 1 && r[r.length - 1].depth >= m; ) r.pop();
    const v = { ...x, children: [] };
    r[r.length - 1].children.push(v), r.push({ depth: m, children: v.children });
  }
  return a;
}
function Q(t, a) {
  const r = t[a]?.depth ?? 0;
  let i = a + 1;
  for (; i < t.length && t[i].depth > r; ) i++;
  return i;
}
function ne(t, a, r) {
  const i = Q(t, a);
  return t.map((m, x) => x >= a && x < i ? { ...m, depth: m.depth + r } : m);
}
function Te(t, a, r) {
  const i = t[a], m = t[a - 1];
  return !i || !m || i.depth > m.depth || Math.max(...t.slice(a, Q(t, a)).map((v) => v.depth)) + 1 > r - 1 ? t : ne(t, a, 1);
}
function Fe(t, a) {
  const r = t[a];
  if (!r || r.depth === 0) return t;
  let i = a - 1;
  for (; i > 0 && t[i].depth >= r.depth; ) i--;
  const m = Q(t, a), x = Q(t, i), v = ne(t, a, -1).slice(a, m);
  return [...t.slice(0, a), ...t.slice(m, x), ...v, ...t.slice(x)];
}
function qe(t, a) {
  return [...t.slice(0, a), ...t.slice(Q(t, a))];
}
function O(t) {
  return { key: `m${++le}`, depth: 0, entry_id: null, term_id: null, taxonomy_id: null, collection_id: null, target: null, url: null, labels: {}, new_tab: !1, query: null, ...t };
}
function De(t) {
  return t.url !== null || t.collection_id !== null && (t.query ?? "").trim() !== "" ? "main" : "title";
}
function ae(t) {
  return t.url !== null ? "url" : t.term_id !== null ? "term" : (t.taxonomy_id ?? null) !== null ? "index" : t.entry_id === null && t.collection_id !== null ? "listing" : "entry";
}
function Be(t, a, r) {
  return t.map((i, m) => m === a ? { ...i, entry_id: null, term_id: null, taxonomy_id: null, collection_id: null, url: null, query: null, target: null, ...r } : i);
}
function tt(t) {
  return /* @__PURE__ */ e.jsx(Ee, { ...t }, t.menu.handle);
}
function Ee({ menu: t, items: a, version: r, locales: i, limits: m, terms: x, termTaxonomies: v = [], listings: w, indexes: R = [], can: p, settings: P }) {
  const g = U(`cms/menus/${t.handle}/links`);
  n.useBreadcrumbs([{ label: s("Menus"), href: U("cms/menus") }, { label: t.title }]);
  const [u, C] = b.useState(() => se(a)), [B, f] = b.useState(null), [q, D] = b.useState(null), E = q === null ? null : u[q] ?? null, j = G.useForm({ items: a, version: r }), L = j.errors, [$, z] = b.useState(!1), y = i[0] ?? "en", N = (d) => {
    C(d), z(!0);
  }, I = (d, o) => N(u.map((k, F) => F === d ? { ...k, ...o } : k)), A = (d) => {
    j.processing || (j.transform(() => ({ items: Ie(u).map(re), version: d ? j.data.version : r })), j.put(g, { preserveState: "errors", preserveScroll: !0, onSuccess: () => z(!1) }));
  }, S = () => A(!0), T = (d) => {
    d.preventDefault(), S();
  };
  n.useUnsavedChanges($, p.update ? S : void 0);
  const M = (d) => /* @__PURE__ */ e.jsx(
    n.SortableList,
    {
      items: X(u, d),
      getId: (o) => u[o].key,
      getLabel: (o) => u[o].labels[y] || u[o].target?.title || u[o].url || s("link"),
      disabled: !p.update,
      onReorder: (o) => N(xe(u, d, o)),
      className: d < 0 ? "cms:gap-1" : "cms:mt-1 cms:gap-1 cms:ps-6",
      children: (o, { handle: k, isOverlay: F }) => {
        const c = u[o];
        return /* @__PURE__ */ e.jsxs("div", { className: `cms:rounded-lg cms:border cms:bg-card ${F ? "" : "cms:border-border/70"}`, children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:items-start cms:gap-2 cms:p-2", children: [
            p.update && /* @__PURE__ */ e.jsx("div", { className: "cms:flex cms:h-10 cms:shrink-0 cms:items-center", children: /* @__PURE__ */ e.jsx(n.SortableHandle, { ...k, label: s("Move :title", { title: c.labels[y] || c.target?.title || c.url || s("link") }) }) }),
            /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:min-w-0 cms:flex-1 cms:flex-col cms:gap-2", children: [
              /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-wrap cms:items-center cms:gap-2", children: [
                /* @__PURE__ */ e.jsx(
                  n.Input,
                  {
                    "aria-label": s("Label (:language)", { language: H(y) }),
                    className: "cms:w-full cms:sm:max-w-xs",
                    disabled: !p.update,
                    placeholder: c.target?.title ?? s("Label"),
                    value: c.labels[y] ?? "",
                    onChange: (h) => I(o, { labels: { ...c.labels, [y]: h.target.value } })
                  }
                ),
                /* @__PURE__ */ e.jsx("span", { className: "cms:min-w-32 cms:flex-1 cms:truncate cms:text-sm cms:text-muted-foreground", children: c.url !== null ? c.url : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  c.target ? `${c.target.kind}: ${c.target.title}` : s("Gone"),
                  " ",
                  (!c.target || !c.target.live) && /* @__PURE__ */ e.jsx(n.Badge, { variant: "outline", children: s("Not on the site") })
                ] }) }),
                p.update && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:items-center", children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "cms:mr-2 cms:flex cms:items-center cms:gap-1.5 cms:text-sm", children: [
                    /* @__PURE__ */ e.jsx(n.Checkbox, { checked: c.new_tab, onCheckedChange: (h) => I(o, { new_tab: h }) }),
                    " ",
                    s("New tab")
                  ] }),
                  /* @__PURE__ */ e.jsx(n.Button, { type: "button", variant: "ghost", size: "icon", className: "cms:size-8", "aria-label": s("Change where it links"), title: s("Change where it links"), onClick: () => D(o), children: /* @__PURE__ */ e.jsx(ke, {}) }),
                  /* @__PURE__ */ e.jsx(n.Button, { type: "button", variant: "ghost", size: "icon", className: "cms:size-8", "aria-label": s("Outdent"), disabled: c.depth === 0, onClick: () => N(Fe(u, o)), children: /* @__PURE__ */ e.jsx(Ne, {}) }),
                  /* @__PURE__ */ e.jsx(n.Button, { type: "button", variant: "ghost", size: "icon", className: "cms:size-8", "aria-label": s("Indent"), onClick: () => N(Te(u, o, m.depth)), children: /* @__PURE__ */ e.jsx(we, {}) }),
                  /* @__PURE__ */ e.jsx(n.Button, { type: "button", variant: "ghost", size: "icon", className: "cms:size-8 cms:text-destructive", "aria-label": s("Remove, with what's under it"), onClick: () => N(qe(u, o)), children: /* @__PURE__ */ e.jsx(Ce, {}) })
                ] })
              ] }),
              c.collection_id !== null && c.term_id === null && !c.taxonomy_id && /* @__PURE__ */ e.jsx(
                n.Input,
                {
                  "aria-label": s("Filters"),
                  className: "cms:w-full cms:sm:max-w-md cms:font-mono",
                  disabled: !p.update,
                  placeholder: s("Filters (optional): :example", { example: "filter=value" }),
                  value: c.query ?? "",
                  onChange: (h) => I(o, { query: h.target.value })
                }
              ),
              i.length > 1 && /* @__PURE__ */ e.jsx("div", { className: "cms:flex cms:flex-wrap cms:gap-2", children: i.slice(1).map((h) => /* @__PURE__ */ e.jsx(
                n.Input,
                {
                  "aria-label": s("Label (:language)", { language: H(h) }),
                  className: "cms:w-full cms:sm:max-w-xs",
                  disabled: !p.update,
                  placeholder: De(c) === "title" ? s(":language: its title there, else as :main", { language: H(h), main: H(y) }) : s(":language: as :main", { language: H(h), main: H(y) }),
                  value: c.labels[h] ?? "",
                  onChange: (V) => I(o, { labels: { ...c.labels, [h]: V.target.value } })
                },
                h
              )) })
            ] })
          ] }),
          !F && X(u, o).length > 0 && /* @__PURE__ */ e.jsx("div", { className: "cms:px-2 cms:pb-2", children: M(o) })
        ] });
      }
    }
  );
  return /* @__PURE__ */ e.jsxs("form", { onSubmit: T, className: "cms:flex cms:max-w-5xl cms:flex-col cms:gap-6", children: [
    /* @__PURE__ */ e.jsx(G.Head, { title: t.title }),
    /* @__PURE__ */ e.jsx(
      n.PageHeader,
      {
        title: t.title,
        menu: P ? [{ label: s("Settings"), href: P, icon: /* @__PURE__ */ e.jsx(_e, {}) }] : [],
        back: { href: U("cms/menus"), label: s("Back to menus") },
        actions: p.update && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsxs(n.Button, { type: "button", variant: "outline", disabled: u.length >= m.items, onClick: () => f("entry"), children: [
            /* @__PURE__ */ e.jsx(je, {}),
            " ",
            s("Entry")
          ] }),
          (x === null ? v.length > 0 : x.length > 0) && /* @__PURE__ */ e.jsxs(n.Button, { type: "button", variant: "outline", disabled: u.length >= m.items, onClick: () => f("term"), children: [
            /* @__PURE__ */ e.jsx(Le, {}),
            " ",
            s("Term")
          ] }),
          w.length > 0 && /* @__PURE__ */ e.jsxs(n.Button, { type: "button", variant: "outline", disabled: u.length >= m.items, onClick: () => f("listing"), children: [
            /* @__PURE__ */ e.jsx(be, {}),
            " ",
            s("Listing")
          ] }),
          R.length > 0 && /* @__PURE__ */ e.jsxs(n.Button, { type: "button", variant: "outline", disabled: u.length >= m.items, onClick: () => f("index"), children: [
            /* @__PURE__ */ e.jsx(ve, {}),
            " ",
            s("Taxonomy index")
          ] }),
          /* @__PURE__ */ e.jsxs(n.Button, { type: "button", variant: "outline", disabled: u.length >= m.items, onClick: () => f("url"), children: [
            /* @__PURE__ */ e.jsx(Se, {}),
            " ",
            s("Link")
          ] })
        ] }),
        primary: p.update && /* @__PURE__ */ e.jsxs(n.Button, { type: "submit", disabled: j.processing, children: [
          j.processing && /* @__PURE__ */ e.jsx(ye, { className: "cms:animate-spin" }),
          " ",
          s("Save")
        ] }),
        children: /* @__PURE__ */ e.jsx(fe, { dirty: $ })
      }
    ),
    /* @__PURE__ */ e.jsx(pe, { message: L.version, processing: j.processing, onLoadTheirs: () => G.router.get(g, {}, { preserveScroll: !0 }), onSaveMine: () => A(!1) }),
    /* @__PURE__ */ e.jsx(ue, { message: L.items }),
    Object.keys(L).some((d) => d.startsWith("items.")) && /* @__PURE__ */ e.jsx("p", { role: "alert", className: "cms:text-sm cms:text-destructive", children: s("Some links need fixing: :error", { error: Object.values(L).filter(Boolean)[0] }) }),
    /* @__PURE__ */ e.jsx(n.Card, { className: "cms:p-2", children: u.length === 0 ? /* @__PURE__ */ e.jsx("p", { className: "cms:p-4 cms:text-center cms:text-muted-foreground", children: s("No links yet. Add an entry or a link.") }) : M(-1) }),
    /* @__PURE__ */ e.jsx(
      $e,
      {
        kind: B ?? (E ? ae(E) : null),
        editing: B ? null : E,
        terms: x,
        termTaxonomies: v,
        listings: w,
        indexes: R,
        onClose: () => {
          f(null), D(null);
        },
        main: y,
        onAdd: (d) => {
          if (q !== null && !B) {
            const { entry_id: o, term_id: k, taxonomy_id: F, collection_id: c, url: h, query: V, target: W } = d;
            N(Be(u, q, { entry_id: o, term_id: k, taxonomy_id: F, collection_id: c, url: h, query: V, target: W }));
          } else
            N([...u, d]);
          f(null), D(null);
        }
      }
    )
  ] });
}
function re({ target: t, children: a, ...r }) {
  return { ...r, children: a.map(re) };
}
const Me = () => s("A menu links to entries that already exist: create the page first (Content → Entries), then add it here, or add a web address instead."), He = () => ({ entry: s("Link to an entry"), term: s("Link to a term's page"), listing: s("Link to a listing page"), index: s("Link to a taxonomy's index page"), url: s("Link to an address") }), Pe = () => ({
  entry: s("It follows the entry: its title (unless you give a label) and its address in each language. It shows only while the entry is on the site."),
  term: s("The page listing the term's entries, in each language. Its title is the label unless you give one."),
  listing: s("The collection's listing page, in each language, optionally with filters. The collection's title is the label unless you give one."),
  index: s("The page listing a taxonomy's terms, in each language. The taxonomy's title is the label unless you give one."),
  url: s("A web address, a path on this site (/contact), mailto: or tel:.")
});
function Y(t) {
  const a = t ? ae(t) : null, r = a === "term" ? t?.term_id : a === "index" ? t?.taxonomy_id : a === "listing" ? t?.collection_id : null;
  return {
    kind: a,
    entryId: t?.entry_id ?? null,
    choice: String(r ?? ""),
    page: a === "term" || a === "index" ? String(t?.collection_id ?? "") : "",
    address: t?.url ?? "",
    query: t?.query ?? ""
  };
}
function $e({ kind: t, editing: a = null, terms: r, termTaxonomies: i, listings: m, indexes: x, onClose: v, onAdd: w, main: R }) {
  const [p, P] = b.useState(null), [g, u] = b.useState(""), [C, B] = b.useState(""), [f, q] = b.useState(""), [D, E] = b.useState(""), [j, L] = b.useState(""), [$, z] = b.useState("");
  b.useEffect(() => {
    const l = Y(a);
    P(l.entryId), u(l.choice), L(l.page), z(String((l.kind === "term" ? a?.target?.taxonomy : void 0) ?? i[0]?.id ?? "")), B(l.address), q(""), E(l.query);
  }, [t, a, i]);
  const y = Y(a), N = p !== y.entryId || g !== y.choice || j !== y.page || C !== y.address || D !== y.query || f !== "", I = (l) => {
    u(l), L("");
  }, A = t === "url" && !a, S = r === null ? i.find((l) => String(l.id) === $) : void 0, T = t !== "term" || g === "" ? void 0 : r !== null ? r.find((l) => String(l.id) === g) : S ? { id: Number(g), title: a?.term_id === Number(g) ? a.target?.title ?? "" : "", taxonomy: S.title, pages: S.pages } : void 0, M = T?.pages.find((l) => String(l.collection ?? "") === j) ?? T?.pages[0], d = t === "index" ? x.find((l) => String(l.id) === g) : void 0, o = d?.pages.find((l) => String(l.collection ?? "") === j) ?? d?.pages[0], k = T ?? d, F = T ? M : o, c = C.trim() === "" || de(C.trim()), h = f.trim() ? { [R]: f.trim() } : {}, V = async () => {
    if (t === "entry" && p !== null) {
      const l = await fetch(`${U("cms/entries/picker")}?${he({ ids: [p], collections: [] })}`, { headers: { Accept: "application/json" }, credentials: "same-origin" }), _ = l.ok ? (await l.json()).items[0] : void 0;
      w(O({ entry_id: p, target: _ ? { title: _.title, kind: _.collection, live: _.status === "published" } : null, labels: h }));
    } else if (t === "term" && g !== "") {
      const l = T, _ = M?.collection ?? null, ie = _ === null ? s("Shared page") : M?.title ?? "", ce = l && S ? await fetch(`${U("cms/terms/picker")}?${ge({ taxonomy: S.handle, ids: [l.id] })}`, { headers: { Accept: "application/json" }, credentials: "same-origin" }).then(async (J) => J.ok ? (await J.json()).items[0]?.label ?? l.title : l.title).catch(() => l.title) : l?.title;
      w(O({ term_id: Number(g), collection_id: _, target: l ? { title: ce ?? "", kind: `${l.taxonomy} · ${ie}`, live: !0, ...S ? { taxonomy: S.id } : {} } : null, labels: h }));
    } else if (t === "index" && g !== "" && d) {
      const l = o?.collection ?? null, _ = l === null ? s(":taxonomy · Index page", { taxonomy: d.title }) : s(":taxonomy · :collection index", { taxonomy: d.title, collection: o?.title ?? "" });
      w(O({ taxonomy_id: d.id, collection_id: l, target: { title: d.title, kind: _, live: !0 }, labels: h }));
    } else if (t === "listing" && g !== "") {
      const l = m.find((_) => String(_.id) === g);
      w(O({ collection_id: Number(g), target: l ? { title: l.title, kind: s("Listing page"), live: !0 } : null, labels: h, query: D.trim().replace(/^\?/, "") || null }));
    } else t === "url" && C.trim() !== "" && c && (f.trim() !== "" || !A) && w(O({ url: C.trim(), labels: h }));
  }, W = t === "entry" ? p !== null : t === "url" ? C.trim() !== "" && c && (f.trim() !== "" || !A) : g !== "";
  return /* @__PURE__ */ e.jsx(n.Dialog, { open: t !== null, dirty: N, onOpenChange: (l) => !l && v(), children: /* @__PURE__ */ e.jsxs(
    n.DialogContent,
    {
      className: "cms:max-h-[calc(100dvh-2rem)] cms:overflow-y-auto",
      onEscapeKeyDown: (l) => {
        l.target instanceof HTMLInputElement && l.target.hasAttribute("data-entry-picker-open") && l.preventDefault();
      },
      children: [
        /* @__PURE__ */ e.jsxs(n.DialogHeader, { children: [
          /* @__PURE__ */ e.jsx(n.DialogTitle, { children: a ? s("Change where it links") : t ? He()[t] : "" }),
          /* @__PURE__ */ e.jsx(n.DialogDescription, { children: t ? Pe()[t] : "" })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-3", children: [
          t === "entry" && /* @__PURE__ */ e.jsx(
            oe,
            {
              id: "menu-entry",
              value: p,
              multiple: !1,
              max: null,
              collections: [],
              invalid: !1,
              emptyHint: Me(),
              onChange: (l) => P(typeof l == "number" ? l : null)
            }
          ),
          t === "term" && r === null && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            i.length > 1 && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
              /* @__PURE__ */ e.jsx(n.Label, { htmlFor: "menu-term-taxonomy", children: s("Taxonomy") }),
              /* @__PURE__ */ e.jsxs(n.Select, { value: $, onValueChange: (l) => {
                z(l), I("");
              }, children: [
                /* @__PURE__ */ e.jsx(n.SelectTrigger, { id: "menu-term-taxonomy", children: /* @__PURE__ */ e.jsx(n.SelectValue, { placeholder: s("Choose…") }) }),
                /* @__PURE__ */ e.jsx(n.SelectContent, { children: i.map((l) => /* @__PURE__ */ e.jsx(n.SelectItem, { value: String(l.id), children: l.title }, l.id)) })
              ] })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
              /* @__PURE__ */ e.jsx(n.Label, { htmlFor: "menu-target", children: s("Term") }),
              /* @__PURE__ */ e.jsx(
                me,
                {
                  id: "menu-target",
                  taxonomy: S?.handle ?? null,
                  multiple: !1,
                  max: null,
                  required: !1,
                  invalid: !1,
                  value: g === "" ? null : Number(g),
                  onChange: (l) => I(typeof l == "number" ? String(l) : "")
                }
              )
            ] })
          ] }),
          (t === "term" && r !== null || t === "listing" || t === "index") && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
            /* @__PURE__ */ e.jsx(n.Label, { htmlFor: "menu-target", children: t === "term" ? s("Term") : t === "index" ? s("Taxonomy") : s("Collection") }),
            /* @__PURE__ */ e.jsxs(n.Select, { value: g, onValueChange: I, children: [
              /* @__PURE__ */ e.jsx(n.SelectTrigger, { id: "menu-target", children: /* @__PURE__ */ e.jsx(n.SelectValue, { placeholder: s("Choose…") }) }),
              /* @__PURE__ */ e.jsx(n.SelectContent, { children: t === "term" ? (r ?? []).map((l) => /* @__PURE__ */ e.jsxs(n.SelectItem, { value: String(l.id), children: [
                l.taxonomy,
                ": ",
                l.title
              ] }, l.id)) : (t === "index" ? x : m).map((l) => /* @__PURE__ */ e.jsx(n.SelectItem, { value: String(l.id), children: l.title }, l.id)) })
            ] })
          ] }),
          k && k.pages.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
            /* @__PURE__ */ e.jsx(n.Label, { htmlFor: "menu-term-page", children: s("Page") }),
            /* @__PURE__ */ e.jsxs(n.Select, { value: String(F?.collection ?? "") || "__all", onValueChange: (l) => L(l === "__all" ? "" : l), children: [
              /* @__PURE__ */ e.jsx(n.SelectTrigger, { id: "menu-term-page", children: /* @__PURE__ */ e.jsx(n.SelectValue, {}) }),
              /* @__PURE__ */ e.jsx(n.SelectContent, { children: k.pages.map((l) => /* @__PURE__ */ e.jsx(n.SelectItem, { value: l.collection === null ? "__all" : String(l.collection), children: l.collection === null ? l.title : s(":collection only", { collection: l.title }) }, l.collection ?? "__all")) })
            ] }),
            /* @__PURE__ */ e.jsx("p", { className: "cms:text-sm cms:text-muted-foreground", children: T ? s("The shared page lists the term's entries from every collection; a collection's page only its own.") : s("The shared index lists all the taxonomy's terms; a collection's only those its entries have.") })
          ] }),
          t === "listing" && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
            /* @__PURE__ */ e.jsx(n.Label, { htmlFor: "menu-query", children: s("Filters (optional)") }),
            /* @__PURE__ */ e.jsx(
              n.Input,
              {
                id: "menu-query",
                className: "cms:font-mono",
                value: D,
                placeholder: "filter=value&other=value",
                onChange: (l) => E(l.target.value)
              }
            ),
            /* @__PURE__ */ e.jsx("p", { className: "cms:text-sm cms:text-muted-foreground", children: s("What the listing page's filters put after the ? in its address. Each language's link gets them, and a term may be named by its slug in any language.") })
          ] }),
          t === "url" && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
            /* @__PURE__ */ e.jsx(n.Label, { htmlFor: "menu-url", children: s("Address") }),
            /* @__PURE__ */ e.jsx(
              n.Input,
              {
                id: "menu-url",
                value: C,
                placeholder: s("https://… or /contact"),
                "aria-invalid": !c,
                onChange: (l) => B(l.target.value)
              }
            ),
            !c && /* @__PURE__ */ e.jsx("p", { className: "cms:text-sm cms:text-destructive", children: s("This address could run code; use https://, a path, mailto: or tel:.") })
          ] }),
          !a && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
            /* @__PURE__ */ e.jsx(n.Label, { htmlFor: "menu-label", children: t === "url" ? s("Label") : s("Label (optional)") }),
            /* @__PURE__ */ e.jsx(n.Input, { id: "menu-label", value: f, onChange: (l) => q(l.target.value) })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs(n.DialogFooter, { children: [
          /* @__PURE__ */ e.jsx(n.DialogClose, { asChild: !0, children: /* @__PURE__ */ e.jsx(n.Button, { type: "button", variant: "outline", children: s("Cancel") }) }),
          /* @__PURE__ */ e.jsx(n.Button, { type: "button", onClick: () => {
            V();
          }, disabled: !W, children: a ? s("Change") : s("Add") })
        ] })
      ]
    }
  ) });
}
export {
  tt as default
};
