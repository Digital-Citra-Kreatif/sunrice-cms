import { a as h, t, j as e, r as d, f as R } from "./admin-CltB23sR.js";
import { c as $, u as a, _ as f } from "./ui-BzV6lfEf.js";
import { F as A } from "./FieldError-CcP38ikw.js";
import { C as N } from "./check-Cvm5ZpBE.js";
import { U as B, S as _, M as E } from "./undo-2-B1yF9-es.js";
import { T as v } from "./trash-Djw7mwln.js";
import { R as z } from "./rotate-ccw-BxpZ9siY.js";
import { E as M } from "./external-link-Mqd1ZxLN.js";
import { P as U } from "./pencil-BROVvpkc.js";
import { C as H } from "./chevron-left-DDGNQO3o.js";
import { C as I } from "./chevron-right-1BqdTUoX.js";
const P = {
  name: "message-square",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
        key: "18887p"
      }
    ]
  ]
};
P.node;
const L = $(P), V = () => [
  { value: "all", label: t("All") },
  { value: "pending", label: t("Pending") },
  { value: "approved", label: t("Approved") },
  { value: "spam", label: t("Spam") },
  { value: "trashed", label: t("Trash") }
], q = (n) => ({ pending: t("Pending"), approved: t("Approved"), spam: t("Spam") })[n];
function te({ tab: n, counts: m, filters: o, collections: p, comments: l, can: u, errors: y = {} }) {
  a.useBreadcrumbs([{ label: t("Comments"), href: h("cms/comments") }]);
  const [c, x] = f.useState([]), [i, C] = f.useState(null), [k, T] = a.useConfirm(), j = (s) => {
    const r = { status: n, search: o.search, collection: o.collection, ...s };
    d.router.get(h("cms/comments"), {
      ...r.status !== "all" ? { status: r.status } : {},
      ...r.search ? { search: r.search } : {},
      ...r.collection ? { collection: r.collection } : {},
      ...o.entry ? { entry: o.entry } : {}
    }, { preserveState: !0, replace: !0, onSuccess: () => x([]) });
  }, b = (s, r = {}) => d.router.post(h(s), r, { preserveScroll: !0, onSuccess: () => x([]) }), S = (s, r) => b(`cms/comments/${s.id}/status`, { status: r }), g = (s) => {
    const r = () => b("cms/comments/bulk", { action: s, ids: c });
    s === "delete" ? k(c.length === 1 ? t("Permanently delete 1 comment? This can't be undone.") : t("Permanently delete :count comments? This can't be undone.", { count: c.length }), r, { label: t("Permanently delete"), destructive: !0 }) : r();
  }, D = l.data.length > 0 && c.length === l.data.length;
  return /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-6", children: [
    /* @__PURE__ */ e.jsx(d.Head, { title: t("Comments") }),
    /* @__PURE__ */ e.jsx(a.PageHeader, { title: t("Comments") }),
    /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-wrap cms:items-center cms:gap-2", children: [
      /* @__PURE__ */ e.jsx(a.SearchInput, { value: o.search, onSearch: (s) => j({ search: s }), placeholder: t("Search text, name or email"), "aria-label": t("Search comments") }),
      p.length > 1 && /* @__PURE__ */ e.jsxs(a.Select, { value: o.collection ?? "all", onValueChange: (s) => j({ collection: s === "all" ? null : s }), children: [
        /* @__PURE__ */ e.jsx(a.SelectTrigger, { className: "cms:w-48", "aria-label": t("Collection"), children: /* @__PURE__ */ e.jsx(a.SelectValue, {}) }),
        /* @__PURE__ */ e.jsxs(a.SelectContent, { children: [
          /* @__PURE__ */ e.jsx(a.SelectItem, { value: "all", children: t("Every collection") }),
          p.map((s) => /* @__PURE__ */ e.jsx(a.SelectItem, { value: s.handle, children: s.title }, s.handle))
        ] })
      ] })
    ] }),
    o.entry !== null && /* @__PURE__ */ e.jsxs("p", { className: "cms:text-sm cms:text-muted-foreground", children: [
      t("Comments on one entry."),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "cms:underline cms:underline-offset-4", onClick: () => d.router.get(h("cms/comments")), children: t("Show all") })
    ] }),
    /* @__PURE__ */ e.jsx(a.Tabs, { value: n, onValueChange: (s) => j({ status: s }), children: /* @__PURE__ */ e.jsx(a.TabsList, { className: "cms:h-auto cms:flex-wrap cms:justify-start", children: V().map((s) => /* @__PURE__ */ e.jsxs(a.TabsTrigger, { value: s.value, title: s.value === "all" ? t("Everything but the trash") : void 0, children: [
      s.label,
      " ",
      /* @__PURE__ */ e.jsx("span", { className: "cms:ml-1 cms:text-muted-foreground", children: m[s.value] })
    ] }, s.value)) }) }),
    c.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-wrap cms:items-center cms:gap-2 cms:text-sm", role: "toolbar", "aria-label": t("With the selected comments"), children: [
      /* @__PURE__ */ e.jsx("span", { className: "cms:text-muted-foreground", children: t(":count selected", { count: c.length }) }),
      u.moderate && n !== "trashed" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        /* @__PURE__ */ e.jsxs(a.Button, { size: "sm", variant: "outline", onClick: () => g("approve"), children: [
          /* @__PURE__ */ e.jsx(N, {}),
          " ",
          t("Approve")
        ] }),
        /* @__PURE__ */ e.jsxs(a.Button, { size: "sm", variant: "outline", onClick: () => g("unapprove"), children: [
          /* @__PURE__ */ e.jsx(B, {}),
          " ",
          t("Unapprove")
        ] }),
        /* @__PURE__ */ e.jsxs(a.Button, { size: "sm", variant: "outline", onClick: () => g("spam"), children: [
          /* @__PURE__ */ e.jsx(_, {}),
          " ",
          t("Spam")
        ] })
      ] }),
      u.delete && n !== "trashed" && /* @__PURE__ */ e.jsxs(a.Button, { size: "sm", variant: "outline", onClick: () => g("trash"), children: [
        /* @__PURE__ */ e.jsx(v, {}),
        " ",
        t("Move to trash")
      ] }),
      u.delete && n === "trashed" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        /* @__PURE__ */ e.jsxs(a.Button, { size: "sm", variant: "outline", onClick: () => g("restore"), children: [
          /* @__PURE__ */ e.jsx(z, {}),
          " ",
          t("Restore")
        ] }),
        /* @__PURE__ */ e.jsxs(a.Button, { size: "sm", variant: "destructive", onClick: () => g("delete"), children: [
          /* @__PURE__ */ e.jsx(v, {}),
          " ",
          t("Permanently delete")
        ] })
      ] })
    ] }),
    l.data.length === 0 ? /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:items-center cms:gap-3 cms:rounded-xl cms:border cms:border-dashed cms:px-6 cms:py-16 cms:text-center", children: [
      /* @__PURE__ */ e.jsx("span", { className: "cms:grid cms:size-10 cms:place-items-center cms:rounded-full cms:bg-muted cms:text-muted-foreground", children: /* @__PURE__ */ e.jsx(L, { className: "cms:size-4" }) }),
      /* @__PURE__ */ e.jsx("p", { className: "cms:text-sm cms:text-muted-foreground", children: o.search ? t("No comments match.") : t("No comments here.") }),
      n !== "trashed" && /* @__PURE__ */ e.jsx(a.TrashHint, { count: m.trashed ?? 0, onShow: () => j({ status: "trashed" }) })
    ] }) : /* @__PURE__ */ e.jsxs(a.Card, { className: "cms:divide-y cms:p-0", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:items-center cms:gap-3 cms:px-4 cms:py-2 cms:text-sm cms:text-muted-foreground", children: [
        /* @__PURE__ */ e.jsx(a.Checkbox, { checked: D, "aria-label": t("Select all"), onCheckedChange: (s) => x(s ? l.data.map((r) => r.id) : []) }),
        /* @__PURE__ */ e.jsx("span", { children: t(":from–:to of :total", { from: l.from, to: l.to, total: l.total }) })
      ] }),
      l.data.map((s) => /* @__PURE__ */ e.jsxs("article", { className: "cms:flex cms:gap-3 cms:px-4 cms:py-4", "aria-labelledby": `comment-${s.id}-author`, children: [
        /* @__PURE__ */ e.jsx(
          a.Checkbox,
          {
            checked: c.includes(s.id),
            "aria-label": t("Select :author's comment", { author: s.author }),
            onCheckedChange: (r) => x(r ? [...c, s.id] : c.filter((F) => F !== s.id))
          }
        ),
        /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:min-w-0 cms:flex-1 cms:flex-col cms:gap-2", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-wrap cms:items-center cms:gap-x-3 cms:gap-y-1 cms:text-sm", children: [
            /* @__PURE__ */ e.jsx("span", { id: `comment-${s.id}-author`, className: "cms:font-medium", children: s.author }),
            s.email && /* @__PURE__ */ e.jsx("span", { className: "cms:text-muted-foreground", children: s.email }),
            s.member && /* @__PURE__ */ e.jsx(a.Badge, { variant: "outline", children: t("Signed in") }),
            !s.trashed && /* @__PURE__ */ e.jsx(a.Badge, { variant: s.status === "approved" ? "success" : s.status === "spam" ? "destructive" : "warning", children: q(s.status) }),
            /* @__PURE__ */ e.jsxs("span", { className: "cms:text-muted-foreground", children: [
              s.createdAt ? R(s.createdAt) : "",
              " · ",
              s.locale.toUpperCase()
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("p", { className: "cms:text-sm cms:text-muted-foreground", children: [
            t("On"),
            " ",
            s.entry.url ? /* @__PURE__ */ e.jsxs("a", { href: s.entry.url, target: "_blank", rel: "noreferrer", className: "cms:underline-offset-4 hover:cms:underline", children: [
              s.entry.title,
              " ",
              /* @__PURE__ */ e.jsx(M, { className: "cms:inline cms:size-3" })
            ] }) : s.entry.title,
            s.parent && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              " · ",
              t("replying to :author: “:excerpt”", { author: s.parent.author, excerpt: s.parent.excerpt })
            ] })
          ] }),
          /* @__PURE__ */ e.jsx("p", { className: "cms:whitespace-pre-wrap cms:break-words", children: s.body }),
          /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-wrap cms:gap-1", children: [
            u.moderate && !s.trashed && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              s.status !== "approved" && /* @__PURE__ */ e.jsxs(a.Button, { size: "sm", variant: "ghost", onClick: () => S(s, "approved"), children: [
                /* @__PURE__ */ e.jsx(N, {}),
                " ",
                t("Approve")
              ] }),
              s.status === "approved" && /* @__PURE__ */ e.jsxs(a.Button, { size: "sm", variant: "ghost", onClick: () => S(s, "pending"), children: [
                /* @__PURE__ */ e.jsx(B, {}),
                " ",
                t("Unapprove")
              ] }),
              s.status !== "spam" && /* @__PURE__ */ e.jsxs(a.Button, { size: "sm", variant: "ghost", onClick: () => S(s, "spam"), children: [
                /* @__PURE__ */ e.jsx(_, {}),
                " ",
                t("Spam")
              ] }),
              s.status !== "spam" && /* @__PURE__ */ e.jsxs(a.Button, { size: "sm", variant: "ghost", onClick: () => C({ row: s, mode: "reply" }), children: [
                /* @__PURE__ */ e.jsx(E, {}),
                " ",
                t("Reply")
              ] }),
              /* @__PURE__ */ e.jsxs(a.Button, { size: "sm", variant: "ghost", onClick: () => C({ row: s, mode: "edit" }), children: [
                /* @__PURE__ */ e.jsx(U, {}),
                " ",
                t("Edit")
              ] })
            ] }),
            u.delete && !s.trashed && /* @__PURE__ */ e.jsxs(a.Button, { size: "sm", variant: "ghost", onClick: () => d.router.delete(h(`cms/comments/${s.id}`), { preserveScroll: !0 }), children: [
              /* @__PURE__ */ e.jsx(v, {}),
              " ",
              t("Move to trash")
            ] }),
            u.delete && s.trashed && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsxs(a.Button, { size: "sm", variant: "ghost", onClick: () => b(`cms/comments/${s.id}/restore`), children: [
                /* @__PURE__ */ e.jsx(z, {}),
                " ",
                t("Restore")
              ] }),
              /* @__PURE__ */ e.jsxs(a.Button, { size: "sm", variant: "ghost", onClick: () => k(
                t("Permanently delete this comment? Replies to it stay."),
                () => d.router.delete(h(`cms/comments/${s.id}/force`), { preserveScroll: !0 }),
                { label: t("Permanently delete"), destructive: !0 }
              ), children: [
                /* @__PURE__ */ e.jsx(v, {}),
                " ",
                t("Permanently delete")
              ] })
            ] })
          ] })
        ] })
      ] }, s.id))
    ] }),
    (l.prev_page_url || l.next_page_url) && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:justify-end cms:gap-2", children: [
      /* @__PURE__ */ e.jsxs(a.Button, { variant: "outline", size: "sm", disabled: !l.prev_page_url, onClick: () => l.prev_page_url && d.router.get(l.prev_page_url), children: [
        /* @__PURE__ */ e.jsx(H, {}),
        " ",
        t("Newer")
      ] }),
      /* @__PURE__ */ e.jsxs(a.Button, { variant: "outline", size: "sm", disabled: !l.next_page_url, onClick: () => l.next_page_url && d.router.get(l.next_page_url), children: [
        t("Older"),
        " ",
        /* @__PURE__ */ e.jsx(I, {})
      ] })
    ] }),
    i && /* @__PURE__ */ e.jsx(O, { row: i.row, mode: i.mode, error: y.body, onClose: () => C(null) }, `${i.mode}-${i.row.id}`),
    T
  ] });
}
function O({ row: n, mode: m, error: o, onClose: p }) {
  const [l, u] = f.useState(m === "edit" ? n.body : ""), [y, c] = f.useState(!1), x = () => {
    c(!0);
    const i = { preserveScroll: !0, onSuccess: p, onFinish: () => c(!1) };
    m === "reply" ? d.router.post(h(`cms/comments/${n.id}/reply`), { body: l }, i) : d.router.put(h(`cms/comments/${n.id}`), { body: l }, i);
  };
  return /* @__PURE__ */ e.jsx(a.Dialog, { open: !0, onOpenChange: (i) => !i && p(), children: /* @__PURE__ */ e.jsxs(a.DialogContent, { children: [
    /* @__PURE__ */ e.jsxs(a.DialogHeader, { children: [
      /* @__PURE__ */ e.jsx(a.DialogTitle, { children: m === "reply" ? t("Reply to :author", { author: n.author }) : t("Edit :author's comment", { author: n.author }) }),
      /* @__PURE__ */ e.jsx(a.DialogDescription, { children: m === "reply" ? n.status === "pending" ? t("Your reply is published at once, and approves this comment.") : t("Your reply is published at once, under your name.") : t("Fix a typo or remove a link.") })
    ] }),
    m === "reply" && /* @__PURE__ */ e.jsx("p", { className: "cms:max-h-32 cms:overflow-auto cms:whitespace-pre-wrap cms:text-sm cms:text-muted-foreground", children: n.body }),
    /* @__PURE__ */ e.jsx(
      a.Textarea,
      {
        "aria-label": m === "reply" ? t("Your reply") : t("Comment"),
        rows: 5,
        value: l,
        "aria-invalid": o !== void 0,
        onChange: (i) => u(i.target.value)
      }
    ),
    /* @__PURE__ */ e.jsx(A, { message: o }),
    /* @__PURE__ */ e.jsxs(a.DialogFooter, { children: [
      /* @__PURE__ */ e.jsx(a.Button, { type: "button", variant: "outline", onClick: p, children: t("Cancel") }),
      /* @__PURE__ */ e.jsx(a.Button, { type: "button", disabled: l.trim() === "" || y, onClick: x, children: m === "reply" ? t("Post reply") : t("Save") })
    ] })
  ] }) });
}
export {
  te as default
};
