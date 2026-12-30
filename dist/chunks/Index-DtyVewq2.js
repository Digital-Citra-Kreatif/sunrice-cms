import { a as i, t, j as e, r as o } from "./admin-BZq1ckGx.js";
import { c as b, u as s, _ as C } from "./ui-BzV6lfEf.js";
import { P as w } from "./plus-Cn7AaagX.js";
import { D as S } from "./download-O5RUS1Kt.js";
import { L as T } from "./layout-template-Btp-VVsS.js";
import { C as _ } from "./chevron-left-DDGNQO3o.js";
import { C as y } from "./chevron-right-1BqdTUoX.js";
import { T as D } from "./trash-Djw7mwln.js";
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
const k = b(f), H = 3;
function U({ form: n, forms: h, submissions: a, can: u, createForm: m = null, blueprint: p = null }) {
  s.useBreadcrumbs([{ label: t("Submissions"), href: i("cms/submissions") }, ...n ? [{ label: n.title }] : []]);
  const [r, d] = C.useState(null), [j, g] = s.useConfirm();
  if (!n || !a)
    return /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-4", children: [
      /* @__PURE__ */ e.jsx(o.Head, { title: t("Submissions") }),
      /* @__PURE__ */ e.jsx(s.PageHeader, { title: t("Submissions"), description: t("What visitors send through the site's forms.") }),
      /* @__PURE__ */ e.jsxs(s.Card, { className: "cms:flex cms:flex-col cms:items-center cms:gap-3 cms:px-6 cms:py-14 cms:text-center", children: [
        /* @__PURE__ */ e.jsx(k, { className: "cms:size-8 cms:text-muted-foreground" }),
        /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-1", children: [
          /* @__PURE__ */ e.jsx("p", { className: "cms:font-medium", children: t("No forms yet") }),
          /* @__PURE__ */ e.jsx("p", { className: "cms:max-w-sm cms:text-sm cms:text-muted-foreground", children: m ? t("Create a form, put it on a page, and what visitors send shows up here.") : t("Once someone creates a form and puts it on a page, what visitors send shows up here.") })
        ] }),
        m && /* @__PURE__ */ e.jsx(s.Button, { asChild: !0, children: /* @__PURE__ */ e.jsxs(o.Link, { href: m, children: [
          /* @__PURE__ */ e.jsx(w, {}),
          " ",
          t("Create a form")
        ] }) })
      ] })
    ] });
  const x = (a.data[0]?.rows ?? []).slice(0, H), v = (l) => j(
    t("Permanently delete this submission? It can't be restored."),
    () => o.router.delete(i(`cms/submissions/${l.id}`), { preserveScroll: !0, onSuccess: () => d(null) }),
    { label: t("Permanently delete"), destructive: !0 }
  );
  return /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-6", children: [
    /* @__PURE__ */ e.jsx(o.Head, { title: t(":form submissions", { form: n.title }) }),
    /* @__PURE__ */ e.jsx(
      s.PageHeader,
      {
        title: n.title,
        menu: [
          ...a.total > 0 && u.export ? [{ label: t("Export CSV"), href: i(`cms/forms/${n.handle}/submissions/export`), download: !0, icon: /* @__PURE__ */ e.jsx(S, {}) }] : [],
          ...p ? [{ label: t("Edit blueprint"), href: p, icon: /* @__PURE__ */ e.jsx(T, {}) }] : []
        ],
        children: h.length > 1 && /* @__PURE__ */ e.jsxs(s.Select, { value: n.handle, onValueChange: (l) => o.router.get(i(`cms/forms/${l}/submissions`)), children: [
          /* @__PURE__ */ e.jsx(s.SelectTrigger, { className: "cms:w-56", "aria-label": t("Form"), children: /* @__PURE__ */ e.jsx(s.SelectValue, {}) }),
          /* @__PURE__ */ e.jsx(s.SelectContent, { children: h.map((l) => /* @__PURE__ */ e.jsxs(s.SelectItem, { value: l.handle, children: [
            l.title,
            " (",
            l.count,
            ")"
          ] }, l.handle)) })
        ] })
      }
    ),
    /* @__PURE__ */ e.jsx(s.Card, { className: "cms:py-0", children: /* @__PURE__ */ e.jsxs(s.Table, { children: [
      /* @__PURE__ */ e.jsx(s.TableHeader, { children: /* @__PURE__ */ e.jsxs(s.TableRow, { children: [
        /* @__PURE__ */ e.jsx(s.TableHead, { children: t("Sent") }),
        x.map((l) => /* @__PURE__ */ e.jsx(s.TableHead, { children: l.label }, l.handle))
      ] }) }),
      /* @__PURE__ */ e.jsxs(s.TableBody, { children: [
        a.data.length === 0 && /* @__PURE__ */ e.jsx(s.TableRow, { children: /* @__PURE__ */ e.jsx(s.TableCell, { colSpan: x.length + 1, className: "cms:py-8 cms:text-center cms:text-muted-foreground", children: t("Nothing sent yet.") }) }),
        a.data.map((l) => /* @__PURE__ */ e.jsxs(s.TableRow, { children: [
          /* @__PURE__ */ e.jsx(s.TableCell, { className: "cms:whitespace-nowrap", children: /* @__PURE__ */ e.jsx("button", { type: "button", className: "cms:font-medium cms:hover:underline", onClick: () => d(l), children: s.formatDateTime(l.createdAt) }) }),
          x.map((c) => /* @__PURE__ */ e.jsx(s.TableCell, { className: "cms:max-w-64 cms:truncate", children: l.rows.find((N) => N.handle === c.handle)?.value }, c.handle))
        ] }, l.id))
      ] })
    ] }) }),
    a.total > 0 && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:items-center cms:justify-between cms:text-sm cms:text-muted-foreground", children: [
      /* @__PURE__ */ e.jsx("span", { children: t(":from–:to of :total", { from: a.from, to: a.to, total: a.total }) }),
      /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:gap-2", children: [
        /* @__PURE__ */ e.jsx(
          s.Button,
          {
            variant: "outline",
            size: "icon",
            "aria-label": t("Previous page"),
            disabled: !a.prev_page_url,
            onClick: () => a.prev_page_url && o.router.get(a.prev_page_url, {}, { preserveScroll: !0 }),
            children: /* @__PURE__ */ e.jsx(_, {})
          }
        ),
        /* @__PURE__ */ e.jsx(
          s.Button,
          {
            variant: "outline",
            size: "icon",
            "aria-label": t("Next page"),
            disabled: !a.next_page_url,
            onClick: () => a.next_page_url && o.router.get(a.next_page_url, {}, { preserveScroll: !0 }),
            children: /* @__PURE__ */ e.jsx(y, {})
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ e.jsx(s.Dialog, { open: r !== null, onOpenChange: (l) => !l && d(null), children: /* @__PURE__ */ e.jsxs(s.DialogContent, { className: "cms:max-h-[85vh] cms:overflow-y-auto", children: [
      /* @__PURE__ */ e.jsxs(s.DialogHeader, { children: [
        /* @__PURE__ */ e.jsx(s.DialogTitle, { children: n.title }),
        /* @__PURE__ */ e.jsxs(s.DialogDescription, { children: [
          t("Sent :date", { date: s.formatDateTime(r?.createdAt ?? null) }),
          " · ",
          r?.locale.toUpperCase()
        ] })
      ] }),
      /* @__PURE__ */ e.jsx("dl", { className: "cms:flex cms:flex-col cms:gap-3 cms:text-sm", children: r?.rows.map((l) => /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("dt", { className: "cms:font-medium", children: l.label }),
        /* @__PURE__ */ e.jsx("dd", { className: "cms:whitespace-pre-wrap cms:break-words cms:text-muted-foreground", children: l.files && l.files.length > 0 ? /* @__PURE__ */ e.jsx("ul", { className: "cms:flex cms:flex-col cms:gap-1", children: l.files.map((c) => /* @__PURE__ */ e.jsx("li", { children: /* @__PURE__ */ e.jsx("a", { href: c.url, className: "cms:underline cms:underline-offset-4 hover:cms:text-foreground", download: !0, children: c.name }) }, c.url)) }) : l.file ? /* @__PURE__ */ e.jsx("a", { href: l.file, className: "cms:underline cms:underline-offset-4 hover:cms:text-foreground", download: !0, children: l.value }) : l.value || "—" })
      ] }, l.handle)) }),
      r && (r.visitor.ip || r.visitor.userAgent || r.visitor.referrer) && /* @__PURE__ */ e.jsx("dl", { className: "cms:flex cms:flex-col cms:gap-3 cms:border-t cms:pt-3 cms:text-sm", children: [[t("IP address"), r.visitor.ip], [t("Browser"), r.visitor.userAgent], [t("Sent from"), r.visitor.referrer]].map(([l, c]) => c && /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("dt", { className: "cms:font-medium", children: l }),
        /* @__PURE__ */ e.jsx("dd", { className: "cms:break-all cms:text-muted-foreground", children: c })
      ] }, l)) }),
      u.delete && r && /* @__PURE__ */ e.jsx(s.DialogFooter, { children: /* @__PURE__ */ e.jsxs(s.Button, { variant: "destructive", onClick: () => v(r), children: [
        /* @__PURE__ */ e.jsx(D, {}),
        " ",
        t("Delete")
      ] }) })
    ] }) }),
    g
  ] });
}
export {
  U as default
};
