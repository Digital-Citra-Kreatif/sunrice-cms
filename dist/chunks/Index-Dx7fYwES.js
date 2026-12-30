import { j as e, t as a, r as p, a as T, l as V, s as O } from "./admin-BZq1ckGx.js";
import { c as M, _ as v, u as t } from "./ui-BzV6lfEf.js";
import { E as ae, T as _e, X as le } from "./TermsPicker-B73vRtAy.js";
import { E as $e } from "./ellipsis-BA6pVhi_.js";
import { t as Pe, c as R, m as Le, r as Be } from "./tree-BdgFD7PS.js";
import { D as ze } from "./download-O5RUS1Kt.js";
import { P as ne } from "./plus-Cn7AaagX.js";
import { R as Ee } from "./rotate-ccw-BxpZ9siY.js";
import { T as Ie } from "./trash-Djw7mwln.js";
import { C as Fe } from "./chevron-left-DDGNQO3o.js";
import { C as Re } from "./chevron-right-1BqdTUoX.js";
const re = {
  name: "arrow-down-to-line",
  size: 24,
  node: [
    ["path", { d: "M12 17V3", key: "1cwfxf" }],
    ["path", { d: "m6 11 6 6 6-6", key: "12ii2o" }],
    ["path", { d: "M19 21H5", key: "150jfl" }]
  ]
};
re.node;
const He = M(re);
const ce = {
  name: "arrow-down",
  size: 24,
  node: [
    ["path", { d: "M12 5v14", key: "s699le" }],
    ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
  ]
};
ce.node;
const ie = M(ce);
const oe = {
  name: "arrow-up-down",
  size: 24,
  node: [
    ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
    ["path", { d: "M17 20V4", key: "1ejh1v" }],
    ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
    ["path", { d: "M7 4v16", key: "1glfcx" }]
  ]
};
oe.node;
const de = M(oe);
const me = {
  name: "arrow-up-to-line",
  size: 24,
  node: [
    ["path", { d: "M5 3h14", key: "7usisc" }],
    ["path", { d: "m18 13-6-6-6 6", key: "1kf1n9" }],
    ["path", { d: "M12 7v14", key: "1akyts" }]
  ]
};
me.node;
const Ae = M(me);
const ue = {
  name: "arrow-up",
  size: 24,
  node: [
    ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
    ["path", { d: "M12 19V5", key: "x0mq9r" }]
  ]
};
ue.node;
const he = M(ue);
const xe = {
  name: "columns-3",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M9 3v18", key: "fh3hqa" }],
    ["path", { d: "M15 3v18", key: "14nvp0" }]
  ],
  aliases: ["panels-left-right"]
};
xe.node;
const Ve = M(xe);
const pe = {
  name: "list-filter",
  size: 24,
  node: [
    ["path", { d: "M2 5h20", key: "1fs1ex" }],
    ["path", { d: "M6 12h12", key: "8npq4p" }],
    ["path", { d: "M9 19h6", key: "456am0" }]
  ]
};
pe.node;
const Oe = M(pe);
const ge = {
  name: "list-ordered",
  size: 24,
  node: [
    ["path", { d: "M11 5h10", key: "1cz7ny" }],
    ["path", { d: "M11 12h10", key: "1438ji" }],
    ["path", { d: "M11 19h10", key: "11t30w" }],
    ["path", { d: "M4 4h1v5", key: "10yrso" }],
    ["path", { d: "M4 9h2", key: "r1h2o0" }],
    ["path", { d: "M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02", key: "xtkcd5" }]
  ]
};
ge.node;
const Ue = M(ge);
function je({ title: n, position: c, count: r, onMove: l }) {
  const [d, i] = v.useState(!1), [h, D] = v.useState(""), S = v.useId(), k = /^\d+$/.test(h.trim()) ? Number(h.trim()) : null, x = k !== null && k >= 1, g = (m) => {
    m.preventDefault(), x && (i(!1), l(r !== void 0 ? Math.min(k, r) : k));
  };
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsxs(t.DropdownMenu, { children: [
      /* @__PURE__ */ e.jsx(t.DropdownMenuTrigger, { asChild: !0, children: /* @__PURE__ */ e.jsx(t.Button, { variant: "ghost", size: "icon", "aria-label": a("More ways to move :title", { title: n }), children: /* @__PURE__ */ e.jsx($e, {}) }) }),
      /* @__PURE__ */ e.jsxs(t.DropdownMenuContent, { align: "end", children: [
        /* @__PURE__ */ e.jsxs(t.DropdownMenuItem, { disabled: c === 1, onSelect: () => l("top"), children: [
          /* @__PURE__ */ e.jsx(Ae, {}),
          " ",
          a("Move to top")
        ] }),
        /* @__PURE__ */ e.jsxs(t.DropdownMenuItem, { disabled: c !== void 0 && c === r, onSelect: () => l("bottom"), children: [
          /* @__PURE__ */ e.jsx(He, {}),
          " ",
          a("Move to bottom")
        ] }),
        /* @__PURE__ */ e.jsxs(t.DropdownMenuItem, { onSelect: () => {
          D(c !== void 0 ? String(c) : ""), i(!0);
        }, children: [
          /* @__PURE__ */ e.jsx(Ue, {}),
          " ",
          a("Move to position…")
        ] })
      ] })
    ] }),
    d && /* @__PURE__ */ e.jsx(t.Dialog, { open: !0, onOpenChange: (m) => !m && i(!1), children: /* @__PURE__ */ e.jsx(t.DialogContent, { children: /* @__PURE__ */ e.jsxs("form", { onSubmit: g, className: "cms:flex cms:flex-col cms:gap-4", children: [
      /* @__PURE__ */ e.jsxs(t.DialogHeader, { children: [
        /* @__PURE__ */ e.jsx(t.DialogTitle, { children: a("Move :title", { title: n }) }),
        /* @__PURE__ */ e.jsx(t.DialogDescription, { children: r !== void 0 && c !== void 0 ? a("It's number :position of :count at its level. 1 puts it first.", { position: c, count: r }) : a("Among the entries at its level: 1 puts it first, a number past the last puts it last.") })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-1.5", children: [
        /* @__PURE__ */ e.jsx(t.Label, { htmlFor: S, children: a("Position") }),
        /* @__PURE__ */ e.jsx(
          t.Input,
          {
            id: S,
            type: "number",
            inputMode: "numeric",
            min: 1,
            max: r,
            step: 1,
            autoFocus: !0,
            value: h,
            "aria-invalid": h !== "" && !x,
            onChange: (m) => D(m.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ e.jsxs(t.DialogFooter, { children: [
        /* @__PURE__ */ e.jsx(t.Button, { type: "button", variant: "outline", onClick: () => i(!1), children: a("Cancel") }),
        /* @__PURE__ */ e.jsx(t.Button, { type: "submit", disabled: !x, children: a("Move") })
      ] })
    ] }) }) })
  ] });
}
function Qe({ collection: n, rows: c, hierarchical: r = !1, onError: l }) {
  const d = v.useCallback(
    (x) => Pe(x, (g) => r ? g.parentId : null),
    [r]
  ), [i, h] = v.useState(() => d(c));
  v.useEffect(() => h(d(c)), [c, d]);
  const D = (x, g) => {
    const m = Be(i, x, g), u = R(m, x).map((C) => m[C].id);
    h(m), p.router.post(
      T("cms/entries/reorder"),
      { collection: n, ids: u, parent_id: x < 0 ? null : i[x]?.id ?? null },
      { preserveScroll: !0, preserveState: !0, onError: () => {
        h(d(c)), l?.();
      } }
    );
  }, S = (x, g) => {
    const m = Le(i, x, g === "top" ? 1 : g === "bottom" ? Number.MAX_SAFE_INTEGER : g);
    m && D(m.parent, m.order);
  }, k = (x) => {
    const g = R(i, x), m = new Map(g.map((u, C) => [u, C + 1]));
    return /* @__PURE__ */ e.jsx(
      t.SortableList,
      {
        items: g,
        getId: (u) => i[u].id,
        getLabel: (u) => i[u].title,
        onReorder: (u) => D(x, u),
        className: x < 0 ? "cms:gap-1" : "cms:mt-1 cms:gap-1 cms:pl-6",
        children: (u, { handle: C, isOverlay: j }) => {
          const y = i[u], w = m.get(u) ?? 0;
          return /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:items-center cms:gap-2 cms:rounded-lg cms:border cms:border-border/70 cms:bg-card cms:p-2 cms:text-sm", children: [
              /* @__PURE__ */ e.jsx(t.SortableHandle, { ...C, label: a("Move :title", { title: y.title }) }),
              /* @__PURE__ */ e.jsx("span", { className: "cms:w-8 cms:flex-none cms:text-right cms:text-xs cms:tabular-nums cms:text-muted-foreground", "aria-hidden": "true", children: w }),
              /* @__PURE__ */ e.jsx("span", { className: "cms:min-w-0 cms:flex-1 cms:truncate cms:font-medium", children: y.title }),
              /* @__PURE__ */ e.jsx(ae, { status: y.status, changes: y.changes }),
              !j && g.length > 1 && /* @__PURE__ */ e.jsx(je, { title: y.title, position: w, count: g.length, onMove: (_) => S(u, _) })
            ] }),
            !j && R(i, u).length > 0 && k(u)
          ] });
        }
      }
    );
  };
  return /* @__PURE__ */ e.jsxs(t.Card, { className: "cms:p-2", children: [
    r && /* @__PURE__ */ e.jsx("p", { className: "cms:px-1 cms:pb-1 cms:text-xs cms:text-muted-foreground", children: a("Entries move among those at their level, with what's under them. To put one under another, choose its Parent in its Page settings.") }),
    k(-1)
  ] });
}
function ee(n, c, r) {
  const l = { ...n, ...c }, d = Object.fromEntries(Object.entries(l.terms).filter(([, h]) => h !== "")), i = {};
  return l.search && (i.search = l.search), l.status && (i.status = l.status), l.author && (i.author = l.author), Object.keys(d).length > 0 && (i.terms = d), l.locale && l.locale !== r && (i.locale = l.locale), l.sort && (i.sort = l.sort), i.per_page = l.perPage, i;
}
function Xe(n) {
  const c = new URLSearchParams();
  for (const [r, l] of Object.entries(n))
    if (typeof l == "object")
      for (const [d, i] of Object.entries(l)) c.set(`${r}[${d}]`, i);
    else
      c.set(r, String(l));
  return c.toString();
}
function Ge(n, c) {
  return n === c ? `-${c}` : n === `-${c}` ? "" : c;
}
function Ke(n, c) {
  return n === c ? "asc" : n === `-${c}` ? "desc" : null;
}
function se(n) {
  return [n.search, n.status, n.author, ...Object.values(n.terms)].filter((c) => c !== "").length;
}
const We = 2;
function Je(n, c) {
  return [n.author, ...c.map((r) => n.terms[r] ?? "")].filter((r) => r !== "").length;
}
const H = "__all", Ye = () => [
  { value: "draft", label: a("Drafts") },
  { value: "published", label: a("Live") },
  { value: "scheduled", label: a("Scheduled") },
  { value: "trashed", label: a("Trash") }
];
function hs(n) {
  const { collection: c, entries: r, query: l } = n;
  return t.useBreadcrumbs([{ label: c ? c.title : a("Entries") }]), !c || !r || !l ? /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-4", children: [
    /* @__PURE__ */ e.jsx(p.Head, { title: a("Entries") }),
    /* @__PURE__ */ e.jsx(t.PageHeader, { title: a("Entries"), description: a("There are no collections yet. Create one under Structure → Collections, then come back to write its entries.") })
  ] }) : /* @__PURE__ */ e.jsx(Ze, { ...n, collection: c, entries: r, query: l });
}
function Ze({
  collection: n,
  collections: c,
  entries: r,
  query: l,
  columns: d = [],
  filters: i = { authors: [], taxonomies: [], locales: [] },
  links: h = [],
  manualOrder: D = !1,
  order: S,
  perPageOptions: k = [10, 25, 50, 100],
  preferencesKey: x,
  trashedCount: g = 0,
  can: m
}) {
  const u = T(`cms/collections/${n.handle}/entries`), C = i.locales[0] ?? l.locale, [j, y] = v.useState([]), [w, _] = v.useState(!1), [$, U] = v.useState(void 0);
  v.useEffect(() => {
    S !== void 0 && (U(S), S === null && _(!1));
  }, [S]);
  const Q = () => p.router.reload({ only: ["order"] }), [X, fe] = t.useConfirm(), { setColumns: ve, setPerPage: be } = t.useTablePreferences(x ?? `table.cms.entries.${n.handle}`, { columns: l.columns, perPage: l.perPage });
  v.useEffect(() => y([]), [r]);
  const N = l.status === "trashed", Ce = se(l) > 0, B = [
    ...i.authors.length > 0 ? [{ key: "author", label: a("Author"), value: l.author, options: i.authors, onChange: (s) => b({ author: s }) }] : [],
    ...i.taxonomies.filter((s) => s.terms.length > 0 || s.search).map((s) => ({
      key: `terms-${s.handle}`,
      label: s.title,
      value: l.terms[s.handle] ?? "",
      options: s.terms.map((o) => ({ value: o.value, label: `${"— ".repeat(o.depth)}${o.label}` })),
      onChange: (o) => b({ terms: { ...l.terms, [s.handle]: o } }),
      ...s.search ? { taxonomy: s.handle } : {}
    }))
  ], Ne = B.length > We || B.some((s) => s.taxonomy), G = Je(l, i.taxonomies.map((s) => s.handle)), I = d.filter((s) => l.columns.includes(s.key)), z = v.useRef(l), K = v.useRef(l);
  K.current !== l && (K.current = l, z.current = l);
  const Se = (s = {}) => ee(z.current, s, C), b = (s) => {
    const o = Se(s);
    z.current = { ...z.current, ...s }, p.router.get(u, o, { preserveState: !0, preserveScroll: !0, replace: !0 });
  }, P = N ? m?.delete ? [{ action: "restore", label: a("Restore") }, { action: "delete", label: a("Permanently delete"), danger: !0 }] : [] : [
    ...m?.publish ? [{ action: "publish", label: a("Publish") }, { action: "unpublish", label: a("Unpublish") }] : [],
    ...m?.delete ? [{ action: "trash", label: a("Move to trash"), danger: !0 }] : []
  ], ke = (s, o, f = !1) => {
    const E = () => p.router.post(`${u}/bulk`, { action: s, ids: j }, { preserveScroll: !0 });
    if (f) {
      const De = j.length === 1 ? a(":action: 1 entry?", { action: o }) : a(":action: :count entries?", { action: o, count: j.length });
      X(
        `${De} ${s === "delete" ? a("This can't be undone.") : a("They come off the site; you can restore them.")}`,
        E,
        { label: s === "trash" ? a("Move to trash") : a("Permanently delete"), destructive: !0 }
      );
    } else
      E();
  }, W = async (s) => {
    const o = new Set(l.columns);
    o.has(s) ? o.delete(s) : o.add(s), await ve(d.map((f) => f.key).filter((f) => o.has(f))), p.router.reload({ only: ["entries", "query"] });
  }, J = () => {
    b({ search: "", status: "", author: "", terms: {} });
  }, L = D && !!m?.update, Y = L && r.total > 1, ye = () => {
    U(void 0), _(!0), Q();
  }, Z = w && $?.entries === null, we = !L && n.ordered && !!m?.update && !N && r.total > 1, Te = (s, o) => p.router.post(T(`cms/entries/${s.id}/move`), typeof o == "number" ? { position: o } : { direction: o }, { preserveScroll: !0 }), F = N && !!m?.delete, Me = 1 + I.length + (P.length > 0 ? 1 : 0) + (L ? 1 : 0) + (F ? 1 : 0), q = Xe(ee(l, {}, C));
  return /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-6", children: [
    /* @__PURE__ */ e.jsx(p.Head, { title: n.title }),
    fe,
    /* @__PURE__ */ e.jsx(
      t.PageHeader,
      {
        title: N ? /* @__PURE__ */ e.jsx(t.TrashTitle, { children: n.title }) : n.title,
        primary: m?.create && !N && /* @__PURE__ */ e.jsx(t.Button, { asChild: !0, children: /* @__PURE__ */ e.jsxs(p.Link, { href: `${u}/create`, children: [
          /* @__PURE__ */ e.jsx(ne, {}),
          " ",
          a("New entry")
        ] }) }),
        menu: [
          ...r.total > 0 && m?.export ? [{ label: a("Export CSV"), href: `${u}/export${q ? `?${q}` : ""}`, download: !0, icon: /* @__PURE__ */ e.jsx(ze, {}) }] : [],
          ...h.map((s) => ({ label: s.label, href: s.href, external: s.external, group: s.group }))
        ],
        children: c.length > 1 && /* @__PURE__ */ e.jsxs(t.Select, { value: n.handle, onValueChange: (s) => p.router.get(T(`cms/collections/${s}/entries`)), children: [
          /* @__PURE__ */ e.jsx(t.SelectTrigger, { className: "cms:w-48", "aria-label": a("Collection"), children: /* @__PURE__ */ e.jsx(t.SelectValue, {}) }),
          /* @__PURE__ */ e.jsx(t.SelectContent, { children: c.map((s) => /* @__PURE__ */ e.jsx(t.SelectItem, { value: s.handle, children: s.title }, s.handle)) })
        ] })
      }
    ),
    N && /* @__PURE__ */ e.jsx(t.TrashBanner, { items: a("entries"), onBack: () => b({ status: "" }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2 cms:md:flex-row cms:md:items-start", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:min-w-0 cms:flex-1 cms:flex-wrap cms:items-center cms:gap-2", children: [
        /* @__PURE__ */ e.jsx(t.SearchInput, { value: l.search, onSearch: (s) => b({ search: s }), placeholder: a("Search titles, slugs or #id"), "aria-label": a("Search entries") }),
        /* @__PURE__ */ e.jsx(A, { label: a("Status"), value: l.status, options: Ye(), onChange: (s) => b({ status: s }) }),
        Ne ? /* @__PURE__ */ e.jsxs(t.Popover, { children: [
          /* @__PURE__ */ e.jsx(t.PopoverTrigger, { asChild: !0, children: /* @__PURE__ */ e.jsxs(t.Button, { variant: "outline", children: [
            /* @__PURE__ */ e.jsx(Oe, {}),
            " ",
            a("Filters"),
            G > 0 && /* @__PURE__ */ e.jsx(t.Badge, { variant: "secondary", className: "cms:ml-1 cms:px-1.5", children: G })
          ] }) }),
          /* @__PURE__ */ e.jsx(t.PopoverContent, { align: "start", className: "cms:flex cms:w-80 cms:flex-col cms:gap-3", children: B.map((s) => /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-1.5", children: [
            /* @__PURE__ */ e.jsx(t.Label, { htmlFor: `entry-filter-${s.key}`, children: s.label }),
            s.taxonomy ? /* @__PURE__ */ e.jsx(
              _e,
              {
                id: `entry-filter-${s.key}`,
                taxonomy: s.taxonomy,
                multiple: !1,
                max: null,
                required: !1,
                invalid: !1,
                placeholder: a(":filter: all", { filter: s.label }),
                value: /^\d+$/.test(s.value) ? Number(s.value) : null,
                onChange: (o) => s.onChange(typeof o == "number" ? String(o) : "")
              }
            ) : /* @__PURE__ */ e.jsx(A, { id: `entry-filter-${s.key}`, wide: !0, label: s.label, value: s.value, options: s.options, onChange: s.onChange })
          ] }, s.key)) })
        ] }) : B.map((s) => /* @__PURE__ */ e.jsx(A, { label: s.label, value: s.value, options: s.options, onChange: s.onChange }, s.key)),
        i.locales.length > 1 && /* @__PURE__ */ e.jsxs(t.Select, { value: l.locale, onValueChange: (s) => b({ locale: s }), children: [
          /* @__PURE__ */ e.jsx(t.SelectTrigger, { className: "cms:w-auto cms:min-w-40 cms:max-w-72", "aria-label": a("Language"), children: /* @__PURE__ */ e.jsx(t.SelectValue, {}) }),
          /* @__PURE__ */ e.jsx(t.SelectContent, { children: i.locales.map((s) => /* @__PURE__ */ e.jsxs(t.SelectItem, { value: s, children: [
            V(s),
            s === C ? ` ${a("(main)")}` : ""
          ] }, s)) })
        ] }),
        Ce && /* @__PURE__ */ e.jsxs(t.Button, { variant: "ghost", size: "sm", onClick: J, children: [
          /* @__PURE__ */ e.jsx(le, {}),
          " ",
          a("Clear filters")
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-none cms:flex-wrap cms:items-center cms:gap-2 cms:md:ml-auto", children: [
        j.length > 0 && P.length > 0 && /* @__PURE__ */ e.jsxs("div", { role: "toolbar", "aria-label": a("Selected entries"), className: "cms:flex cms:flex-wrap cms:items-center cms:gap-2", children: [
          /* @__PURE__ */ e.jsx("span", { className: "cms:text-sm cms:text-muted-foreground", children: a(":count selected", { count: j.length }) }),
          P.map((s) => /* @__PURE__ */ e.jsx(t.Button, { size: "sm", variant: s.danger ? "destructive" : "outline", onClick: () => ke(s.action, s.label, s.danger), children: s.label }, s.action))
        ] }),
        Y && /* @__PURE__ */ e.jsxs(t.Button, { variant: w ? "secondary" : "outline", "aria-pressed": w, onClick: () => w ? _(!1) : ye(), children: [
          /* @__PURE__ */ e.jsx(de, {}),
          " ",
          w ? a("Done") : a("Reorder")
        ] }),
        we && /* @__PURE__ */ e.jsx("span", { className: "cms:text-xs cms:text-muted-foreground", children: a("Clear the search, filters and sorting to reorder.") }),
        d.length > 0 && /* @__PURE__ */ e.jsxs(t.DropdownMenu, { children: [
          /* @__PURE__ */ e.jsx(t.DropdownMenuTrigger, { asChild: !0, children: /* @__PURE__ */ e.jsxs(t.Button, { variant: "outline", children: [
            /* @__PURE__ */ e.jsx(Ve, {}),
            " ",
            a("Columns")
          ] }) }),
          /* @__PURE__ */ e.jsxs(t.DropdownMenuContent, { align: "end", className: "cms:max-h-96 cms:overflow-y-auto", children: [
            /* @__PURE__ */ e.jsx(t.DropdownMenuLabel, { children: a("Columns") }),
            d.filter((s) => !s.field).map((s) => /* @__PURE__ */ e.jsx(
              t.DropdownMenuCheckboxItem,
              {
                checked: l.columns.includes(s.key),
                onSelect: (o) => o.preventDefault(),
                onCheckedChange: () => {
                  W(s.key);
                },
                children: s.label
              },
              s.key
            )),
            d.some((s) => s.field) && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsx(t.DropdownMenuSeparator, {}),
              /* @__PURE__ */ e.jsx(t.DropdownMenuLabel, { children: a("Fields") }),
              d.filter((s) => s.field).map((s) => /* @__PURE__ */ e.jsx(
                t.DropdownMenuCheckboxItem,
                {
                  checked: l.columns.includes(s.key),
                  onSelect: (o) => o.preventDefault(),
                  onCheckedChange: () => {
                    W(s.key);
                  },
                  children: s.label
                },
                s.key
              ))
            ] })
          ] })
        ] })
      ] })
    ] }),
    Z && $ && /* @__PURE__ */ e.jsx("p", { role: "status", className: "cms:rounded-lg cms:border cms:bg-muted/40 cms:px-4 cms:py-3 cms:text-sm", children: a("This collection has more than :limit entries, too many to drag. Use each row's ⋯ menu to move an entry to the top, the bottom or a position, or its arrows to move it a place.", { limit: $.limit }) }),
    w && Y && !Z ? $?.entries ? /* @__PURE__ */ e.jsx(Qe, { collection: n.handle, rows: $.entries, hierarchical: n.hierarchical === !0, onError: Q }) : /* @__PURE__ */ e.jsx(t.Card, { className: "cms:p-6 cms:text-center cms:text-sm cms:text-muted-foreground", role: "status", children: a("Loading the order…") }) : /* @__PURE__ */ e.jsxs(t.Card, { className: "cms:gap-0 cms:overflow-hidden cms:py-0", children: [
      /* @__PURE__ */ e.jsxs(t.Table, { children: [
        /* @__PURE__ */ e.jsx(t.TableHeader, { className: "cms:bg-muted/60", children: /* @__PURE__ */ e.jsxs(t.TableRow, { className: "cms:hover:bg-transparent", children: [
          P.length > 0 && /* @__PURE__ */ e.jsx(t.TableHead, { className: "cms:w-10", children: /* @__PURE__ */ e.jsx(
            t.Checkbox,
            {
              "aria-label": a("Select all on this page"),
              checked: r.data.length > 0 && j.length === r.data.length,
              onCheckedChange: (s) => y(s ? r.data.map((o) => o.id) : [])
            }
          ) }),
          /* @__PURE__ */ e.jsx(te, { label: a("Title"), sortKey: "title", sort: l.sort, onSort: (s) => b({ sort: s }) }),
          I.map((s) => s.sortable ? /* @__PURE__ */ e.jsx(te, { label: s.label, sortKey: s.key, sort: l.sort, onSort: (o) => b({ sort: o }) }, s.key) : /* @__PURE__ */ e.jsx(t.TableHead, { children: s.label }, s.key)),
          L && /* @__PURE__ */ e.jsx(t.TableHead, { className: "cms:w-px", children: /* @__PURE__ */ e.jsx("span", { className: "cms:sr-only", children: a("Order") }) }),
          F && /* @__PURE__ */ e.jsx(t.TableHead, { className: "cms:w-px", children: /* @__PURE__ */ e.jsx("span", { className: "cms:sr-only", children: a("Restore") }) })
        ] }) }),
        /* @__PURE__ */ e.jsxs(t.TableBody, { children: [
          r.data.length === 0 && /* @__PURE__ */ e.jsx(t.TableRow, { className: "cms:hover:bg-transparent", children: /* @__PURE__ */ e.jsxs(t.TableCell, { colSpan: Me, className: "cms:h-32 cms:text-center cms:text-muted-foreground", children: [
            /* @__PURE__ */ e.jsx(ss, { trashed: N, filtered: se(N ? { ...l, status: "" } : l) > 0, canCreate: !!m?.create, createUrl: `${u}/create`, onClear: J }),
            !N && /* @__PURE__ */ e.jsx("div", { className: "cms:mt-2", children: /* @__PURE__ */ e.jsx(t.TrashHint, { count: g, onShow: () => b({ status: "trashed" }) }) })
          ] }) }),
          r.data.map((s, o) => /* @__PURE__ */ e.jsxs(t.TableRow, { className: N ? "sunrice-row-in cms:text-muted-foreground" : "sunrice-row-in", style: { "--i": o }, "data-state": j.includes(s.id) ? "selected" : void 0, children: [
            P.length > 0 && /* @__PURE__ */ e.jsx(t.TableCell, { children: /* @__PURE__ */ e.jsx(
              t.Checkbox,
              {
                "aria-label": a("Select :title", { title: s.title }),
                checked: j.includes(s.id),
                onCheckedChange: (f) => y(f ? [...j, s.id] : j.filter((E) => E !== s.id))
              }
            ) }),
            /* @__PURE__ */ e.jsxs(t.TableCell, { children: [
              /* @__PURE__ */ e.jsx(
                p.Link,
                {
                  href: T(`cms/collections/${n.handle}/entries/${s.id}/edit${l.locale !== C ? `?locale=${encodeURIComponent(l.locale)}` : ""}`),
                  className: "cms:font-medium cms:underline-offset-4 cms:hover:underline",
                  children: s.title
                }
              ),
              (!l.columns.includes("slug") && s.path || s.parent) && /* @__PURE__ */ e.jsxs("div", { className: "cms:text-xs cms:text-muted-foreground", children: [
                !l.columns.includes("slug") && s.path && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("bdi", { dir: "ltr", children: s.path }),
                  s.parent && " · "
                ] }),
                s.parent && a("under :parent", { parent: s.parent })
              ] })
            ] }),
            I.map((f) => /* @__PURE__ */ e.jsx(t.TableCell, { className: f.key === "status" ? "" : "cms:text-muted-foreground", children: /* @__PURE__ */ e.jsx("div", { className: "cms:max-w-72 cms:truncate", children: /* @__PURE__ */ e.jsx(qe, { row: s, column: f }) }) }, f.key)),
            L && /* @__PURE__ */ e.jsx(t.TableCell, { className: "cms:w-px", children: /* @__PURE__ */ e.jsxs("span", { className: "cms:flex", children: [
              /* @__PURE__ */ e.jsx(t.Button, { variant: "ghost", size: "icon", "aria-label": a("Move :title up", { title: s.title }), onClick: () => p.router.post(T(`cms/entries/${s.id}/move`), { direction: "up" }, { preserveScroll: !0 }), children: /* @__PURE__ */ e.jsx(he, {}) }),
              /* @__PURE__ */ e.jsx(t.Button, { variant: "ghost", size: "icon", "aria-label": a("Move :title down", { title: s.title }), onClick: () => p.router.post(T(`cms/entries/${s.id}/move`), { direction: "down" }, { preserveScroll: !0 }), children: /* @__PURE__ */ e.jsx(ie, {}) }),
              /* @__PURE__ */ e.jsx(je, { title: s.title, ...n.hierarchical ? {} : { position: (r.from ?? 1) + o, count: r.total }, onMove: (f) => Te(s, f) })
            ] }) }),
            F && /* @__PURE__ */ e.jsx(t.TableCell, { className: "cms:w-px", children: /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:justify-end cms:gap-2", children: [
              /* @__PURE__ */ e.jsxs(
                t.Button,
                {
                  variant: "outline",
                  size: "sm",
                  "aria-label": a("Restore :title", { title: s.title }),
                  onClick: () => p.router.post(T(`cms/entries/${s.id}/restore`), {}, { preserveScroll: !0 }),
                  children: [
                    /* @__PURE__ */ e.jsx(Ee, {}),
                    " ",
                    a("Restore")
                  ]
                }
              ),
              /* @__PURE__ */ e.jsxs(
                t.Button,
                {
                  variant: "ghost",
                  size: "sm",
                  className: "cms:text-destructive cms:hover:text-destructive",
                  "aria-label": a("Permanently delete :title", { title: s.title }),
                  onClick: () => X(
                    a("Permanently delete :title? This can't be undone.", { title: s.title }),
                    () => p.router.post(`${u}/bulk`, { action: "delete", ids: [s.id] }, { preserveScroll: !0 }),
                    { label: a("Permanently delete"), destructive: !0 }
                  ),
                  children: [
                    /* @__PURE__ */ e.jsx(Ie, {}),
                    " ",
                    a("Permanently delete")
                  ]
                }
              )
            ] }) })
          ] }, s.id))
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-wrap cms:items-center cms:justify-between cms:gap-4 cms:border-t cms:px-6 cms:py-3 cms:text-sm cms:text-muted-foreground", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:items-center cms:gap-4", children: [
          /* @__PURE__ */ e.jsx("span", { children: r.total === 0 ? a("No entries") : a(":from–:to of :total", { from: r.from, to: r.to, total: r.total }) }),
          /* @__PURE__ */ e.jsxs(t.Select, { value: String(l.perPage), onValueChange: (s) => {
            be(Number(s)), b({ perPage: Number(s) });
          }, children: [
            /* @__PURE__ */ e.jsx(t.SelectTrigger, { className: "cms:h-8 cms:w-auto", "aria-label": a("Entries per page"), children: /* @__PURE__ */ e.jsx(t.SelectValue, {}) }),
            /* @__PURE__ */ e.jsx(t.SelectContent, { children: k.map((s) => /* @__PURE__ */ e.jsx(t.SelectItem, { value: String(s), children: a(":count per page", { count: s }) }, s)) })
          ] })
        ] }),
        r.lastPage > 1 && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:items-center cms:gap-2", children: [
          /* @__PURE__ */ e.jsx("span", { children: a("Page :page of :pages", { page: r.currentPage, pages: r.lastPage }) }),
          /* @__PURE__ */ e.jsx(
            t.Button,
            {
              variant: "outline",
              size: "icon",
              className: "cms:size-8",
              "aria-label": a("Previous page"),
              disabled: !r.prev_page_url,
              onClick: () => r.prev_page_url && p.router.get(r.prev_page_url, {}, { preserveScroll: !0 }),
              children: /* @__PURE__ */ e.jsx(Fe, { className: "cms:rtl:-scale-x-100" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            t.Button,
            {
              variant: "outline",
              size: "icon",
              className: "cms:size-8",
              "aria-label": a("Next page"),
              disabled: !r.next_page_url,
              onClick: () => r.next_page_url && p.router.get(r.next_page_url, {}, { preserveScroll: !0 }),
              children: /* @__PURE__ */ e.jsx(Re, { className: "cms:rtl:-scale-x-100" })
            }
          )
        ] })
      ] })
    ] })
  ] });
}
function A({ id: n, label: c, value: r, options: l, onChange: d, wide: i = !1 }) {
  return /* @__PURE__ */ e.jsxs(t.Select, { value: r === "" ? H : r, onValueChange: (h) => d(h === H ? "" : h), children: [
    /* @__PURE__ */ e.jsx(t.SelectTrigger, { id: n, className: i ? "cms:w-full" : "cms:w-auto cms:min-w-40 cms:max-w-72", title: c, "aria-label": c, children: /* @__PURE__ */ e.jsx(t.SelectValue, { placeholder: c }) }),
    /* @__PURE__ */ e.jsxs(t.SelectContent, { children: [
      /* @__PURE__ */ e.jsx(t.SelectItem, { value: H, children: a(":filter: all", { filter: c }) }),
      l.map((h) => /* @__PURE__ */ e.jsx(t.SelectItem, { value: h.value, children: h.label }, h.value))
    ] })
  ] });
}
function te({ label: n, sortKey: c, sort: r, onSort: l }) {
  const d = Ke(r, c);
  return /* @__PURE__ */ e.jsx(t.TableHead, { "aria-sort": d === "asc" ? "ascending" : d === "desc" ? "descending" : void 0, children: /* @__PURE__ */ e.jsxs(
    "button",
    {
      type: "button",
      onClick: () => l(Ge(r, c)),
      className: "cms:-ml-2 cms:inline-flex cms:h-8 cms:items-center cms:gap-1 cms:rounded-md cms:px-2 cms:hover:bg-accent cms:hover:text-accent-foreground",
      children: [
        n,
        d === "asc" ? /* @__PURE__ */ e.jsx(he, { className: "cms:size-3" }) : d === "desc" ? /* @__PURE__ */ e.jsx(ie, { className: "cms:size-3" }) : /* @__PURE__ */ e.jsx(de, { className: "cms:size-3 cms:opacity-40" })
      ]
    }
  ) });
}
function qe({ row: n, column: c }) {
  switch (c.key) {
    case "slug":
      return /* @__PURE__ */ e.jsx("bdi", { dir: "ltr", className: "cms:font-mono", children: n.slug });
    case "status":
      return /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-wrap cms:items-center cms:gap-1", children: [
        n.trashed ? /* @__PURE__ */ e.jsx(t.Badge, { variant: "outline", className: "cms:text-destructive", title: a(":status before it was trashed", { status: O(n.status) }), children: a("Trashed") }) : /* @__PURE__ */ e.jsx(ae, { status: n.status, changes: n.changes }),
        n.locales.length > 1 && n.locales.filter((r) => !r.main).map((r) => {
          const l = es(r);
          return /* @__PURE__ */ e.jsxs(
            t.Badge,
            {
              variant: l.variant,
              className: l.className,
              title: a(":language: :status", { language: V(r.code), status: l.title }),
              "aria-label": a(":language: :status", { language: V(r.code), status: l.title }),
              children: [
                r.code.toUpperCase(),
                l.word && /* @__PURE__ */ e.jsx("span", { className: "cms:font-normal", children: l.word })
              ]
            },
            r.code
          );
        })
      ] });
    case "author":
      return /* @__PURE__ */ e.jsx(e.Fragment, { children: n.author ?? "—" });
    case "published_at":
      return /* @__PURE__ */ e.jsx(e.Fragment, { children: t.formatDateTime(n.publishedAt) });
    case "updated_at":
      return /* @__PURE__ */ e.jsx(e.Fragment, { children: t.formatDateTime(n.updatedAt) });
    case "created_at":
      return /* @__PURE__ */ e.jsx(e.Fragment, { children: t.formatDateTime(n.createdAt) });
    default:
      return /* @__PURE__ */ e.jsx("span", { title: n.cells[c.key] ?? void 0, children: n.cells[c.key] ?? "—" });
  }
}
function es(n) {
  return n.status === null ? { variant: "outline", className: "cms:border-dashed cms:text-muted-foreground", word: a("missing"), title: a("not translated") } : n.outdated ? { variant: "warning", className: "", word: a("outdated"), title: a(":status, outdated: the main language changed since", { status: O(n.status) }) } : n.status === "published" ? { variant: "secondary", className: "", word: null, title: a("Live") } : { variant: "outline", className: "", word: n.status === "scheduled" ? a("scheduled") : a("draft"), title: O(n.status) };
}
function ss({ trashed: n, filtered: c, canCreate: r, createUrl: l, onClear: d }) {
  return c ? /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:items-center cms:gap-2", children: [
    /* @__PURE__ */ e.jsx("span", { children: a("Nothing matches.") }),
    /* @__PURE__ */ e.jsxs(t.Button, { variant: "outline", size: "sm", onClick: d, children: [
      /* @__PURE__ */ e.jsx(le, {}),
      " ",
      a("Clear filters")
    ] })
  ] }) : n ? /* @__PURE__ */ e.jsx(e.Fragment, { children: a("The trash is empty.") }) : /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:items-center cms:gap-2", children: [
    /* @__PURE__ */ e.jsx("span", { children: a("No entries yet.") }),
    r && /* @__PURE__ */ e.jsx(t.Button, { size: "sm", asChild: !0, children: /* @__PURE__ */ e.jsxs(p.Link, { href: l, children: [
      /* @__PURE__ */ e.jsx(ne, {}),
      " ",
      a("Write the first one")
    ] }) })
  ] });
}
export {
  hs as default
};
