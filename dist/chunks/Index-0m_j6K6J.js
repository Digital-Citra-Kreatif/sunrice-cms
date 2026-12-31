import { j as e, t as a, r as g, a as w, l as O, s as U } from "./admin-CTGYU8bD.js";
import { c as T, _ as v, u as s } from "./ui-BzV6lfEf.js";
import { E as le, T as $e, X as _e } from "./TermsPicker-C4kYGxGi.js";
import { E as Le } from "./ellipsis-BA6pVhi_.js";
import { t as Pe, c as z, m as Be, r as Ee } from "./tree-BdgFD7PS.js";
import { D as Fe } from "./download-O5RUS1Kt.js";
import { P as ne } from "./plus-Cn7AaagX.js";
import { T as ee } from "./trash-Djw7mwln.js";
import { R as Ie } from "./rotate-ccw-BxpZ9siY.js";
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
const Re = T(re);
const ce = {
  name: "arrow-down",
  size: 24,
  node: [
    ["path", { d: "M12 5v14", key: "s699le" }],
    ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
  ]
};
ce.node;
const oe = T(ce);
const ie = {
  name: "arrow-up-down",
  size: 24,
  node: [
    ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
    ["path", { d: "M17 20V4", key: "1ejh1v" }],
    ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
    ["path", { d: "M7 4v16", key: "1glfcx" }]
  ]
};
ie.node;
const de = T(ie);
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
const ze = T(me);
const ue = {
  name: "arrow-up",
  size: 24,
  node: [
    ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
    ["path", { d: "M12 19V5", key: "x0mq9r" }]
  ]
};
ue.node;
const he = T(ue);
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
const He = T(xe);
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
const Ae = T(pe);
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
const Oe = T(ge);
function je({ title: n, position: c, count: r, onMove: l }) {
  const [m, o] = v.useState(!1), [h, M] = v.useState(""), N = c !== void 0 ? String(c) : "", D = v.useId(), x = /^\d+$/.test(h.trim()) ? Number(h.trim()) : null, p = x !== null && x >= 1, u = (d) => {
    d.preventDefault(), p && (o(!1), l(r !== void 0 ? Math.min(x, r) : x));
  };
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsxs(s.DropdownMenu, { children: [
      /* @__PURE__ */ e.jsx(s.DropdownMenuTrigger, { asChild: !0, children: /* @__PURE__ */ e.jsx(s.Button, { variant: "ghost", size: "icon", "aria-label": a("More ways to move :title", { title: n }), children: /* @__PURE__ */ e.jsx(Le, {}) }) }),
      /* @__PURE__ */ e.jsxs(s.DropdownMenuContent, { align: "end", children: [
        /* @__PURE__ */ e.jsxs(s.DropdownMenuItem, { disabled: c === 1, onSelect: () => l("top"), children: [
          /* @__PURE__ */ e.jsx(ze, {}),
          " ",
          a("Move to top")
        ] }),
        /* @__PURE__ */ e.jsxs(s.DropdownMenuItem, { disabled: c !== void 0 && c === r, onSelect: () => l("bottom"), children: [
          /* @__PURE__ */ e.jsx(Re, {}),
          " ",
          a("Move to bottom")
        ] }),
        /* @__PURE__ */ e.jsxs(s.DropdownMenuItem, { onSelect: () => {
          M(N), o(!0);
        }, children: [
          /* @__PURE__ */ e.jsx(Oe, {}),
          " ",
          a("Move to position…")
        ] })
      ] })
    ] }),
    m && /* @__PURE__ */ e.jsx(s.Dialog, { open: !0, dirty: h !== N, onOpenChange: (d) => !d && o(!1), children: /* @__PURE__ */ e.jsx(s.DialogContent, { children: /* @__PURE__ */ e.jsxs("form", { onSubmit: u, className: "cms:flex cms:flex-col cms:gap-4", children: [
      /* @__PURE__ */ e.jsxs(s.DialogHeader, { children: [
        /* @__PURE__ */ e.jsx(s.DialogTitle, { children: a("Move :title", { title: n }) }),
        /* @__PURE__ */ e.jsx(s.DialogDescription, { children: r !== void 0 && c !== void 0 ? a("It's number :position of :count at its level. 1 puts it first.", { position: c, count: r }) : a("Among the entries at its level: 1 puts it first, a number past the last puts it last.") })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-1.5", children: [
        /* @__PURE__ */ e.jsx(s.Label, { htmlFor: D, children: a("Position") }),
        /* @__PURE__ */ e.jsx(
          s.Input,
          {
            id: D,
            type: "number",
            inputMode: "numeric",
            min: 1,
            max: r,
            step: 1,
            autoFocus: !0,
            value: h,
            "aria-invalid": h !== "" && !p,
            onChange: (d) => M(d.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ e.jsxs(s.DialogFooter, { children: [
        /* @__PURE__ */ e.jsx(s.DialogClose, { asChild: !0, children: /* @__PURE__ */ e.jsx(s.Button, { type: "button", variant: "outline", children: a("Cancel") }) }),
        /* @__PURE__ */ e.jsx(s.Button, { type: "submit", disabled: !p, children: a("Move") })
      ] })
    ] }) }) })
  ] });
}
function Ue({ collection: n, rows: c, hierarchical: r = !1, onError: l }) {
  const m = v.useCallback(
    (x) => Pe(x, (p) => r ? p.parentId : null),
    [r]
  ), [o, h] = v.useState(() => m(c));
  v.useEffect(() => h(m(c)), [c, m]);
  const M = (x, p) => {
    const u = Ee(o, x, p), d = z(u, x).map((C) => u[C].id);
    h(u), g.router.post(
      w("cms/entries/reorder"),
      { collection: n, ids: d, parent_id: x < 0 ? null : o[x]?.id ?? null },
      { preserveScroll: !0, preserveState: !0, onError: () => {
        h(m(c)), l?.();
      } }
    );
  }, N = (x, p) => {
    const u = Be(o, x, p === "top" ? 1 : p === "bottom" ? Number.MAX_SAFE_INTEGER : p);
    u && M(u.parent, u.order);
  }, D = (x) => {
    const p = z(o, x), u = new Map(p.map((d, C) => [d, C + 1]));
    return /* @__PURE__ */ e.jsx(
      s.SortableList,
      {
        items: p,
        getId: (d) => o[d].id,
        getLabel: (d) => o[d].title,
        onReorder: (d) => M(x, d),
        className: x < 0 ? "cms:gap-1" : "cms:mt-1 cms:gap-1 cms:pl-6",
        children: (d, { handle: C, isOverlay: f }) => {
          const S = o[d], y = u.get(d) ?? 0;
          return /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:items-center cms:gap-2 cms:rounded-lg cms:border cms:border-border/70 cms:bg-card cms:p-2 cms:text-sm", children: [
              /* @__PURE__ */ e.jsx(s.SortableHandle, { ...C, label: a("Move :title", { title: S.title }) }),
              /* @__PURE__ */ e.jsx("span", { className: "cms:w-8 cms:flex-none cms:text-right cms:text-xs cms:tabular-nums cms:text-muted-foreground", "aria-hidden": "true", children: y }),
              /* @__PURE__ */ e.jsx("span", { className: "cms:min-w-0 cms:flex-1 cms:truncate cms:font-medium", children: S.title }),
              /* @__PURE__ */ e.jsx(le, { status: S.status, changes: S.changes }),
              !f && p.length > 1 && /* @__PURE__ */ e.jsx(je, { title: S.title, position: y, count: p.length, onMove: (_) => N(d, _) })
            ] }),
            !f && z(o, d).length > 0 && D(d)
          ] });
        }
      }
    );
  };
  return /* @__PURE__ */ e.jsxs(s.Card, { className: "cms:p-2", children: [
    r && /* @__PURE__ */ e.jsx("p", { className: "cms:px-1 cms:pb-1 cms:text-xs cms:text-muted-foreground", children: a("Entries move among those at their level, with what's under them. To put one under another, choose its Parent in its Page settings.") }),
    D(-1)
  ] });
}
function te(n, c, r) {
  const l = { ...n, ...c }, m = Object.fromEntries(Object.entries(l.terms).filter(([, h]) => h !== "")), o = {};
  return l.search && (o.search = l.search), l.status && (o.status = l.status), l.author && (o.author = l.author), Object.keys(m).length > 0 && (o.terms = m), l.locale && l.locale !== r && (o.locale = l.locale), l.sort && (o.sort = l.sort), o.per_page = l.perPage, o;
}
function Ve(n) {
  const c = new URLSearchParams();
  for (const [r, l] of Object.entries(n))
    if (typeof l == "object")
      for (const [m, o] of Object.entries(l)) c.set(`${r}[${m}]`, o);
    else
      c.set(r, String(l));
  return c.toString();
}
function Qe(n, c) {
  return n === c ? `-${c}` : n === `-${c}` ? "" : c;
}
function Xe(n, c) {
  return n === c ? "asc" : n === `-${c}` ? "desc" : null;
}
function se(n) {
  return [n.search, n.status, n.author, ...Object.values(n.terms)].filter((c) => c !== "").length;
}
const Ge = 2;
function Ke(n, c) {
  return [n.author, ...c.map((r) => n.terms[r] ?? "")].filter((r) => r !== "").length;
}
const H = "__all", We = () => [
  { value: "draft", label: a("Drafts") },
  { value: "published", label: a("Live") },
  { value: "scheduled", label: a("Scheduled") },
  { value: "trashed", label: a("Trash") }
];
function it(n) {
  const { collection: c, entries: r, query: l } = n;
  return s.useBreadcrumbs([{ label: c ? c.title : a("Entries") }]), !c || !r || !l ? /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-4", children: [
    /* @__PURE__ */ e.jsx(g.Head, { title: a("Entries") }),
    /* @__PURE__ */ e.jsx(s.PageHeader, { title: a("Entries"), description: a("There are no collections yet. Create one under Structure → Collections, then come back to write its entries.") })
  ] }) : /* @__PURE__ */ e.jsx(Je, { ...n, collection: c, entries: r, query: l });
}
function Je({
  collection: n,
  collections: c,
  entries: r,
  query: l,
  columns: m = [],
  filters: o = { authors: [], taxonomies: [], locales: [] },
  links: h = [],
  manualOrder: M = !1,
  order: N,
  perPageOptions: D = [10, 25, 50, 100],
  preferencesKey: x,
  trashedCount: p = 0,
  can: u
}) {
  const d = w(`cms/collections/${n.handle}/entries`), C = o.locales[0] ?? l.locale, [f, S] = v.useState([]), [y, _] = v.useState(!1), [L, V] = v.useState(void 0);
  v.useEffect(() => {
    N !== void 0 && (V(N), N === null && _(!1));
  }, [N]);
  const Q = () => g.router.reload({ only: ["order"] }), [X, fe] = s.useConfirm(), { setColumns: ve, setPerPage: be } = s.useTablePreferences(x ?? `table.cms.entries.${n.handle}`, { columns: l.columns, perPage: l.perPage });
  v.useEffect(() => S([]), [r]);
  const k = l.status === "trashed", ke = se(l) > 0, B = [
    ...o.authors.length > 0 ? [{ key: "author", label: a("Author"), value: l.author, options: o.authors, onChange: (t) => b({ author: t }) }] : [],
    ...o.taxonomies.filter((t) => t.terms.length > 0 || t.search).map((t) => ({
      key: `terms-${t.handle}`,
      label: t.title,
      value: l.terms[t.handle] ?? "",
      options: t.terms.map((i) => ({ value: i.value, label: `${"— ".repeat(i.depth)}${i.label}` })),
      onChange: (i) => b({ terms: { ...l.terms, [t.handle]: i } }),
      ...t.search ? { taxonomy: t.handle } : {}
    }))
  ], Ce = B.length > Ge || B.some((t) => t.taxonomy), G = Ke(l, o.taxonomies.map((t) => t.handle)), I = m.filter((t) => l.columns.includes(t.key)), E = v.useRef(l), K = v.useRef(l);
  K.current !== l && (K.current = l, E.current = l);
  const Ne = (t = {}) => te(E.current, t, C), b = (t) => {
    const i = Ne(t);
    E.current = { ...E.current, ...t }, g.router.get(d, i, { preserveState: !0, preserveScroll: !0, replace: !0 });
  }, $ = k ? u?.delete ? [{ action: "restore", label: a("Restore") }, { action: "delete", label: a("Permanently delete"), danger: !0 }] : [] : [
    ...u?.publish ? [{ action: "publish", label: a("Publish") }, { action: "unpublish", label: a("Unpublish") }] : [],
    ...u?.delete ? [{ action: "trash", label: a("Move to trash"), danger: !0 }] : []
  ], Se = (t, i, j = !1) => {
    const F = () => g.router.post(`${d}/bulk`, { action: t, ids: f }, { preserveScroll: !0 });
    if (j) {
      const De = f.length === 1 ? a(":action: 1 entry?", { action: i }) : a(":action: :count entries?", { action: i, count: f.length });
      X(
        `${De} ${t === "delete" ? a("This can't be undone.") : a("They come off the site; you can restore them.")}`,
        F,
        { label: t === "trash" ? a("Move to trash") : a("Permanently delete"), destructive: !0 }
      );
    } else
      F();
  }, W = async (t) => {
    const i = new Set(l.columns);
    i.has(t) ? i.delete(t) : i.add(t), await ve(m.map((j) => j.key).filter((j) => i.has(j))), g.router.reload({ only: ["entries", "query"] });
  }, J = () => {
    b({ search: "", status: "", author: "", terms: {} });
  }, P = M && !!u?.update, Y = P && r.total > 1, ye = () => {
    V(void 0), _(!0), Q();
  }, Z = y && L?.entries === null, we = !P && n.ordered && !!u?.update && !k && r.total > 1, Te = (t, i) => g.router.post(w(`cms/entries/${t.id}/move`), typeof i == "number" ? { position: i } : { direction: i }, { preserveScroll: !0 }), R = k && !!u?.delete, Me = 1 + I.length + ($.length > 0 ? 1 : 0) + (P ? 1 : 0) + (R ? 1 : 0), q = Ve(te(l, {}, C));
  return /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-6", children: [
    /* @__PURE__ */ e.jsx(g.Head, { title: n.title }),
    fe,
    /* @__PURE__ */ e.jsx(
      s.PageHeader,
      {
        title: k ? /* @__PURE__ */ e.jsx(s.TrashTitle, { children: n.title }) : n.title,
        primary: u?.create && !k && /* @__PURE__ */ e.jsx(s.Button, { asChild: !0, children: /* @__PURE__ */ e.jsxs(g.Link, { href: `${d}/create`, children: [
          /* @__PURE__ */ e.jsx(ne, {}),
          " ",
          a("New entry")
        ] }) }),
        menu: [
          ...r.total > 0 && u?.export ? [{ label: a("Export CSV"), href: `${d}/export${q ? `?${q}` : ""}`, download: !0, icon: /* @__PURE__ */ e.jsx(Fe, {}) }] : [],
          ...h.map((t) => ({ label: t.label, href: t.href, external: t.external, group: t.group }))
        ],
        children: c.length > 1 && /* @__PURE__ */ e.jsxs(s.Select, { value: n.handle, onValueChange: (t) => g.router.get(w(`cms/collections/${t}/entries`)), children: [
          /* @__PURE__ */ e.jsx(s.SelectTrigger, { className: "cms:w-48", "aria-label": a("Collection"), children: /* @__PURE__ */ e.jsx(s.SelectValue, {}) }),
          /* @__PURE__ */ e.jsx(s.SelectContent, { children: c.map((t) => /* @__PURE__ */ e.jsx(s.SelectItem, { value: t.handle, children: t.title }, t.handle)) })
        ] })
      }
    ),
    k && /* @__PURE__ */ e.jsx(s.TrashBanner, { items: a("entries"), onBack: () => b({ status: "" }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2 cms:md:flex-row cms:md:items-start", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:min-w-0 cms:flex-1 cms:flex-wrap cms:items-center cms:gap-2", children: [
          /* @__PURE__ */ e.jsx(s.SearchInput, { value: l.search, onSearch: (t) => b({ search: t }), placeholder: a("Search titles, slugs or #id"), "aria-label": a("Search entries") }),
          /* @__PURE__ */ e.jsx(A, { label: a("Status"), value: l.status, options: We(), onChange: (t) => b({ status: t }) }),
          Ce ? /* @__PURE__ */ e.jsxs(s.Popover, { children: [
            /* @__PURE__ */ e.jsx(s.PopoverTrigger, { asChild: !0, children: /* @__PURE__ */ e.jsxs(s.Button, { variant: "outline", children: [
              /* @__PURE__ */ e.jsx(Ae, {}),
              " ",
              a("Filters"),
              G > 0 && /* @__PURE__ */ e.jsx(s.Badge, { variant: "secondary", className: "cms:ml-1 cms:px-1.5", children: G })
            ] }) }),
            /* @__PURE__ */ e.jsx(s.PopoverContent, { align: "start", className: "cms:flex cms:w-80 cms:flex-col cms:gap-3", children: B.map((t) => /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(s.Label, { htmlFor: `entry-filter-${t.key}`, children: t.label }),
              t.taxonomy ? /* @__PURE__ */ e.jsx(
                $e,
                {
                  id: `entry-filter-${t.key}`,
                  taxonomy: t.taxonomy,
                  multiple: !1,
                  max: null,
                  required: !1,
                  invalid: !1,
                  placeholder: a(":filter: all", { filter: t.label }),
                  value: /^\d+$/.test(t.value) ? Number(t.value) : null,
                  onChange: (i) => t.onChange(typeof i == "number" ? String(i) : "")
                }
              ) : /* @__PURE__ */ e.jsx(A, { id: `entry-filter-${t.key}`, wide: !0, label: t.label, value: t.value, options: t.options, onChange: t.onChange })
            ] }, t.key)) })
          ] }) : B.map((t) => /* @__PURE__ */ e.jsx(A, { label: t.label, value: t.value, options: t.options, onChange: t.onChange }, t.key)),
          o.locales.length > 1 && /* @__PURE__ */ e.jsxs(s.Select, { value: l.locale, onValueChange: (t) => b({ locale: t }), children: [
            /* @__PURE__ */ e.jsx(s.SelectTrigger, { className: "cms:w-auto cms:min-w-40 cms:max-w-72", "aria-label": a("Language"), children: /* @__PURE__ */ e.jsx(s.SelectValue, {}) }),
            /* @__PURE__ */ e.jsx(s.SelectContent, { children: o.locales.map((t) => /* @__PURE__ */ e.jsxs(s.SelectItem, { value: t, children: [
              O(t),
              t === C ? ` ${a("(main)")}` : ""
            ] }, t)) })
          ] }),
          ke && /* @__PURE__ */ e.jsxs(s.Button, { variant: "ghost", size: "sm", onClick: J, children: [
            /* @__PURE__ */ e.jsx(_e, {}),
            " ",
            a("Clear filters")
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-none cms:flex-wrap cms:items-center cms:gap-2 cms:md:ml-auto", children: [
          u?.delete && !k && /* @__PURE__ */ e.jsxs(s.Button, { variant: "ghost", onClick: () => b({ status: "trashed" }), children: [
            /* @__PURE__ */ e.jsx(ee, {}),
            " ",
            a("Trash")
          ] }),
          Y && /* @__PURE__ */ e.jsxs(s.Button, { variant: y ? "secondary" : "outline", "aria-pressed": y, onClick: () => y ? _(!1) : ye(), children: [
            /* @__PURE__ */ e.jsx(de, {}),
            " ",
            y ? a("Done") : a("Reorder")
          ] }),
          we && /* @__PURE__ */ e.jsx("span", { className: "cms:text-xs cms:text-muted-foreground", children: a("Clear the search, filters and sorting to reorder.") }),
          m.length > 0 && /* @__PURE__ */ e.jsxs(s.DropdownMenu, { children: [
            /* @__PURE__ */ e.jsx(s.DropdownMenuTrigger, { asChild: !0, children: /* @__PURE__ */ e.jsxs(s.Button, { variant: "outline", children: [
              /* @__PURE__ */ e.jsx(He, {}),
              " ",
              a("Columns")
            ] }) }),
            /* @__PURE__ */ e.jsxs(s.DropdownMenuContent, { align: "end", className: "cms:max-h-96 cms:overflow-y-auto", children: [
              /* @__PURE__ */ e.jsx(s.DropdownMenuLabel, { children: a("Columns") }),
              m.filter((t) => !t.field).map((t) => /* @__PURE__ */ e.jsx(
                s.DropdownMenuCheckboxItem,
                {
                  checked: l.columns.includes(t.key),
                  onSelect: (i) => i.preventDefault(),
                  onCheckedChange: () => {
                    W(t.key);
                  },
                  children: t.label
                },
                t.key
              )),
              m.some((t) => t.field) && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                /* @__PURE__ */ e.jsx(s.DropdownMenuSeparator, {}),
                /* @__PURE__ */ e.jsx(s.DropdownMenuLabel, { children: a("Fields") }),
                m.filter((t) => t.field).map((t) => /* @__PURE__ */ e.jsx(
                  s.DropdownMenuCheckboxItem,
                  {
                    checked: l.columns.includes(t.key),
                    onSelect: (i) => i.preventDefault(),
                    onCheckedChange: () => {
                      W(t.key);
                    },
                    children: t.label
                  },
                  t.key
                ))
              ] })
            ] })
          ] })
        ] })
      ] }),
      f.length > 0 && $.length > 0 && /* @__PURE__ */ e.jsxs("div", { role: "toolbar", "aria-label": a("Selected entries"), className: "cms:flex cms:flex-wrap cms:items-center cms:gap-2", children: [
        /* @__PURE__ */ e.jsx("span", { className: "cms:text-sm cms:text-muted-foreground", children: a(":count selected", { count: f.length }) }),
        $.map((t) => /* @__PURE__ */ e.jsx(s.Button, { variant: t.danger ? "destructive" : "outline", onClick: () => Se(t.action, t.label, t.danger), children: t.label }, t.action))
      ] })
    ] }),
    Z && L && /* @__PURE__ */ e.jsx("p", { role: "status", className: "cms:rounded-lg cms:border cms:bg-muted/40 cms:px-4 cms:py-3 cms:text-sm", children: a("This collection has more than :limit entries, too many to drag. Use each row's ⋯ menu to move an entry to the top, the bottom or a position, or its arrows to move it a place.", { limit: L.limit }) }),
    y && Y && !Z ? L?.entries ? /* @__PURE__ */ e.jsx(Ue, { collection: n.handle, rows: L.entries, hierarchical: n.hierarchical === !0, onError: Q }) : /* @__PURE__ */ e.jsx(s.Card, { className: "cms:p-6 cms:text-center cms:text-sm cms:text-muted-foreground", role: "status", children: a("Loading the order…") }) : /* @__PURE__ */ e.jsxs(s.Card, { className: "cms:gap-0 cms:overflow-hidden cms:py-0", children: [
      /* @__PURE__ */ e.jsxs(s.Table, { className: "sunrice-resource-table", role: "table", children: [
        /* @__PURE__ */ e.jsx(s.TableHeader, { className: "cms:bg-muted/60", role: "rowgroup", children: /* @__PURE__ */ e.jsxs(s.TableRow, { className: "cms:hover:bg-transparent", role: "row", children: [
          $.length > 0 && /* @__PURE__ */ e.jsx(s.TableHead, { className: "cms:w-10", role: "columnheader", "data-col": "select", children: /* @__PURE__ */ e.jsx(
            s.Checkbox,
            {
              "aria-label": a("Select all on this page"),
              checked: r.data.length > 0 && f.length === r.data.length,
              onCheckedChange: (t) => S(t ? r.data.map((i) => i.id) : [])
            }
          ) }),
          /* @__PURE__ */ e.jsx(ae, { label: a("Title"), sortKey: "title", sort: l.sort, onSort: (t) => b({ sort: t }) }),
          I.map((t) => t.sortable ? /* @__PURE__ */ e.jsx(ae, { label: t.label, sortKey: t.key, sort: l.sort, onSort: (i) => b({ sort: i }) }, t.key) : /* @__PURE__ */ e.jsx(s.TableHead, { role: "columnheader", children: t.label }, t.key)),
          P && /* @__PURE__ */ e.jsx(s.TableHead, { className: "cms:w-px", role: "columnheader", children: /* @__PURE__ */ e.jsx("span", { className: "cms:sr-only", children: a("Order") }) }),
          R && /* @__PURE__ */ e.jsx(s.TableHead, { className: "cms:w-px", role: "columnheader", children: /* @__PURE__ */ e.jsx("span", { className: "cms:sr-only", children: a("Restore") }) })
        ] }) }),
        /* @__PURE__ */ e.jsxs(s.TableBody, { role: "rowgroup", children: [
          r.data.length === 0 && /* @__PURE__ */ e.jsx(s.TableRow, { className: "cms:hover:bg-transparent", role: "row", children: /* @__PURE__ */ e.jsxs(s.TableCell, { role: "cell", "data-col": "empty", colSpan: Me, className: "cms:h-32 cms:text-center cms:text-muted-foreground", children: [
            /* @__PURE__ */ e.jsx(qe, { trashed: k, filtered: se(k ? { ...l, status: "" } : l) > 0, canCreate: !!u?.create, createUrl: `${d}/create`, onClear: J }),
            !k && /* @__PURE__ */ e.jsx("div", { className: "cms:mt-2", children: /* @__PURE__ */ e.jsx(s.TrashHint, { count: p, onShow: () => b({ status: "trashed" }) }) })
          ] }) }),
          r.data.map((t, i) => /* @__PURE__ */ e.jsxs(s.TableRow, { role: "row", "data-selectable": $.length > 0 ? "" : void 0, className: k ? "sunrice-row-in cms:text-muted-foreground" : "sunrice-row-in", style: { "--i": i }, "data-state": f.includes(t.id) ? "selected" : void 0, children: [
            $.length > 0 && /* @__PURE__ */ e.jsx(s.TableCell, { role: "cell", "data-col": "select", children: /* @__PURE__ */ e.jsx(
              s.Checkbox,
              {
                "aria-label": a("Select :title", { title: t.title }),
                checked: f.includes(t.id),
                onCheckedChange: (j) => S(j ? [...f, t.id] : f.filter((F) => F !== t.id))
              }
            ) }),
            /* @__PURE__ */ e.jsxs(s.TableCell, { role: "cell", "data-col": "title", children: [
              /* @__PURE__ */ e.jsx(
                g.Link,
                {
                  href: w(`cms/collections/${n.handle}/entries/${t.id}/edit${l.locale !== C ? `?locale=${encodeURIComponent(l.locale)}` : ""}`),
                  className: "cms:font-medium cms:underline-offset-4 cms:hover:underline",
                  children: t.title
                }
              ),
              (!l.columns.includes("slug") && t.path || t.parent) && /* @__PURE__ */ e.jsxs("div", { className: "cms:text-xs cms:text-muted-foreground", children: [
                !l.columns.includes("slug") && t.path && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("bdi", { dir: "ltr", children: t.path }),
                  t.parent && " · "
                ] }),
                t.parent && a("under :parent", { parent: t.parent })
              ] })
            ] }),
            I.map((j) => /* @__PURE__ */ e.jsx(s.TableCell, { role: "cell", "data-col": "field", "data-label": j.label, className: j.key === "status" ? "" : "cms:text-muted-foreground", children: /* @__PURE__ */ e.jsx("div", { className: "cms:max-w-72 cms:truncate cms:max-lg:max-w-none cms:max-lg:whitespace-normal cms:max-lg:[overflow-wrap:anywhere]", children: /* @__PURE__ */ e.jsx(Ye, { row: t, column: j }) }) }, j.key)),
            P && /* @__PURE__ */ e.jsx(s.TableCell, { role: "cell", "data-col": "field", "data-label": a("Order"), className: "cms:w-px", children: /* @__PURE__ */ e.jsxs("span", { className: "cms:flex", children: [
              /* @__PURE__ */ e.jsx(s.Button, { variant: "ghost", size: "icon", "aria-label": a("Move :title up", { title: t.title }), onClick: () => g.router.post(w(`cms/entries/${t.id}/move`), { direction: "up" }, { preserveScroll: !0 }), children: /* @__PURE__ */ e.jsx(he, {}) }),
              /* @__PURE__ */ e.jsx(s.Button, { variant: "ghost", size: "icon", "aria-label": a("Move :title down", { title: t.title }), onClick: () => g.router.post(w(`cms/entries/${t.id}/move`), { direction: "down" }, { preserveScroll: !0 }), children: /* @__PURE__ */ e.jsx(oe, {}) }),
              /* @__PURE__ */ e.jsx(je, { title: t.title, ...n.hierarchical ? {} : { position: (r.from ?? 1) + i, count: r.total }, onMove: (j) => Te(t, j) })
            ] }) }),
            R && /* @__PURE__ */ e.jsx(s.TableCell, { role: "cell", "data-col": "trash-actions", className: "cms:w-px", children: /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:justify-end cms:gap-2", children: [
              /* @__PURE__ */ e.jsxs(
                s.Button,
                {
                  variant: "outline",
                  size: "sm",
                  "aria-label": a("Restore :title", { title: t.title }),
                  onClick: () => g.router.post(w(`cms/entries/${t.id}/restore`), {}, { preserveScroll: !0 }),
                  children: [
                    /* @__PURE__ */ e.jsx(Ie, {}),
                    " ",
                    a("Restore")
                  ]
                }
              ),
              /* @__PURE__ */ e.jsxs(
                s.Button,
                {
                  variant: "ghost",
                  size: "sm",
                  className: "cms:text-destructive cms:hover:text-destructive",
                  "aria-label": a("Permanently delete :title", { title: t.title }),
                  onClick: () => X(
                    a("Permanently delete :title? This can't be undone.", { title: t.title }),
                    () => g.router.post(`${d}/bulk`, { action: "delete", ids: [t.id] }, { preserveScroll: !0 }),
                    { label: a("Permanently delete"), destructive: !0 }
                  ),
                  children: [
                    /* @__PURE__ */ e.jsx(ee, {}),
                    " ",
                    a("Permanently delete")
                  ]
                }
              )
            ] }) })
          ] }, t.id))
        ] })
      ] }),
      /* @__PURE__ */ e.jsx(
        s.ListFooter,
        {
          from: r.from,
          to: r.to,
          total: r.total,
          page: r.currentPage,
          pages: r.lastPage,
          prevUrl: r.prev_page_url,
          nextUrl: r.next_page_url,
          empty: a("No entries"),
          perPage: { value: l.perPage, options: D, onChange: (t) => {
            be(t), b({ perPage: t });
          } }
        }
      )
    ] })
  ] });
}
function A({ id: n, label: c, value: r, options: l, onChange: m, wide: o = !1 }) {
  return /* @__PURE__ */ e.jsxs(s.Select, { value: r === "" ? H : r, onValueChange: (h) => m(h === H ? "" : h), children: [
    /* @__PURE__ */ e.jsx(s.SelectTrigger, { id: n, className: o ? "cms:w-full" : "cms:w-auto cms:min-w-40 cms:max-w-72", title: c, "aria-label": c, children: /* @__PURE__ */ e.jsx(s.SelectValue, { placeholder: c }) }),
    /* @__PURE__ */ e.jsxs(s.SelectContent, { children: [
      /* @__PURE__ */ e.jsx(s.SelectItem, { value: H, children: a(":filter: all", { filter: c }) }),
      l.map((h) => /* @__PURE__ */ e.jsx(s.SelectItem, { value: h.value, children: h.label }, h.value))
    ] })
  ] });
}
function ae({ label: n, sortKey: c, sort: r, onSort: l }) {
  const m = Xe(r, c);
  return /* @__PURE__ */ e.jsx(s.TableHead, { role: "columnheader", "data-col": "sort", "aria-sort": m === "asc" ? "ascending" : m === "desc" ? "descending" : void 0, children: /* @__PURE__ */ e.jsxs(
    "button",
    {
      type: "button",
      onClick: () => l(Qe(r, c)),
      className: "cms:-ml-2 cms:inline-flex cms:h-8 cms:items-center cms:gap-1 cms:rounded-md cms:px-2 cms:hover:bg-accent cms:hover:text-accent-foreground",
      children: [
        n,
        m === "asc" ? /* @__PURE__ */ e.jsx(he, { className: "cms:size-3" }) : m === "desc" ? /* @__PURE__ */ e.jsx(oe, { className: "cms:size-3" }) : /* @__PURE__ */ e.jsx(de, { className: "cms:size-3 cms:opacity-40" })
      ]
    }
  ) });
}
function Ye({ row: n, column: c }) {
  switch (c.key) {
    case "slug":
      return /* @__PURE__ */ e.jsx("bdi", { dir: "ltr", className: "cms:font-mono", children: n.slug });
    case "status":
      return /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-wrap cms:items-center cms:gap-1 cms:max-lg:justify-end", children: [
        n.trashed ? /* @__PURE__ */ e.jsx(s.Badge, { variant: "outline", className: "cms:text-destructive", title: a(":status before it was trashed", { status: U(n.status) }), children: a("Trashed") }) : /* @__PURE__ */ e.jsx(le, { status: n.status, changes: n.changes }),
        n.locales.length > 1 && n.locales.filter((r) => !r.main).map((r) => {
          const l = Ze(r);
          return /* @__PURE__ */ e.jsxs(
            s.Badge,
            {
              variant: l.variant,
              className: l.className,
              title: a(":language: :status", { language: O(r.code), status: l.title }),
              "aria-label": a(":language: :status", { language: O(r.code), status: l.title }),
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
      return /* @__PURE__ */ e.jsx(e.Fragment, { children: s.formatDateTime(n.publishedAt) });
    case "updated_at":
      return /* @__PURE__ */ e.jsx(e.Fragment, { children: s.formatDateTime(n.updatedAt) });
    case "created_at":
      return /* @__PURE__ */ e.jsx(e.Fragment, { children: s.formatDateTime(n.createdAt) });
    default:
      return /* @__PURE__ */ e.jsx("span", { title: n.cells[c.key] ?? void 0, children: n.cells[c.key] ?? "—" });
  }
}
function Ze(n) {
  return n.status === null ? { variant: "outline", className: "cms:border-dashed cms:text-muted-foreground", word: a("missing"), title: a("not translated") } : n.outdated ? { variant: "warning", className: "", word: a("outdated"), title: a(":status, outdated: the main language changed since", { status: U(n.status) }) } : n.status === "published" ? { variant: "secondary", className: "", word: null, title: a("Live") } : { variant: "outline", className: "", word: n.status === "scheduled" ? a("scheduled") : a("draft"), title: U(n.status) };
}
function qe({ trashed: n, filtered: c, canCreate: r, createUrl: l, onClear: m }) {
  return c ? /* @__PURE__ */ e.jsx(s.NothingMatches, { onClear: m }) : n ? /* @__PURE__ */ e.jsx(e.Fragment, { children: a("The trash is empty.") }) : /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:items-center cms:gap-2", children: [
    /* @__PURE__ */ e.jsx("span", { children: a("No entries yet.") }),
    r && /* @__PURE__ */ e.jsx(s.Button, { size: "sm", asChild: !0, children: /* @__PURE__ */ e.jsxs(g.Link, { href: l, children: [
      /* @__PURE__ */ e.jsx(ne, {}),
      " ",
      a("Write the first one")
    ] }) })
  ] });
}
export {
  it as default
};
