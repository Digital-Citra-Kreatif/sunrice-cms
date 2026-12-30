import { a as m, t as a, j as e, r as o } from "./admin-B6ABzDjB.js";
import { c as w, u as s, _ as N } from "./ui-BzV6lfEf.js";
import { P as S } from "./plus-Cn7AaagX.js";
import { D as C } from "./download-O5RUS1Kt.js";
import { L as T } from "./layout-template-Btp-VVsS.js";
import { T as y } from "./trash-Djw7mwln.js";
const f = {
  name: "inbox",
  size: 24,
  node: [
    ["polyline", { points: "22 12 16 12 14 15 10 15 8 12 2 12", key: "o97t9d" }],
    [
      "path",
      {
        d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
        key: "oot6mr"
      }
    ]
  ]
};
f.node;
const D = w(f), _ = 3;
function B({ form: n, forms: h, submissions: r, can: u, createForm: i = null, blueprint: p = null }) {
  s.useBreadcrumbs([{ label: a("Submissions"), href: m("cms/submissions") }, ...n ? [{ label: n.title }] : []]);
  const [t, d] = N.useState(null), [j, g] = s.useConfirm();
  if (!n || !r)
    return /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-4", children: [
      /* @__PURE__ */ e.jsx(o.Head, { title: a("Submissions") }),
      /* @__PURE__ */ e.jsx(s.PageHeader, { title: a("Submissions"), description: a("What visitors send through the site's forms.") }),
      /* @__PURE__ */ e.jsxs(s.Card, { className: "cms:flex cms:flex-col cms:items-center cms:gap-3 cms:px-6 cms:py-14 cms:text-center", children: [
        /* @__PURE__ */ e.jsx(D, { className: "cms:size-8 cms:text-muted-foreground" }),
        /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-1", children: [
          /* @__PURE__ */ e.jsx("p", { className: "cms:font-medium", children: a("No forms yet") }),
          /* @__PURE__ */ e.jsx("p", { className: "cms:max-w-sm cms:text-sm cms:text-muted-foreground", children: i ? a("Create a form, put it on a page, and what visitors send shows up here.") : a("Once someone creates a form and puts it on a page, what visitors send shows up here.") })
        ] }),
        i && /* @__PURE__ */ e.jsx(s.Button, { asChild: !0, children: /* @__PURE__ */ e.jsxs(o.Link, { href: i, children: [
          /* @__PURE__ */ e.jsx(S, {}),
          " ",
          a("Create a form")
        ] }) })
      ] })
    ] });
  const x = (r.data[0]?.rows ?? []).slice(0, _), v = (l) => j(
    a("Permanently delete this submission? It can't be restored."),
    () => o.router.delete(m(`cms/submissions/${l.id}`), { preserveScroll: !0, onSuccess: () => d(null) }),
    { label: a("Permanently delete"), destructive: !0 }
  );
  return /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-6", children: [
    /* @__PURE__ */ e.jsx(o.Head, { title: a(":form submissions", { form: n.title }) }),
    /* @__PURE__ */ e.jsx(
      s.PageHeader,
      {
        title: n.title,
        menu: [
          ...r.total > 0 && u.export ? [{ label: a("Export CSV"), href: m(`cms/forms/${n.handle}/submissions/export`), download: !0, icon: /* @__PURE__ */ e.jsx(C, {}) }] : [],
          ...p ? [{ label: a("Edit blueprint"), href: p, icon: /* @__PURE__ */ e.jsx(T, {}) }] : []
        ],
        children: h.length > 1 && /* @__PURE__ */ e.jsxs(s.Select, { value: n.handle, onValueChange: (l) => o.router.get(m(`cms/forms/${l}/submissions`)), children: [
          /* @__PURE__ */ e.jsx(s.SelectTrigger, { className: "cms:w-56", "aria-label": a("Form"), children: /* @__PURE__ */ e.jsx(s.SelectValue, {}) }),
          /* @__PURE__ */ e.jsx(s.SelectContent, { children: h.map((l) => /* @__PURE__ */ e.jsxs(s.SelectItem, { value: l.handle, children: [
            l.title,
            " (",
            l.count,
            ")"
          ] }, l.handle)) })
        ] })
      }
    ),
    /* @__PURE__ */ e.jsxs(s.Card, { className: "cms:gap-0 cms:overflow-hidden cms:py-0", children: [
      /* @__PURE__ */ e.jsxs(s.Table, { className: "sunrice-resource-table", role: "table", children: [
        /* @__PURE__ */ e.jsx(s.TableHeader, { className: "cms:bg-muted/60", role: "rowgroup", children: /* @__PURE__ */ e.jsxs(s.TableRow, { className: "cms:hover:bg-transparent", role: "row", children: [
          /* @__PURE__ */ e.jsx(s.TableHead, { role: "columnheader", children: a("Sent") }),
          x.map((l) => /* @__PURE__ */ e.jsx(s.TableHead, { role: "columnheader", children: l.label }, l.handle))
        ] }) }),
        /* @__PURE__ */ e.jsxs(s.TableBody, { role: "rowgroup", children: [
          r.data.length === 0 && /* @__PURE__ */ e.jsx(s.TableRow, { role: "row", children: /* @__PURE__ */ e.jsx(s.TableCell, { role: "cell", "data-col": "empty", colSpan: x.length + 1, className: "cms:h-24 cms:text-center cms:text-muted-foreground", children: a("Nothing sent yet.") }) }),
          r.data.map((l) => /* @__PURE__ */ e.jsxs(s.TableRow, { role: "row", children: [
            /* @__PURE__ */ e.jsx(s.TableCell, { role: "cell", "data-col": "title", className: "cms:whitespace-nowrap", children: /* @__PURE__ */ e.jsx("button", { type: "button", className: "cms:font-medium cms:underline-offset-4 cms:hover:underline", onClick: () => d(l), children: s.formatDateTime(l.createdAt) }) }),
            x.map((c) => /* @__PURE__ */ e.jsx(s.TableCell, { role: "cell", "data-col": "field", "data-label": c.label, children: /* @__PURE__ */ e.jsx("div", { className: "cms:max-w-64 cms:truncate cms:max-lg:max-w-none cms:max-lg:whitespace-normal cms:max-lg:[overflow-wrap:anywhere]", children: l.rows.find((b) => b.handle === c.handle)?.value || "—" }) }, c.handle))
          ] }, l.id))
        ] })
      ] }),
      /* @__PURE__ */ e.jsx(s.ListFooter, { from: r.from, to: r.to, total: r.total, page: r.current_page, pages: r.last_page, prevUrl: r.prev_page_url, nextUrl: r.next_page_url })
    ] }),
    /* @__PURE__ */ e.jsx(s.Dialog, { open: t !== null, onOpenChange: (l) => !l && d(null), children: /* @__PURE__ */ e.jsxs(s.DialogContent, { className: "cms:max-h-[85vh] cms:overflow-y-auto", children: [
      /* @__PURE__ */ e.jsxs(s.DialogHeader, { children: [
        /* @__PURE__ */ e.jsx(s.DialogTitle, { children: n.title }),
        /* @__PURE__ */ e.jsxs(s.DialogDescription, { children: [
          a("Sent :date", { date: s.formatDateTime(t?.createdAt ?? null) }),
          " · ",
          t?.locale.toUpperCase()
        ] })
      ] }),
      /* @__PURE__ */ e.jsx("dl", { className: "cms:flex cms:flex-col cms:gap-3 cms:text-sm", children: t?.rows.map((l) => /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("dt", { className: "cms:font-medium", children: l.label }),
        /* @__PURE__ */ e.jsx("dd", { className: "cms:whitespace-pre-wrap cms:break-words cms:text-muted-foreground", children: l.files && l.files.length > 0 ? /* @__PURE__ */ e.jsx("ul", { className: "cms:flex cms:flex-col cms:gap-1", children: l.files.map((c) => /* @__PURE__ */ e.jsx("li", { children: /* @__PURE__ */ e.jsx("a", { href: c.url, className: "cms:underline cms:underline-offset-4 cms:hover:text-foreground", download: !0, children: c.name }) }, c.url)) }) : l.file ? /* @__PURE__ */ e.jsx("a", { href: l.file, className: "cms:underline cms:underline-offset-4 cms:hover:text-foreground", download: !0, children: l.value }) : l.value || "—" })
      ] }, l.handle)) }),
      t && (t.visitor.ip || t.visitor.userAgent || t.visitor.referrer) && /* @__PURE__ */ e.jsx("dl", { className: "cms:flex cms:flex-col cms:gap-3 cms:border-t cms:pt-3 cms:text-sm", children: [[a("IP address"), t.visitor.ip], [a("Browser"), t.visitor.userAgent], [a("Sent from"), t.visitor.referrer]].map(([l, c]) => c && /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("dt", { className: "cms:font-medium", children: l }),
        /* @__PURE__ */ e.jsx("dd", { className: "cms:break-all cms:text-muted-foreground", children: c })
      ] }, l)) }),
      u.delete && t && /* @__PURE__ */ e.jsx(s.DialogFooter, { children: /* @__PURE__ */ e.jsxs(s.Button, { variant: "destructive", onClick: () => v(t), children: [
        /* @__PURE__ */ e.jsx(y, {}),
        " ",
        a("Delete")
      ] }) })
    ] }) }),
    g
  ] });
}
export {
  B as default
};
