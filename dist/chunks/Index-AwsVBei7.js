import { t, j as e, r as a, a as h, l as U } from "./admin-BZq1ckGx.js";
import { c as H, u as r, _ as g } from "./ui-BzV6lfEf.js";
import { c as $, r as V } from "./tree-BdgFD7PS.js";
import { S as A } from "./settings-2-B2-hLaF4.js";
import { L as F } from "./layout-template-Btp-VVsS.js";
import { P as S } from "./plus-Cn7AaagX.js";
import { S as G } from "./search-Dj4j-7U0.js";
import { T as k } from "./trash-Djw7mwln.js";
import { E as q } from "./external-link-Mqd1ZxLN.js";
import { R as J } from "./rotate-ccw-BxpZ9siY.js";
import { E as K } from "./ellipsis-BA6pVhi_.js";
import { P as Q } from "./pencil-BROVvpkc.js";
const M = {
  name: "list-tree",
  size: 24,
  node: [
    ["path", { d: "M8 5h13", key: "1pao27" }],
    ["path", { d: "M13 12h8", key: "h98zly" }],
    ["path", { d: "M13 19h8", key: "c3s6r1" }],
    ["path", { d: "M3 10a2 2 0 0 0 2 2h3", key: "1npucw" }],
    ["path", { d: "M3 5v12a2 2 0 0 0 2 2h3", key: "x1gjn2" }]
  ]
};
M.node;
const W = H(M);
function B(c) {
  return c.usedByCount ?? (c.usedBy ?? []).length;
}
function L(c) {
  const d = (c.usedBy ?? []).slice(0, 5), m = Math.max(B(c), d.length);
  if (m === 0) return "";
  const p = d.join("; ");
  return ` ${m > d.length ? t("It's used by :list and :count more.", { list: p, count: m - d.length }) : t("It's used by :list.", { list: p })}`;
}
function ie({ taxonomy: c, taxonomies: d, terms: m, locales: p, locale: o, trashed: i = !1, trashedCount: _ = 0 }) {
  r.useBreadcrumbs([{ label: c ? c.title : t("Terms") }]);
  const [w, D] = r.useConfirm(), [b, P] = g.useState(""), [n, v] = g.useState(m);
  if (g.useEffect(() => v(m), [m]), !c)
    return /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-4", children: [
      /* @__PURE__ */ e.jsx(a.Head, { title: t("Terms") }),
      /* @__PURE__ */ e.jsx(r.PageHeader, { title: t("Terms"), description: t("There are no taxonomies yet. Create one under Structure → Taxonomies (categories, tags…), then add its terms here.") })
    ] });
  const u = h(`cms/taxonomies/${c.handle}/terms`), C = (s) => h(`cms/taxonomies/${c.handle}/terms/${s.id}/edit`) + `?locale=${encodeURIComponent(o)}`, R = (s, l) => {
    const x = l.map((j) => n[j].id);
    v(V(n, s, l)), a.router.post(
      h("cms/terms/reorder"),
      { taxonomy: c.handle, ids: x, parent_id: s < 0 ? null : n[s].id },
      { preserveScroll: !0, preserveState: !0, onError: () => v(m) }
    );
  }, E = (s) => w(
    t('Move ":title" to the trash, with the terms under it? It comes off the site; you can restore it.', { title: s.fallback }) + L(s),
    () => a.router.delete(h(`cms/terms/${s.id}`), { preserveScroll: !0 }),
    { label: t("Move to trash"), destructive: !0 }
  ), T = b.trim().toLowerCase(), f = T === "" ? null : n.filter((s) => `${s.title ?? s.fallback} ${s.slug ?? ""}`.toLowerCase().includes(T)), z = c.collections ?? [], N = (s, l, x) => /* @__PURE__ */ e.jsxs("div", { className: `${y} cms:border-t cms:border-border/60 cms:px-3 cms:py-2`, children: [
    /* @__PURE__ */ e.jsx("span", { className: "cms:flex cms:justify-center", children: l && !i && /* @__PURE__ */ e.jsx(r.SortableHandle, { ...l, label: t("Move :title", { title: s.fallback }) }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:min-w-0 cms:items-center cms:gap-2", style: { paddingLeft: x * 20 }, children: [
      x > 0 && /* @__PURE__ */ e.jsx("span", { className: "cms:text-muted-foreground", "aria-hidden": !0, children: "└" }),
      i ? /* @__PURE__ */ e.jsx("span", { className: "cms:truncate cms:font-medium", children: s.title ?? s.fallback }) : (
        // The term's editor, in the language shown (untranslated: give it a title there to add it).
        /* @__PURE__ */ e.jsx(a.Link, { href: C(s), className: "cms:truncate cms:text-start cms:font-medium cms:underline-offset-4 cms:hover:underline", children: s.title ?? /* @__PURE__ */ e.jsx("span", { className: "cms:font-normal cms:text-muted-foreground cms:italic", children: t(":title · not translated", { title: s.fallback }) }) })
      ),
      s.url && /* @__PURE__ */ e.jsx("a", { href: s.url, target: "_blank", rel: "noopener noreferrer", className: "cms:text-muted-foreground cms:hover:text-foreground", "aria-label": t("View page"), title: t("View page"), children: /* @__PURE__ */ e.jsx(q, { className: "cms:size-3.5" }) })
    ] }),
    /* @__PURE__ */ e.jsx("code", { className: "cms:hidden cms:truncate cms:text-xs cms:text-muted-foreground cms:md:block", children: s.slug ?? "—" }),
    /* @__PURE__ */ e.jsx("span", { className: "cms:hidden cms:text-sm cms:text-muted-foreground cms:tabular-nums cms:md:block", children: s.entries ?? 0 }),
    /* @__PURE__ */ e.jsx("span", { className: "cms:hidden cms:text-sm cms:text-muted-foreground cms:md:block", children: r.formatDate(s.createdAt) }),
    /* @__PURE__ */ e.jsx("div", { className: "cms:flex cms:justify-end", children: i ? /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:gap-1", children: [
      /* @__PURE__ */ e.jsxs(r.Button, { variant: "outline", size: "sm", onClick: () => a.router.post(h(`cms/terms/${s.id}/restore`), {}, { preserveScroll: !0 }), children: [
        /* @__PURE__ */ e.jsx(J, {}),
        " ",
        t("Restore")
      ] }),
      /* @__PURE__ */ e.jsxs(
        r.Button,
        {
          variant: "ghost",
          size: "sm",
          className: "cms:text-destructive",
          onClick: () => w(
            t('Permanently delete ":title" in every language? Entries lose it.', { title: s.fallback }) + L(s),
            () => a.router.delete(h(`cms/terms/${s.id}/force`), { preserveScroll: !0, data: B(s) > 0 ? { force: 1 } : {} }),
            { label: t("Permanently delete"), destructive: !0 }
          ),
          children: [
            /* @__PURE__ */ e.jsx(k, {}),
            " ",
            t("Permanently delete")
          ]
        }
      )
    ] }) : /* @__PURE__ */ e.jsxs(r.DropdownMenu, { children: [
      /* @__PURE__ */ e.jsx(r.DropdownMenuTrigger, { asChild: !0, children: /* @__PURE__ */ e.jsx(r.Button, { variant: "ghost", size: "icon", className: "cms:size-8", "aria-label": t("Actions for :title", { title: s.fallback }), children: /* @__PURE__ */ e.jsx(K, {}) }) }),
      /* @__PURE__ */ e.jsxs(r.DropdownMenuContent, { align: "end", children: [
        /* @__PURE__ */ e.jsx(r.DropdownMenuItem, { asChild: !0, children: /* @__PURE__ */ e.jsxs(a.Link, { href: C(s), children: [
          /* @__PURE__ */ e.jsx(Q, {}),
          " ",
          t("Edit")
        ] }) }),
        c.hierarchical && s.title !== null && /* @__PURE__ */ e.jsx(r.DropdownMenuItem, { asChild: !0, children: /* @__PURE__ */ e.jsxs(a.Link, { href: `${u}/create?locale=${encodeURIComponent(o)}&parent=${s.id}`, children: [
          /* @__PURE__ */ e.jsx(S, {}),
          " ",
          t("Add a term under it")
        ] }) }),
        /* @__PURE__ */ e.jsx(r.DropdownMenuSeparator, {}),
        /* @__PURE__ */ e.jsxs(r.DropdownMenuItem, { className: "cms:text-destructive", onSelect: () => E(s), children: [
          /* @__PURE__ */ e.jsx(k, {}),
          " ",
          t("Move to trash")
        ] })
      ] })
    ] }) })
  ] }), I = (s) => /* @__PURE__ */ e.jsx(r.SortableList, { items: $(n, s), getId: (l) => n[l].id, getLabel: (l) => n[l].title ?? n[l].fallback, disabled: i, onReorder: (l) => R(s, l), className: "cms:gap-0", children: (l, { handle: x, isOverlay: j }) => /* @__PURE__ */ e.jsxs("div", { className: j ? "cms:rounded-md cms:bg-card cms:shadow-md" : "", children: [
    N(n[l], x, n[l].depth),
    !j && !i && $(n, l).length > 0 && I(l)
  ] }) });
  return /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-4", children: [
    /* @__PURE__ */ e.jsx(a.Head, { title: c.title }),
    D,
    /* @__PURE__ */ e.jsx(
      r.PageHeader,
      {
        title: i ? /* @__PURE__ */ e.jsx(r.TrashTitle, { children: c.title }) : c.title,
        primary: !i && /* @__PURE__ */ e.jsx(r.Button, { asChild: !0, children: /* @__PURE__ */ e.jsxs(a.Link, { href: `${u}/create?locale=${encodeURIComponent(o)}`, children: [
          /* @__PURE__ */ e.jsx(S, {}),
          " ",
          t("New term")
        ] }) }),
        menu: [
          ...z.map((s) => ({ label: s.title, href: s.url, group: t("Used by collections") })),
          ...(c.indexPages ?? []).map((s) => ({ label: s.collection === null ? t("Index page") : t("Index page: :collection", { collection: s.title }), href: s.url, icon: /* @__PURE__ */ e.jsx(W, {}), group: t("Pages") })),
          ...c.settings ? [{ label: t("Taxonomy settings"), href: c.settings, icon: /* @__PURE__ */ e.jsx(A, {}), group: t("Structure") }] : [],
          ...c.blueprint ? [{ label: t("Edit blueprint"), href: c.blueprint, icon: /* @__PURE__ */ e.jsx(F, {}), group: t("Structure") }] : []
        ],
        children: d.length > 1 && /* @__PURE__ */ e.jsxs(r.Select, { value: c.handle, onValueChange: (s) => a.router.get(h(`cms/taxonomies/${s}/terms`)), children: [
          /* @__PURE__ */ e.jsx(r.SelectTrigger, { className: "cms:w-48", "aria-label": t("Taxonomy"), children: /* @__PURE__ */ e.jsx(r.SelectValue, {}) }),
          /* @__PURE__ */ e.jsx(r.SelectContent, { children: d.map((s) => /* @__PURE__ */ e.jsx(r.SelectItem, { value: s.handle, children: s.title }, s.handle)) })
        ] })
      }
    ),
    i && /* @__PURE__ */ e.jsx(r.TrashBanner, { items: t("terms"), onBack: () => a.router.get(u, { locale: o }), backLabel: t("Back to terms") }),
    /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-wrap cms:items-center cms:gap-3", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cms:relative cms:w-full cms:max-w-xs", children: [
        /* @__PURE__ */ e.jsx(G, { className: "cms:pointer-events-none cms:absolute cms:top-1/2 cms:start-3 cms:size-4 cms:-translate-y-1/2 cms:text-muted-foreground" }),
        /* @__PURE__ */ e.jsx(
          r.Input,
          {
            className: "cms:ps-9",
            placeholder: t("Search terms…"),
            "aria-label": t("Search terms"),
            value: b,
            onChange: (s) => P(s.target.value)
          }
        )
      ] }),
      p.length > 1 && /* @__PURE__ */ e.jsxs(r.Select, { value: o, onValueChange: (s) => a.router.get(u, { locale: s, ...i ? { status: "trashed" } : {} }), children: [
        /* @__PURE__ */ e.jsx(r.SelectTrigger, { className: "cms:w-40", "aria-label": t("Language"), children: /* @__PURE__ */ e.jsx(r.SelectValue, {}) }),
        /* @__PURE__ */ e.jsx(r.SelectContent, { children: p.map((s) => /* @__PURE__ */ e.jsx(r.SelectItem, { value: s, children: U(s) }, s)) })
      ] }),
      !i && /* @__PURE__ */ e.jsxs(r.Button, { variant: "ghost", className: "cms:ml-auto cms:order-last", onClick: () => a.router.get(u, { locale: o, status: "trashed" }), children: [
        /* @__PURE__ */ e.jsx(k, {}),
        " ",
        t("Trash")
      ] }),
      !i && n.length > 1 && !f && /* @__PURE__ */ e.jsx("p", { className: "cms:text-sm cms:text-muted-foreground", children: c.hierarchical ? t("Drag terms to set their order; a term's parent is set in its editor (Under).") : t("Drag terms to set their order.") })
    ] }),
    /* @__PURE__ */ e.jsxs(r.Card, { className: "cms:gap-0 cms:overflow-hidden cms:py-0", children: [
      /* @__PURE__ */ e.jsxs("div", { className: `${y} cms:bg-muted/60 cms:px-3 cms:py-2.5 cms:text-sm cms:font-medium cms:text-muted-foreground`, children: [
        /* @__PURE__ */ e.jsx("span", {}),
        /* @__PURE__ */ e.jsx("span", { children: t("Title") }),
        /* @__PURE__ */ e.jsx("span", { className: "cms:hidden cms:md:block", children: t("Slug") }),
        /* @__PURE__ */ e.jsx("span", { className: "cms:hidden cms:md:block", children: t("Entries") }),
        /* @__PURE__ */ e.jsx("span", { className: "cms:hidden cms:md:block", children: t("Created") }),
        /* @__PURE__ */ e.jsx("span", { className: "cms:sr-only", children: t("Actions") })
      ] }),
      n.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "cms:flex cms:flex-col cms:items-center cms:gap-3 cms:border-t cms:border-border/60 cms:p-10 cms:text-center cms:text-muted-foreground", children: i ? t("The trash is empty.") : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        t("No terms yet."),
        /* @__PURE__ */ e.jsx(r.Button, { size: "sm", asChild: !0, children: /* @__PURE__ */ e.jsxs(a.Link, { href: `${u}/create?locale=${encodeURIComponent(o)}`, children: [
          /* @__PURE__ */ e.jsx(S, {}),
          " ",
          t("New term")
        ] }) }),
        /* @__PURE__ */ e.jsx(r.TrashHint, { count: _, onShow: () => a.router.get(u, { locale: o, status: "trashed" }) })
      ] }) }) : f ? f.length === 0 ? /* @__PURE__ */ e.jsx("p", { className: "cms:border-t cms:border-border/60 cms:p-8 cms:text-center cms:text-muted-foreground", children: t("No terms match “:search”.", { search: b }) }) : f.map((s) => /* @__PURE__ */ e.jsx(g.Fragment, { children: N(s, null, 0) }, s.id)) : i ? n.map((s) => /* @__PURE__ */ e.jsx(g.Fragment, { children: N(s, null, 0) }, s.id)) : I(-1)
    ] })
  ] });
}
const y = "cms:grid cms:items-center cms:gap-3 cms:grid-cols-[1.5rem_1fr_2.5rem] cms:md:grid-cols-[1.5rem_minmax(0,2fr)_minmax(0,1.2fr)_5rem_7rem_2.5rem]";
export {
  ie as default
};
