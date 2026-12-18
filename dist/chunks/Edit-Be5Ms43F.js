import { j as e, t as s, f as C, a as L, r as b, b as Ee, d as rs, e as cs, l as U, c as os, g as ds, h as ms, i as us, k as hs, s as ps } from "./admin-NVqir8Y_.js";
import { c as F, _ as k, u as a } from "./ui-BzV6lfEf.js";
import { u as xs, T as Ne } from "./Confirm-BzcoaExO.js";
import { s as gs, w as fs, T as vs } from "./seo-Ch1bWHbt.js";
import { E as Ce, a as _e, C as te, T as bs } from "./TermsPicker-RE3ygdZJ.js";
import { E as js } from "./EntriesPicker-BsW_DhUL.js";
import { C as Be } from "./check-Cvm5ZpBE.js";
import { S as ws, M as ks, U as oe } from "./undo-2-B1yF9-es.js";
import { F as Ns, e as Cs } from "./languages-CBDMNmRD.js";
import { S as Ss, P as ys } from "./PluginCards-Dbiqlcaa.js";
import { F as z } from "./FieldError-BSqEK-Zb.js";
import { C as Ds, z as $s, b as Ts, h as As, A as Ms } from "./FieldInput-FBXWMiv5.js";
import { R as Ls } from "./rotate-ccw-BxpZ9siY.js";
import { L as Ps } from "./link-2-HefnCw8K.js";
import { C as ze } from "./copy-D11fpdhs.js";
import { L as Es } from "./layout-template-Btp-VVsS.js";
import { L as Fe } from "./loader-circle-CjVcQmAV.js";
import { E as _s } from "./external-link-Mqd1ZxLN.js";
const Ie = {
  name: "arrow-right",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
  ]
};
Ie.node;
const Se = F(Ie);
const Re = {
  name: "calendar-clock",
  size: 24,
  node: [
    ["path", { d: "M16 14v2.2l1.6 1", key: "fo4ql5" }],
    ["path", { d: "M16 2v3", key: "otl347" }],
    ["path", { d: "M21 7.338V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h2.338", key: "7hb8p4" }],
    ["path", { d: "M3 9h5.859", key: "numkqi" }],
    ["path", { d: "M8 2v3", key: "1ioesn" }],
    ["circle", { cx: "16", cy: "16", r: "6", key: "qoo3c4" }]
  ]
};
Re.node;
const de = F(Re);
const Oe = {
  name: "ellipsis-vertical",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "12", cy: "5", r: "1", key: "gxeob9" }],
    ["circle", { cx: "12", cy: "19", r: "1", key: "lyex9k" }]
  ],
  aliases: ["more-vertical"]
};
Oe.node;
const Bs = F(Oe);
const Ke = {
  name: "eye",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
        key: "1nclc0"
      }
    ],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
  ]
};
Ke.node;
const zs = F(Ke);
const Ve = {
  name: "git-compare",
  size: 24,
  node: [
    ["circle", { cx: "18", cy: "18", r: "3", key: "1xkwt0" }],
    ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
    ["path", { d: "M13 6h3a2 2 0 0 1 2 2v7", key: "1yeb86" }],
    ["path", { d: "M11 18H8a2 2 0 0 1-2-2V9", key: "19pyzm" }]
  ]
};
Ve.node;
const Fs = F(Ve);
const Ue = {
  name: "languages",
  size: 24,
  node: [
    ["path", { d: "m5 8 6 6", key: "1wu5hv" }],
    ["path", { d: "m4 14 6-6 2-3", key: "1k1g8d" }],
    ["path", { d: "M2 5h12", key: "or177f" }],
    ["path", { d: "M7 2h1", key: "1t2jsx" }],
    ["path", { d: "m22 22-5-10-5 10", key: "don7ne" }],
    ["path", { d: "M14 18h6", key: "1m8k6r" }]
  ]
};
Ue.node;
const ye = F(Ue);
const qe = {
  name: "send",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
        key: "1ffxy3"
      }
    ],
    ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
  ]
};
qe.node;
const Is = F(qe);
function De(l) {
  return l.match(/\n|[^\s]+[^\S\n]*|[^\S\n]+/g) ?? [];
}
const Rs = 25e4;
function Os(l, i) {
  if (l === i) return l === "" ? [] : [{ text: l, op: "same" }];
  const r = De(l), o = De(i);
  if (r.length * o.length > Rs)
    return [...l ? [{ text: l, op: "removed" }] : [], ...i ? [{ text: i, op: "added" }] : []];
  const u = r.length + 1, t = o.length + 1, d = new Uint32Array(u * t);
  for (let h = r.length - 1; h >= 0; h--)
    for (let j = o.length - 1; j >= 0; j--)
      d[h * t + j] = r[h].trimEnd() === o[j].trimEnd() ? d[(h + 1) * t + j + 1] + 1 : Math.max(d[(h + 1) * t + j], d[h * t + j + 1]);
  const p = [], x = (h, j) => {
    const y = p[p.length - 1];
    y && y.op === j ? y.text += h : p.push({ text: h, op: j });
  };
  let f = 0, m = 0;
  for (; f < r.length && m < o.length; )
    r[f].trimEnd() === o[m].trimEnd() ? (x(o[m], "same"), f++, m++) : d[(f + 1) * t + m] >= d[f * t + m + 1] ? x(r[f++], "removed") : x(o[m++], "added");
  for (; f < r.length; ) x(r[f++], "removed");
  for (; m < o.length; ) x(o[m++], "added");
  return p;
}
function Ks(l, i) {
  return l.filter((r) => r.op === "same" || r.op === (i === "old" ? "removed" : "added"));
}
const $e = { preserveScroll: !0, preserveState: !0 };
function Vs({ entryId: l, comments: i }) {
  const [r, o] = k.useState(null), [u, t] = k.useState(""), [d, p] = k.useState(!1), x = (m, h) => b.router.post(L(`cms/comments/${m}/status`), { status: h }, $e), f = (m) => b.router.post(L(`cms/comments/${m}/reply`), { body: u }, {
    ...$e,
    onStart: () => p(!0),
    onFinish: () => p(!1),
    onSuccess: () => {
      o(null), t("");
    }
  });
  return /* @__PURE__ */ e.jsx(
    a.CollapsibleCard,
    {
      title: s("Comments"),
      titleClassName: "cms:text-base",
      storageKey: "cms:entry:comments",
      contentClassName: "cms:flex cms:flex-col cms:gap-3 cms:text-sm",
      headerAction: i && i.counts.pending > 0 ? /* @__PURE__ */ e.jsx(a.Badge, { children: s(":count pending", { count: i.counts.pending }) }) : void 0,
      children: i ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        /* @__PURE__ */ e.jsx("p", { className: "cms:text-muted-foreground", children: s(":approved approved · :pending pending · :spam spam", { approved: i.counts.approved, pending: i.counts.pending, spam: i.counts.spam }) }),
        i.latest.length === 0 && /* @__PURE__ */ e.jsx("p", { className: "cms:text-muted-foreground", children: s("No comments yet.") }),
        i.latest.map((m) => /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-1.5 cms:border-t cms:border-border/70 cms:pt-3 cms:first-of-type:border-t-0 cms:first-of-type:pt-0", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:items-center cms:gap-2", children: [
            /* @__PURE__ */ e.jsx("span", { className: "cms:min-w-0 cms:flex-1 cms:truncate cms:font-medium", children: m.author }),
            m.status === "pending" && /* @__PURE__ */ e.jsx(a.Badge, { variant: "outline", children: s("Pending") })
          ] }),
          /* @__PURE__ */ e.jsx("p", { className: "cms:line-clamp-3 cms:break-words cms:whitespace-pre-line", children: m.excerpt }),
          /* @__PURE__ */ e.jsxs("div", { className: "cms:text-xs cms:text-muted-foreground", children: [
            C(m.createdAt),
            m.reply ? ` · ${s("a reply")}` : ""
          ] }),
          i.canModerate && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-wrap cms:gap-1", children: [
            m.status === "pending" && /* @__PURE__ */ e.jsxs(a.Button, { type: "button", variant: "outline", size: "sm", onClick: () => x(m.id, "approved"), children: [
              /* @__PURE__ */ e.jsx(Be, {}),
              " ",
              s("Approve")
            ] }),
            /* @__PURE__ */ e.jsxs(a.Button, { type: "button", variant: "ghost", size: "sm", onClick: () => x(m.id, "spam"), children: [
              /* @__PURE__ */ e.jsx(ws, {}),
              " ",
              s("Spam")
            ] }),
            /* @__PURE__ */ e.jsxs(
              a.Button,
              {
                type: "button",
                variant: "ghost",
                size: "sm",
                "aria-expanded": r === m.id,
                onClick: () => {
                  o(r === m.id ? null : m.id), t("");
                },
                children: [
                  /* @__PURE__ */ e.jsx(ks, {}),
                  " ",
                  s("Reply")
                ]
              }
            )
          ] }),
          r === m.id && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
            /* @__PURE__ */ e.jsx(
              a.Textarea,
              {
                "aria-label": s("Reply to :author", { author: m.author }),
                rows: 3,
                value: u,
                onChange: (h) => t(h.target.value)
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:gap-2", children: [
              /* @__PURE__ */ e.jsx(a.Button, { type: "button", size: "sm", disabled: u.trim() === "" || d, onClick: () => f(m.id), children: s("Post reply") }),
              /* @__PURE__ */ e.jsx(a.Button, { type: "button", variant: "ghost", size: "sm", onClick: () => o(null), children: s("Cancel") })
            ] })
          ] })
        ] }, m.id)),
        /* @__PURE__ */ e.jsx("a", { href: L(`cms/comments?entry=${l}`), className: "cms:text-sm cms:font-medium cms:underline-offset-4 cms:hover:underline", children: s("All comments on this entry") })
      ] }) : /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
        /* @__PURE__ */ e.jsx(a.Skeleton, { className: "cms:h-10" }),
        /* @__PURE__ */ e.jsx(a.Skeleton, { className: "cms:h-10" })
      ] })
    }
  );
}
function Us(l, i) {
  const r = new Set(l), o = new Set(i);
  return r.size === o.size && [...r].every((u) => o.has(u));
}
function qs(l, i) {
  const r = {}, o = {};
  for (const [u, t] of Object.entries(i)) {
    const d = l[u] ?? [];
    Us(d, t) || (r[u] = t.slice(), o[u] = d.slice());
  }
  return Object.keys(r).length === 0 ? null : { terms: r, terms_base: o };
}
function Te(l) {
  if (l.length === 0) return "";
  const i = l.slice(0, 5).map((r) => r.label).join("; ");
  return ` ${l.length > 5 ? s("It's used by :list and :count more: those links will show nothing.", { list: i, count: l.length - 5 }) : s("It's used by :list: those links will show nothing.", { list: i })}`;
}
function St(l) {
  const { entry: i } = l;
  return /* @__PURE__ */ e.jsx(Hs, { ...l }, i ? `${i.id}:${i.locale}` : `new:${l.collection.handle}`);
}
function Hs(l) {
  const { entry: i } = l, r = b.usePage().props.errors ?? {}, o = i ? `${i.version}:${i.status}:${i.trashed}:${i.publishedAt}` : "new", [u, t] = k.useState({ serverKey: o, formKey: o, held: !1 });
  if (u.serverKey !== o) {
    const p = u.held || Object.keys(r).length > 0;
    t({ serverKey: o, formKey: p ? u.formKey : o, held: p });
  }
  const d = () => t((p) => ({ serverKey: p.serverKey, formKey: p.serverKey, held: !1 }));
  return /* @__PURE__ */ e.jsx(Ys, { ...l, resetForm: d }, u.formKey);
}
function Ys({ collection: l, fields: i, locales: r = [], shared: o = [], sharedValues: u = {}, entry: t, values: d, revisions: p, comments: x, termLabels: f, usedBy: m = [], undoRestore: h = null, machineTranslate: j = null, machineTranslateMissing: y = !1, settings: $, taxonomies: g = [], blueprints: M = [], blueprintUrl: q = null, homepage: I, redirectsUrl: Ye = null, templates: We = null, templateChoices: Ge, links: me = [], cards: Je = [], can: w, resetForm: J }) {
  const H = L(`cms/collections/${l.handle}/entries`), S = t ? L(`cms/entries/${t.id}`) : H, { cmsEditor: Qe } = b.usePage().props, Q = Qe?.entry, ae = t ? d.title : Q?.create ?? s("New entry");
  a.useBreadcrumbs([{ label: l.title, href: H }, { label: ae }]);
  const [_, Xe] = xs(), [Ze, Y] = k.useState(!1), le = t?.publishedAt ? Ee(new Date(t.publishedAt)) : "", [ue, he] = k.useState(le);
  k.useEffect(() => he(le), [le]);
  const [R, pe] = k.useState(null), [es, xe] = k.useState(!1), [ss, ge] = k.useState(!1), [ts, ne] = k.useState(!1), [fe] = k.useState(() => Array.isArray(d.terms) || !d.terms ? {} : d.terms), c = b.useForm({
    ...d,
    seo: d.seo ?? {},
    terms: fe,
    locale: t?.locale ?? null,
    version: t?.version ?? null,
    publish: !1,
    published_at: null,
    parent_id: $?.parentId ?? null,
    template: $?.template ?? "",
    comments_closed: $?.commentsClosed === !0
  }), ve = (n) => c.setData((v) => ({ ...v, ...n })), O = t ? { locale: t.locale } : {}, P = r.find((n) => n.main)?.code, N = c.errors, X = t !== null && t.version !== c.data.version, K = b.usePage().props.errors ?? {}, V = (n) => {
    const v = Ms(N, n);
    v.length > 0 && c.clearErrors(...v);
  }, B = t !== null && t.status !== "draft" && !t.hasUnpublishedChanges && !c.isDirty, Z = rs(t?.status ?? "draft", ue, t?.publishedAt ?? null), be = t === null ? w.create : w.update && !t.trashed, W = t?.status === "scheduled", E = t ? cs(t) : null, G = t?.live?.changed ?? [], je = (n) => G.includes(n) ? /* @__PURE__ */ e.jsx(te, {}) : null, ee = l.pages !== !1, ie = (n) => {
    const { terms: v, ...T } = n, we = w.terms === !0 && g.length > 0 ? qs(fe, v) : null, ke = we === null ? T : { ...T, ...we };
    if ($ || t === null) return ke;
    const { parent_id: lt, template: nt, comments_closed: it, ...is } = ke;
    return is;
  }, re = Array.isArray(f) || !f ? {} : f, ce = (n = !1, v = null) => {
    c.transform((T) => ({ ...ie(T), publish: n, published_at: v })), t ? c.put(S, { preserveScroll: !0, onSuccess: () => {
      J(), Y(!1);
    } }) : c.post(S);
  }, as = (n) => {
    c.transform((v) => ({ ...ie(v), version: n, publish: !1, published_at: null })), c.put(S, { preserveScroll: !0, onSuccess: J });
  }, A = a.useEditLock({
    type: "cms.entry",
    id: t?.id,
    locale: t?.locale,
    enabled: t !== null && be,
    noun: s("entry"),
    leaveTo: H,
    getUnsaved: () => c.isDirty ? { title: c.data.title, slug: c.data.slug, data: c.data.data, seo: c.data.seo, terms: c.data.terms } : null
  }), D = be && !A.readOnly, ls = async (n) => {
    const v = await A.loadKept(n);
    c.setData((T) => ({ ...T, title: v.title ?? T.title, slug: v.slug ?? T.slug, data: v.data ?? T.data, seo: v.seo ?? T.seo, terms: v.terms ?? T.terms }));
  };
  a.useUnsavedChanges(c.isDirty && !A.takenOver, D ? () => c.processing || ce() : void 0);
  const ns = () => {
    const n = () => b.router.post(`${S}/review`, O, { preserveScroll: !0 });
    c.isDirty ? (c.transform((v) => ({ ...ie(v), publish: !1, published_at: null })), c.put(S, { preserveScroll: !0, onSuccess: () => {
      J(), n();
    } })) : n();
  }, se = (n = null) => {
    w.update ? ce(!0, n) : t && b.router.post(`${S}/publish`, { ...O, published_at: n }, { preserveScroll: !0, onSuccess: () => Y(!1) });
  };
  return /* @__PURE__ */ e.jsxs("form", { noValidate: !0, onSubmit: (n) => {
    n.preventDefault(), ce();
  }, className: "cms:flex cms:flex-col cms:gap-6", children: [
    /* @__PURE__ */ e.jsx(b.Head, { title: ae }),
    Xe,
    A.dialogs,
    /* @__PURE__ */ e.jsxs(
      a.PageHeader,
      {
        title: ae,
        back: { href: H, label: s("Back to :title", { title: l.title }) },
        actions: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          t?.trashed && w.delete && /* @__PURE__ */ e.jsxs(a.Button, { type: "button", variant: "outline", onClick: () => b.router.post(`${S}/restore`, {}, { preserveScroll: !0 }), children: [
            /* @__PURE__ */ e.jsx(Ls, {}),
            " ",
            s("Restore")
          ] }),
          t?.trashed && w.delete && /* @__PURE__ */ e.jsxs(
            a.Button,
            {
              type: "button",
              variant: "outline",
              className: "cms:text-destructive",
              onClick: () => _(
                s(`Permanently delete ":title" in every language, with its revisions? This can't be undone.`, { title: d.title }) + Te(m),
                () => b.router.delete(`${S}/force`, { data: m.length > 0 ? { force: 1 } : {} })
              ),
              children: [
                /* @__PURE__ */ e.jsx(Ne, {}),
                " ",
                s("Permanently delete")
              ]
            }
          ),
          t && !t.trashed && (ee || w.create || w.delete && !A.readOnly || D && j !== null || q || me.length > 0) && /* @__PURE__ */ e.jsxs(a.DropdownMenu, { children: [
            /* @__PURE__ */ e.jsx(a.DropdownMenuTrigger, { asChild: !0, children: /* @__PURE__ */ e.jsx(a.Button, { type: "button", variant: "outline", size: "icon", "aria-label": s("More actions"), children: /* @__PURE__ */ e.jsx(Bs, {}) }) }),
            /* @__PURE__ */ e.jsxs(a.DropdownMenuContent, { align: "end", className: "cms:min-w-52", children: [
              D && j !== null && /* @__PURE__ */ e.jsxs(
                a.DropdownMenuItem,
                {
                  disabled: c.processing || c.isDirty,
                  title: c.isDirty ? void 0 : s("Fill in what isn't translated yet, into the draft"),
                  onSelect: () => b.router.post(L(`cms/entries/${t.id}/translations/${t.locale}/translate`), { version: t.version }, { preserveScroll: !0 }),
                  children: [
                    /* @__PURE__ */ e.jsx(ye, {}),
                    " ",
                    c.isDirty ? s("Save to translate") : s("Translate from :language", { language: r.find((n) => n.main)?.name ?? (P ? U(P) : s("the main language")) })
                  ]
                }
              ),
              ee && /* @__PURE__ */ e.jsxs(a.DropdownMenuItem, { title: s("A link that shows the saved draft to anyone, without signing in, for a while"), onSelect: () => ge(!0), children: [
                /* @__PURE__ */ e.jsx(Ps, {}),
                " ",
                s("Share preview link…")
              ] }),
              w.create && /* @__PURE__ */ e.jsxs(a.DropdownMenuItem, { title: s("Copy every language as a new draft"), onSelect: () => b.router.post(`${S}/duplicate`), children: [
                /* @__PURE__ */ e.jsx(ze, {}),
                " ",
                s("Duplicate")
              ] }),
              q && /* @__PURE__ */ e.jsx(a.DropdownMenuItem, { asChild: !0, children: /* @__PURE__ */ e.jsxs(b.Link, { href: q, children: [
                /* @__PURE__ */ e.jsx(Es, {}),
                " ",
                s("Edit blueprint")
              ] }) }),
              me.map((n) => /* @__PURE__ */ e.jsx(a.DropdownMenuItem, { asChild: !0, children: /^https?:\/\//i.test(n.href) ? /* @__PURE__ */ e.jsxs("a", { href: n.href, children: [
                /* @__PURE__ */ e.jsx(Se, {}),
                " ",
                n.label
              ] }) : /* @__PURE__ */ e.jsxs(b.Link, { href: n.href, children: [
                /* @__PURE__ */ e.jsx(Se, {}),
                " ",
                n.label
              ] }) }, n.href)),
              w.delete && !A.readOnly && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                /* @__PURE__ */ e.jsx(a.DropdownMenuSeparator, {}),
                /* @__PURE__ */ e.jsxs(
                  a.DropdownMenuItem,
                  {
                    className: "cms:text-destructive",
                    onSelect: () => _(s('Move ":title" to the trash? It comes off the site; you can restore it.', { title: d.title }) + Te(m), () => b.router.delete(S), s("Move to trash")),
                    children: [
                      /* @__PURE__ */ e.jsx(Ne, {}),
                      " ",
                      s("Move to trash")
                    ]
                  }
                )
              ] })
            ] })
          ] }),
          t && D && y && /* @__PURE__ */ e.jsxs("span", { title: s("Machine translation isn't set up on this site: ask your developer (SUNRICE_TRANSLATE_DRIVER, see Help → Developer docs → Machine translation)."), children: [
            /* @__PURE__ */ e.jsxs(a.Button, { type: "button", variant: "outline", disabled: !0, "aria-describedby": "machine-translate-missing", children: [
              /* @__PURE__ */ e.jsx(ye, {}),
              " ",
              s("Translate from :language", { language: r.find((n) => n.main)?.name ?? (P ? U(P) : s("the main language")) })
            ] }),
            /* @__PURE__ */ e.jsx("span", { id: "machine-translate-missing", className: "cms:sr-only", children: s("Machine translation isn't set up on this site: ask your developer.") })
          ] }),
          D && /* @__PURE__ */ e.jsxs(a.Button, { type: "submit", variant: t ? "outline" : "default", disabled: c.processing, children: [
            c.processing && /* @__PURE__ */ e.jsx(Fe, { className: "cms:animate-spin" }),
            Q?.save ?? (t ? s("Save draft") : s("Create draft"))
          ] }),
          t && !t.trashed && D && !w.publish && (t.status === "draft" || t.hasUnpublishedChanges || c.isDirty) && /* @__PURE__ */ e.jsxs(
            a.Button,
            {
              type: "button",
              disabled: c.processing,
              onClick: ns,
              title: t.review ? s("Already sent; sending again tells them again") : s("Ask those who can publish to review it"),
              children: [
                /* @__PURE__ */ e.jsx(Is, {}),
                " ",
                t.review ? s("Send for review again") : s("Submit for review")
              ]
            }
          ),
          t && !t.trashed && w.publish && !A.readOnly && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex", children: [
            W && B ? /* @__PURE__ */ e.jsxs(a.Button, { type: "button", variant: "outline", className: "cms:rounded-r-none", disabled: c.processing, title: s("Change the date"), onClick: () => Y(!0), children: [
              /* @__PURE__ */ e.jsx(de, {}),
              " ",
              s("Scheduled for :date", { date: C(t.publishedAt) })
            ] }) : /* @__PURE__ */ e.jsxs(a.Button, { type: "button", variant: B ? "outline" : "default", className: "cms:rounded-r-none cms:disabled:opacity-100", disabled: c.processing || B, onClick: () => se(Z.at), children: [
              B && /* @__PURE__ */ e.jsx(Be, { className: "cms:text-emerald-600 cms:dark:text-emerald-400" }),
              B ? s("Published") : Z.action === "schedule" ? s("Schedule") : Z.action === "backdate" ? s("Publish now, back-dated") : E === "offline" ? s("Publish again") : t.status === "draft" ? s("Publish") : s("Publish changes")
            ] }),
            /* @__PURE__ */ e.jsxs(a.DropdownMenu, { children: [
              /* @__PURE__ */ e.jsx(a.DropdownMenuTrigger, { asChild: !0, children: /* @__PURE__ */ e.jsx(a.Button, { type: "button", size: "icon", variant: B ? "outline" : "default", className: B ? "cms:-ml-px cms:rounded-l-none" : "cms:rounded-l-none cms:border-l cms:border-primary-foreground/20", "aria-label": s("More publishing options"), children: /* @__PURE__ */ e.jsx(Ds, {}) }) }),
              /* @__PURE__ */ e.jsxs(a.DropdownMenuContent, { align: "end", children: [
                /* @__PURE__ */ e.jsxs(a.DropdownMenuItem, { onSelect: () => Y(!0), children: [
                  /* @__PURE__ */ e.jsx(de, {}),
                  " ",
                  W ? s("Change the date…") : s("Publish on a date…")
                ] }),
                W && /* @__PURE__ */ e.jsx(a.DropdownMenuItem, { onSelect: () => se((/* @__PURE__ */ new Date()).toISOString()), children: s("Publish now") }),
                t.status !== "draft" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx(a.DropdownMenuSeparator, {}),
                  /* @__PURE__ */ e.jsx(a.DropdownMenuItem, { onSelect: () => b.router.post(`${S}/unpublish`, O, { preserveScroll: !0 }), children: W ? s("Unschedule (back to draft)") : s("Unpublish") })
                ] })
              ] })
            ] })
          ] })
        ] }),
        children: [
          t && (t.trashed ? /* @__PURE__ */ e.jsx(a.Badge, { variant: "secondary", children: s("In the trash") }) : /* @__PURE__ */ e.jsx(Ce, { status: t.status, changes: t.status !== "draft" && t.hasUnpublishedChanges })),
          t?.review && !t.trashed && /* @__PURE__ */ e.jsx(a.Badge, { variant: "warning", title: t.review.by ? s(":name sent it on :date", { name: t.review.by, date: C(t.review.requestedAt) }) : s("Sent on :date", { date: C(t.review.requestedAt) }), children: s("Waiting for review") })
        ]
      }
    ),
    t && E && /* @__PURE__ */ e.jsx(
      st,
      {
        state: E,
        entry: t,
        dirty: c.isDirty,
        actions: os(E, { liveUrl: t.url !== null, pages: ee, canUpdate: D }),
        onCompare: () => xe(!0),
        onDiscard: () => _(
          s(`Discard the unpublished changes to ":title"? The editor goes back to the live version, as visitors see it. This can't be undone.`, { title: d.title }) + (c.isDirty ? ` ${s("Your unsaved edits are lost too.")}` : ""),
          () => b.router.post(L(`cms/entries/${t.id}/translations/${t.locale}/discard`), { version: t.version }, { preserveScroll: !0 }),
          s("Discard changes")
        )
      }
    ),
    t && r.length > 1 && /* @__PURE__ */ e.jsx(
      Gs,
      {
        entryUrl: S,
        editUrl: `${H}/${t.id}/edit`,
        current: t.locale,
        locales: r,
        canAdd: (w.create || w.translate === !0) && !t.trashed,
        canRemove: w.delete && !t.isMain && !t.trashed,
        onRemove: () => _(
          s('Remove the :language translation of ":title"? Its revisions go with it.', { language: U(t.locale), title: d.title }),
          () => b.router.delete(`${S}/translations/${t.locale}`)
        )
      }
    ),
    /* @__PURE__ */ e.jsx(a.ViewingNotice, { by: A.viewingBy, onTakeOver: A.requestTakeOver }),
    /* @__PURE__ */ e.jsx(a.KeptEditsNotice, { kept: A.kept, disabled: !D, onLoad: (n) => {
      ls(n);
    }, onDiscard: (n) => {
      A.discardKept(n);
    } }),
    (X || N.version) && /* @__PURE__ */ e.jsxs("div", { role: "alert", className: "cms:flex cms:flex-wrap cms:items-center cms:justify-between cms:gap-3 cms:rounded-lg cms:border cms:border-destructive cms:p-3 cms:text-sm cms:text-destructive", children: [
      /* @__PURE__ */ e.jsx("span", { children: X ? s("Someone else saved this entry. Your unsaved edits are still here.") : N.version }),
      X && /* @__PURE__ */ e.jsxs("span", { className: "cms:flex cms:flex-wrap cms:gap-2", children: [
        /* @__PURE__ */ e.jsx(
          a.Button,
          {
            type: "button",
            variant: "outline",
            size: "sm",
            disabled: c.processing,
            onClick: () => _(s("Load the saved draft and discard your unsaved edits?"), J, s("Load saved draft")),
            children: s("Load saved draft")
          }
        ),
        D && /* @__PURE__ */ e.jsx(
          a.Button,
          {
            type: "button",
            variant: "destructive",
            size: "sm",
            disabled: c.processing,
            onClick: () => _(s("Save your version over theirs? Their changes are replaced (their earlier published versions stay in the revisions)."), () => as(t.version), s("Save mine anyway")),
            children: s("Save mine anyway")
          }
        )
      ] })
    ] }),
    K.version && !X && !N.version && /* @__PURE__ */ e.jsx("p", { role: "alert", className: "cms:text-sm cms:text-destructive", children: K.version }),
    (N.entry || N.published_at || K.published_at || K.homepage) && /* @__PURE__ */ e.jsx("p", { role: "alert", className: "cms:text-sm cms:text-destructive", children: N.entry ?? N.published_at ?? K.published_at ?? K.homepage }),
    /* @__PURE__ */ e.jsxs("div", { className: "cms:grid cms:gap-6 cms:lg:grid-cols-[minmax(0,1fr)_18rem]", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:min-w-0 cms:flex-col cms:gap-6", children: [
        /* @__PURE__ */ e.jsx(a.Card, { children: /* @__PURE__ */ e.jsx(a.CardContent, { children: /* @__PURE__ */ e.jsxs("fieldset", { disabled: !D, className: "cms:grid cms:gap-4 cms:md:grid-cols-[2fr_1fr]", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
            /* @__PURE__ */ e.jsxs(a.Label, { htmlFor: "title", children: [
              s("Title"),
              je("title")
            ] }),
            /* @__PURE__ */ e.jsx(
              a.Input,
              {
                id: "title",
                dir: "auto",
                value: c.data.title,
                "aria-invalid": N.title !== void 0,
                onChange: (n) => {
                  const v = n.target.value;
                  c.setData((T) => ({ ...T, title: v, slug: ds(T.slug, T.title, v, t !== null && t.publishedAt === null && t.status === "draft") })), V("title");
                }
              }
            ),
            /* @__PURE__ */ e.jsx(z, { message: N.title })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
            /* @__PURE__ */ e.jsxs(a.Label, { htmlFor: "slug", children: [
              s("Slug"),
              je("slug")
            ] }),
            /* @__PURE__ */ e.jsx(
              a.Input,
              {
                id: "slug",
                className: "cms:font-mono",
                value: c.data.slug,
                placeholder: s("Made from the title"),
                "aria-invalid": N.slug !== void 0,
                onChange: (n) => {
                  c.setData("slug", n.target.value), V("slug");
                }
              }
            ),
            /* @__PURE__ */ e.jsx(Ss, { note: ms(t?.publishedSlug, c.data.slug, t !== null && t.status !== "draft"), redirectsUrl: Ye }),
            /* @__PURE__ */ e.jsx(z, { message: N.slug })
          ] })
        ] }) }) }),
        /* @__PURE__ */ e.jsx(_e.Provider, { value: re, children: /* @__PURE__ */ e.jsx(
          Ns,
          {
            disabled: !D,
            fields: i,
            values: c.data.data,
            errors: N,
            storageKey: `cms:entry:${l.handle}`,
            shared: o,
            sharedValues: u,
            changed: G,
            mainLanguage: r.find((n) => n.main)?.name ?? (P ? U(P) : null),
            onChange: (n, v) => {
              c.setData("data", { ...c.data.data, [n]: v }), V(`data.${n}`);
            }
          }
        ) }),
        /* @__PURE__ */ e.jsx(a.CollapsibleCard, { title: G.some((n) => n.startsWith("seo.")) ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          s("SEO"),
          /* @__PURE__ */ e.jsx(te, {})
        ] }) : s("SEO"), description: s("How this entry appears in search results and shared links."), titleClassName: "cms:text-base", storageKey: "cms:entry:seo", hasErrors: As(N, "seo"), children: /* @__PURE__ */ e.jsx("fieldset", { disabled: !D, className: "cms:min-w-0", children: /* @__PURE__ */ e.jsx(
          $s,
          {
            bare: !0,
            id: "seo",
            fields: gs(),
            value: c.data.seo,
            errors: Ts(N, "seo"),
            onChange: (n) => {
              c.setData("seo", n), V("seo");
            }
          }
        ) }) })
      ] }),
      !t && (l.hierarchical || g.length > 0) && /* @__PURE__ */ e.jsxs("aside", { className: "cms:flex cms:min-w-0 cms:flex-col cms:gap-4", children: [
        l.hierarchical && /* @__PURE__ */ e.jsx(a.CollapsibleCard, { title: "Page settings", titleClassName: "cms:text-base", storageKey: "cms:entry:page-settings", hasErrors: N.parent_id !== void 0, children: /* @__PURE__ */ e.jsx("fieldset", { disabled: !D, className: "cms:flex cms:min-w-0 cms:flex-col cms:gap-4 cms:text-sm", children: /* @__PURE__ */ e.jsx(He, { collection: l, value: c.data.parent_id, error: N.parent_id, onChange: (n) => ve({ parent_id: n }) }) }) }),
        /* @__PURE__ */ e.jsx(
          Pe,
          {
            presentation: Q,
            taxonomies: g,
            value: c.data.terms,
            labels: re,
            errors: N,
            changed: G,
            disabled: !D || w.terms !== !0,
            onChange: (n, v) => {
              c.setData("terms", { ...c.data.terms, [n]: v }), V(`terms.${n}`);
            }
          }
        )
      ] }),
      t && /* @__PURE__ */ e.jsxs("aside", { className: "cms:flex cms:min-w-0 cms:flex-col cms:gap-4", children: [
        /* @__PURE__ */ e.jsxs(a.CollapsibleCard, { title: s("Status"), titleClassName: "cms:text-base", storageKey: "cms:entry:status", contentClassName: "cms:flex cms:flex-col cms:gap-3 cms:text-sm", children: [
          /* @__PURE__ */ e.jsxs("dl", { className: "cms:flex cms:flex-col cms:gap-2", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:items-center cms:justify-between cms:gap-3", children: [
              /* @__PURE__ */ e.jsx("dt", { className: "cms:text-muted-foreground", children: s("Status") }),
              /* @__PURE__ */ e.jsx("dd", { className: "cms:flex cms:flex-wrap cms:justify-end cms:gap-1", children: t.trashed ? /* @__PURE__ */ e.jsx(a.Badge, { variant: "secondary", children: s("In the trash") }) : /* @__PURE__ */ e.jsx(Ce, { status: t.status, changes: t.status !== "draft" && t.hasUnpublishedChanges }) })
            ] }),
            t.status !== "draft" && t.publishedAt && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:items-baseline cms:justify-between cms:gap-3", children: [
              /* @__PURE__ */ e.jsx("dt", { className: "cms:text-muted-foreground", children: t.status === "scheduled" ? s("Scheduled for") : s("Published") }),
              /* @__PURE__ */ e.jsx("dd", { className: "cms:text-right cms:tabular-nums", children: C(t.publishedAt) })
            ] })
          ] }),
          t.review && /* @__PURE__ */ e.jsxs("p", { className: "cms:text-muted-foreground", children: [
            t.review.by ? s("Sent for review by :name · :date.", { name: t.review.by, date: C(t.review.requestedAt) }) : s("Sent for review · :date.", { date: C(t.review.requestedAt) }),
            w.publish ? ` ${s("Publishing it answers the request.")}` : ""
          ] }),
          t.review && !t.trashed && (t.review.mine || w.publish && !A.readOnly) && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-wrap cms:gap-2", children: [
            w.publish && !A.readOnly && /* @__PURE__ */ e.jsxs(a.Button, { type: "button", variant: "outline", size: "sm", disabled: c.processing, onClick: () => ne(!0), children: [
              /* @__PURE__ */ e.jsx(oe, {}),
              " ",
              s("Send back…")
            ] }),
            t.review.mine && /* @__PURE__ */ e.jsx(
              a.Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                disabled: c.processing,
                title: s("Take the request back, to keep working on it"),
                onClick: () => b.router.post(`${S}/review/withdraw`, O, { preserveScroll: !0 }),
                children: s("Withdraw the request")
              }
            )
          ] }),
          !t.trashed && w.publish && !A.readOnly && /* @__PURE__ */ e.jsx(
            Js,
            {
              status: t.status,
              value: ue,
              onChange: he,
              dated: Z,
              processing: c.processing,
              onPublish: (n) => se(n),
              onUnpublish: () => b.router.post(`${S}/unpublish`, O, { preserveScroll: !0 })
            }
          ),
          I?.is && /* @__PURE__ */ e.jsx("p", { className: "cms:text-muted-foreground", children: s("This is the site's homepage.") }),
          I && !I.is && I.can && t.status === "published" && !t.trashed && /* @__PURE__ */ e.jsx(
            a.Button,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              className: "cms:mt-1 cms:self-start",
              onClick: () => _(
                (I.current ? s('Make ":title" the homepage? Visitors to / will see it instead of ":current".', { title: d.title, current: I.current }) : s('Make ":title" the homepage? Visitors to / will see it.', { title: d.title })) + " " + s("Its own address will lead to / as well."),
                () => b.router.post(`${S}/homepage`, {}, { preserveScroll: !0 }),
                s("Make this the homepage")
              ),
              children: s("Make this the homepage")
            }
          ),
          r.find((n) => n.code === t.locale)?.outdated && /* @__PURE__ */ e.jsx("p", { className: "cms:text-amber-700 cms:dark:text-amber-400", children: P ? s("The :language version changed since this translation was last saved.", { language: U(P) }) : s("The main version changed since this translation was last saved.") })
        ] }),
        /* @__PURE__ */ e.jsxs(a.CollapsibleCard, { title: s("Used by"), titleClassName: "cms:text-base", storageKey: "cms:entry:used-by", contentClassName: "cms:flex cms:flex-col cms:gap-1 cms:text-sm", children: [
          m.length === 0 && /* @__PURE__ */ e.jsx("p", { className: "cms:text-muted-foreground", children: s("No other content links here.") }),
          m.map((n) => /* @__PURE__ */ e.jsxs("div", { className: "cms:min-w-0", children: [
            n.url ? /* @__PURE__ */ e.jsx("a", { href: n.url, className: "cms:block cms:truncate cms:underline-offset-4 cms:hover:underline", children: n.label }) : /* @__PURE__ */ e.jsx("span", { className: "cms:block cms:truncate", children: n.label }),
            /* @__PURE__ */ e.jsx("span", { className: "cms:text-xs cms:text-muted-foreground", title: n.field, children: n.fieldLabel ?? n.field })
          ] }, `${n.label}:${n.field}`))
        ] }),
        $ && /* @__PURE__ */ e.jsx(
          at,
          {
            entryUrl: S,
            collection: l,
            settings: $,
            templates: fs(We, Ge),
            blueprints: M,
            disabled: !D,
            values: c.data,
            errors: N,
            onChange: ve,
            draftDirty: c.isDirty,
            commentCount: x ? x.counts.pending + x.counts.approved : null
          }
        ),
        /* @__PURE__ */ e.jsx(ys, { cards: Je, disabled: !D, storageKey: "cms:entry:card" }),
        /* @__PURE__ */ e.jsx(
          Pe,
          {
            presentation: Q,
            taxonomies: g,
            value: c.data.terms,
            labels: re,
            errors: N,
            changed: G,
            disabled: !D || w.terms !== !0,
            onChange: (n, v) => {
              c.setData("terms", { ...c.data.terms, [n]: v }), V(`terms.${n}`);
            }
          }
        ),
        x !== null && l.comments && /* @__PURE__ */ e.jsx(Vs, { entryId: t.id, comments: x }),
        /* @__PURE__ */ e.jsxs(a.CollapsibleCard, { title: s("Revisions"), titleClassName: "cms:text-base", storageKey: "cms:entry:revisions", contentClassName: "cms:flex cms:flex-col cms:gap-2 cms:text-sm", children: [
          h !== null && w.update && /* @__PURE__ */ e.jsxs(a.Button, { type: "button", variant: "outline", size: "sm", onClick: () => b.router.post(L(`cms/entries/${t.id}/translations/${t.locale}/undo-restore`), { version: c.data.version }, { preserveScroll: !0 }), children: [
            /* @__PURE__ */ e.jsx(oe, {}),
            " ",
            s("Undo the restore")
          ] }),
          /* @__PURE__ */ e.jsx(b.Deferred, { data: "revisions", fallback: /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
            /* @__PURE__ */ e.jsx(a.Skeleton, { className: "cms:h-8" }),
            /* @__PURE__ */ e.jsx(a.Skeleton, { className: "cms:h-8" })
          ] }), children: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            (p ?? []).length === 0 && /* @__PURE__ */ e.jsx("p", { className: "cms:text-muted-foreground", children: s("Each publish keeps one.") }),
            (p ?? []).map((n) => /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-1 cms:border-b cms:border-border/60 cms:pb-2 cms:last:border-b-0 cms:last:pb-0", children: [
              /* @__PURE__ */ e.jsxs("div", { className: "cms:min-w-0", children: [
                /* @__PURE__ */ e.jsx("div", { className: "cms:truncate", children: n.title }),
                /* @__PURE__ */ e.jsxs("div", { className: "cms:text-xs cms:text-muted-foreground", children: [
                  C(n.createdAt),
                  n.author ? ` · ${n.author}` : ""
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "cms:text-xs cms:text-muted-foreground", children: n.changed === null ? s("First kept version") : n.changed.length === 0 ? s("No field changed") : s("Changed: :fields", { fields: n.changed.join(", ") }) })
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:gap-1", children: [
                /* @__PURE__ */ e.jsx(a.Button, { type: "button", variant: "ghost", size: "sm", onClick: () => pe(n), children: s("Compare") }),
                w.update && !t.trashed && /* @__PURE__ */ e.jsx(
                  a.Button,
                  {
                    type: "button",
                    variant: "ghost",
                    size: "sm",
                    onClick: () => b.router.post(L(`cms/entries/${t.id}/revisions/${n.id}/restore`), { version: c.data.version }, { preserveScroll: !0 }),
                    children: s("Restore")
                  }
                )
              ] })
            ] }, n.id))
          ] }) })
        ] })
      ] })
    ] }),
    t?.review && /* @__PURE__ */ e.jsx(
      Ws,
      {
        open: ts,
        onClose: () => ne(!1),
        by: t.review.by,
        onSend: (n, v) => b.router.post(`${S}/review/send-back`, { ...O, note: n }, { preserveScroll: !0, onSuccess: () => {
          ne(!1), v();
        }, onError: v })
      }
    ),
    t && E && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx(
        Le,
        {
          open: es,
          onClose: () => xe(!1),
          dirty: c.isDirty,
          url: L(`cms/entries/${t.id}/translations/${t.locale}/compare-live`),
          read: (n) => ({ label: String(n.label), old: String(n.live ?? ""), new: String(n.draft ?? "") }),
          title: s("Your changes compared with the live version"),
          description: s("What visitors see, beside your saved changes. Removed words are struck through, added ones highlighted."),
          oldLabel: Xs(t.live),
          newLabel: s("Your changes (not published)"),
          same: s("Your changes are the same as the live version.")
        }
      ),
      /* @__PURE__ */ e.jsx(
        Le,
        {
          open: R !== null,
          onClose: () => pe(null),
          dirty: c.isDirty,
          url: R ? L(`cms/entries/${t.id}/revisions/${R.id}/compare`) : null,
          read: (n) => ({ label: String(n.label), old: String(n.revision ?? ""), new: String(n.draft ?? "") }),
          title: s("Version of :date compared with :current", { date: C(R?.createdAt), current: Ae(E) }),
          description: s("A version published earlier, beside :current. Removed words are struck through, added ones highlighted.", { current: Ae(E) }),
          oldLabel: R ? Zs(R) : "",
          newLabel: et(E),
          same: s("The two versions are the same.")
        }
      ),
      ee && /* @__PURE__ */ e.jsx(tt, { open: ss, onClose: () => ge(!1), url: t.previewUrl, expiresAt: t.previewExpiresAt ?? null })
    ] }),
    /* @__PURE__ */ e.jsx(
      Qs,
      {
        open: Ze,
        onClose: () => Y(!1),
        processing: c.processing,
        rescheduling: W,
        current: t?.publishedAt ?? null,
        onSchedule: (n) => se(n)
      }
    )
  ] });
}
function Ws({ open: l, onClose: i, by: r, onSend: o }) {
  const [u, t] = k.useState(""), [d, p] = k.useState(!1), x = b.usePage().props.errors ?? {};
  return k.useEffect(() => {
    l && t("");
  }, [l]), /* @__PURE__ */ e.jsx(a.Dialog, { open: l, onOpenChange: (f) => !f && !d && i(), children: /* @__PURE__ */ e.jsxs(a.DialogContent, { children: [
    /* @__PURE__ */ e.jsxs(a.DialogHeader, { children: [
      /* @__PURE__ */ e.jsx(a.DialogTitle, { children: s("Send back without publishing") }),
      /* @__PURE__ */ e.jsx(a.DialogDescription, { children: r ? s(":name gets an email with your note, and the request is cleared. The draft stays as it is.", { name: r }) : s("The one who asked gets an email with your note, and the request is cleared. The draft stays as it is.") })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
      /* @__PURE__ */ e.jsx(a.Label, { htmlFor: "send-back-note", children: s("Note (optional)") }),
      /* @__PURE__ */ e.jsx(
        a.Textarea,
        {
          id: "send-back-note",
          rows: 4,
          maxLength: 2e3,
          value: u,
          placeholder: s("What to change before it can be published"),
          "aria-invalid": x.note !== void 0,
          onChange: (f) => t(f.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx(z, { message: x.note })
    ] }),
    /* @__PURE__ */ e.jsxs(a.DialogFooter, { children: [
      /* @__PURE__ */ e.jsx(a.Button, { type: "button", variant: "outline", disabled: d, onClick: i, children: s("Cancel") }),
      /* @__PURE__ */ e.jsxs(a.Button, { type: "button", disabled: d, onClick: () => {
        p(!0), o(u, () => p(!1));
      }, children: [
        d && /* @__PURE__ */ e.jsx(Fe, { className: "cms:animate-spin" }),
        " ",
        s("Send back")
      ] })
    ] })
  ] }) });
}
function Gs({ entryUrl: l, editUrl: i, current: r, locales: o, canAdd: u, canRemove: t, onRemove: d }) {
  return /* @__PURE__ */ e.jsx(
    a.LanguageTabs,
    {
      value: r,
      languages: Cs(o, u, s, ps, U),
      onValueChange: (p) => b.router.get(i, { locale: p }),
      onAdd: (p) => b.router.post(`${l}/translations`, { locale: p }),
      actions: t ? /* @__PURE__ */ e.jsx(a.Button, { type: "button", variant: "ghost", size: "sm", className: "cms:text-destructive", onClick: d, children: s("Remove this language") }) : void 0
    }
  );
}
function Js({ status: l, value: i, onChange: r, dated: o, processing: u, onPublish: t, onUnpublish: d }) {
  const p = o.action !== "now", x = {
    now: s("Publish"),
    schedule: l === "scheduled" ? s("Reschedule") : s("Schedule"),
    backdate: s("Publish now, back-dated"),
    redate: s("Change date")
  }[o.action];
  return /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2 cms:border-t cms:border-border/60 cms:pt-3", children: [
    /* @__PURE__ */ e.jsx(a.Label, { htmlFor: "entry-published-at", children: s("Publish date") }),
    /* @__PURE__ */ e.jsx(a.DatePicker, { id: "entry-published-at", withTime: !0, className: "cms:max-w-none", value: i || null, onChange: (f) => r(f ?? "") }),
    /* @__PURE__ */ e.jsx("p", { className: "cms:text-xs cms:text-muted-foreground", children: l === "draft" ? s("Empty: now. A date in the future schedules it.") : s("The date shown as published. A date in the future takes it off the site until then.") }),
    /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-wrap cms:gap-2", children: [
      (l === "draft" || p) && /* @__PURE__ */ e.jsxs(a.Button, { type: "button", size: "sm", disabled: u, onClick: () => t(o.at), children: [
        /* @__PURE__ */ e.jsx(de, {}),
        " ",
        x
      ] }),
      l !== "draft" && /* @__PURE__ */ e.jsx(a.Button, { type: "button", size: "sm", variant: "outline", disabled: u, onClick: d, children: s("Unpublish") })
    ] })
  ] });
}
function Qs({ open: l, onClose: i, onSchedule: r, current: o, processing: u, rescheduling: t }) {
  const [d, p] = k.useState("");
  k.useEffect(() => {
    l && p(Ee(us(o)));
  }, [l, o]);
  const x = d === "" ? null : new Date(d), f = x !== null && x.getTime() <= Date.now();
  return /* @__PURE__ */ e.jsx(a.Dialog, { open: l, onOpenChange: (m) => !m && i(), children: /* @__PURE__ */ e.jsxs(a.DialogContent, { children: [
    /* @__PURE__ */ e.jsxs(a.DialogHeader, { children: [
      /* @__PURE__ */ e.jsx(a.DialogTitle, { children: t ? s("Change the publish date") : s("Publish on a date") }),
      /* @__PURE__ */ e.jsx(a.DialogDescription, { children: s("The entry goes live then.") })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
      /* @__PURE__ */ e.jsx(a.Label, { htmlFor: "published-at", children: s("Date and time") }),
      /* @__PURE__ */ e.jsx(a.DatePicker, { id: "published-at", withTime: !0, required: !0, className: "cms:max-w-none", value: d || null, onChange: (m) => p(m ?? "") }),
      /* @__PURE__ */ e.jsx("p", { className: "cms:text-sm cms:text-muted-foreground", children: s("In your time zone.") }),
      f && /* @__PURE__ */ e.jsx("p", { role: "alert", className: "cms:text-sm cms:text-amber-700 cms:dark:text-amber-400", children: s("This date has passed: the entry goes live now, dated :date.", { date: C(x.toISOString()) }) })
    ] }),
    /* @__PURE__ */ e.jsxs(a.DialogFooter, { children: [
      /* @__PURE__ */ e.jsx(a.Button, { type: "button", variant: "outline", onClick: i, children: s("Cancel") }),
      /* @__PURE__ */ e.jsx(a.Button, { type: "button", disabled: x === null || u, onClick: () => x && r(x.toISOString()), children: f ? s("Publish now, back-dated") : t ? s("Change the date") : s("Schedule") })
    ] })
  ] }) });
}
function Xs(l) {
  return l?.publishedAt ? l.by ? s("Live (published :date by :name)", { date: C(l.publishedAt), name: l.by }) : s("Live (published :date)", { date: C(l.publishedAt) }) : s("Live");
}
function Zs(l) {
  return l.author ? s("Version of :date by :name", { date: C(l.createdAt), name: l.author }) : s("Version of :date", { date: C(l.createdAt) });
}
function et(l) {
  return l === "live" ? s("Live") : l === "scheduled" ? s("Published (scheduled)") : l === "draft" || l === "trashed" ? s("Draft (not published)") : s("Your changes (not published)");
}
function Ae(l) {
  return l === "live" ? s("the live version") : l === "scheduled" ? s("the scheduled version") : l === "draft" || l === "trashed" ? s("the draft") : s("your changes");
}
function st({ state: l, entry: i, dirty: r, actions: o, onCompare: u, onDiscard: t }) {
  const d = i.live, p = d?.publishedAt ? d.by ? s("the version published on :date by :name", { date: C(d.publishedAt), name: d.by }) : s("the version published on :date", { date: C(d.publishedAt) }) : s("the version last published"), x = {
    draft: { title: s("Not published yet"), text: s("Only people who can edit see it."), tone: "muted" },
    offline: { title: s("Taken off the site"), text: s("Only people who can edit see it."), tone: "muted" },
    scheduled: { title: s("Scheduled"), text: s("Goes live on :date.", { date: C(i.publishedAt) }), tone: "scheduled" },
    "scheduled-changes": { title: s("Scheduled, with unpublished changes"), text: s("Goes live on :date with :version; your changes since aren't in it.", { date: C(i.publishedAt), version: p }), tone: "pending" },
    live: { title: s("Live"), text: r ? s("Visitors see what was last published.") : s("Visitors see exactly this."), tone: "live" },
    "live-changes": { title: s("Live, with unpublished changes"), text: s("Visitors still see :version.", { version: p }), tone: "pending" },
    trashed: { title: s("In the trash"), text: s("It's off the site. Restore it to edit it again."), tone: "trash" }
  }, { title: f, text: m, tone: h } = x[l], j = { muted: "cms:bg-muted-foreground/50", live: "cms:bg-emerald-500", pending: "cms:bg-amber-500", scheduled: "cms:bg-sky-500", trash: "cms:bg-destructive" }[h], y = h === "pending" ? "cms:border-amber-500/40 cms:bg-amber-500/5" : h === "live" ? "cms:border-emerald-500/30 cms:bg-emerald-500/5" : "cms:border-border cms:bg-card", $ = hs(l);
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      "aria-label": s("Publishing status"),
      "data-state": l,
      className: `cms:flex cms:flex-col cms:gap-3 cms:rounded-lg cms:border cms:px-4 cms:py-3 cms:md:flex-row cms:md:items-center cms:md:justify-between ${y}`,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:min-w-0 cms:items-start cms:gap-3", children: [
          /* @__PURE__ */ e.jsx("span", { "aria-hidden": !0, className: `cms:mt-1.5 cms:size-2.5 cms:shrink-0 cms:rounded-full ${j}` }),
          /* @__PURE__ */ e.jsxs("div", { className: "cms:min-w-0 cms:text-sm", children: [
            /* @__PURE__ */ e.jsx("p", { className: "cms:font-medium", children: f }),
            /* @__PURE__ */ e.jsx("p", { className: "cms:text-muted-foreground", children: m }),
            r && /* @__PURE__ */ e.jsx("p", { className: "cms:text-amber-700 cms:dark:text-amber-400", children: s("You have unsaved edits.") })
          ] })
        ] }),
        (o.viewLive || o.compare || o.preview || o.discard) && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-wrap cms:gap-2 cms:md:justify-end", children: [
          o.viewLive && i.url && /* @__PURE__ */ e.jsx(a.Button, { type: "button", variant: "outline", size: "sm", asChild: !0, children: /* @__PURE__ */ e.jsxs("a", { href: i.url, target: "_blank", rel: "noopener noreferrer", children: [
            /* @__PURE__ */ e.jsx(_s, {}),
            " ",
            s("View live page")
          ] }) }),
          o.compare && /* @__PURE__ */ e.jsxs(a.Button, { type: "button", variant: "outline", size: "sm", onClick: u, children: [
            /* @__PURE__ */ e.jsx(Fs, {}),
            " ",
            s("Compare with live")
          ] }),
          o.preview && /* @__PURE__ */ e.jsx(a.Button, { type: "button", variant: "outline", size: "sm", asChild: !0, children: /* @__PURE__ */ e.jsxs(
            "a",
            {
              href: i.previewUrl,
              target: "_blank",
              rel: "noopener noreferrer",
              title: r ? s("Shows what's saved: save first to see your unsaved edits.") : s("Shows what's saved, as visitors would see it once published."),
              children: [
                /* @__PURE__ */ e.jsx(zs, {}),
                " ",
                $ ? s("Preview changes") : s("Preview")
              ]
            }
          ) }),
          o.discard && /* @__PURE__ */ e.jsxs(a.Button, { type: "button", variant: "ghost", size: "sm", className: "cms:text-destructive", onClick: t, children: [
            /* @__PURE__ */ e.jsx(oe, {}),
            " ",
            s("Discard changes")
          ] })
        ] })
      ]
    }
  );
}
function Me({ old: l, next: i, side: r }) {
  if ((r === "old" ? l : i).trim() === "") return /* @__PURE__ */ e.jsx("span", { className: "cms:text-muted-foreground cms:italic", children: s("(empty)") });
  const u = Ks(Os(l, i), r);
  return /* @__PURE__ */ e.jsx(e.Fragment, { children: u.map((t, d) => t.op === "same" ? /* @__PURE__ */ e.jsx(k.Fragment, { children: t.text }, d) : t.op === "removed" ? /* @__PURE__ */ e.jsx("del", { className: "cms:rounded-sm cms:bg-red-500/15 cms:text-red-900 cms:decoration-red-500/60 cms:dark:text-red-200", children: t.text }, d) : /* @__PURE__ */ e.jsx("ins", { className: "cms:rounded-sm cms:bg-emerald-500/20 cms:text-emerald-900 cms:no-underline cms:dark:text-emerald-200", children: t.text }, d)) });
}
function Le({ open: l, url: i, read: r, title: o, description: u, oldLabel: t, newLabel: d, same: p, onClose: x, dirty: f }) {
  const [m, h] = k.useState(null), [j, y] = k.useState(!1), $ = k.useRef(r);
  return $.current = r, k.useEffect(() => {
    if (h(null), y(!1), !l || !i) return;
    let g = !0;
    return fetch(i, { headers: { Accept: "application/json" }, credentials: "same-origin" }).then((M) => M.ok ? M.json() : Promise.reject(new Error(String(M.status)))).then((M) => {
      g && h(M.fields.map((q) => $.current(q)));
    }).catch(() => {
      g && y(!0);
    }), () => {
      g = !1;
    };
  }, [l, i]), /* @__PURE__ */ e.jsx(a.Dialog, { open: l, onOpenChange: (g) => !g && x(), children: /* @__PURE__ */ e.jsxs(a.DialogContent, { className: "cms:max-h-[85vh] cms:overflow-y-auto cms:sm:max-w-3xl", children: [
    /* @__PURE__ */ e.jsxs(a.DialogHeader, { children: [
      /* @__PURE__ */ e.jsx(a.DialogTitle, { children: o }),
      /* @__PURE__ */ e.jsxs(a.DialogDescription, { children: [
        u,
        f ? ` ${s("Your unsaved edits aren't included.")}` : ""
      ] })
    ] }),
    j && /* @__PURE__ */ e.jsx("p", { className: "cms:text-sm cms:text-destructive", children: s("The comparison could not be loaded. Try again.") }),
    !j && m === null && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
      /* @__PURE__ */ e.jsx(a.Skeleton, { className: "cms:h-12" }),
      /* @__PURE__ */ e.jsx(a.Skeleton, { className: "cms:h-12" })
    ] }),
    m?.length === 0 && /* @__PURE__ */ e.jsx("p", { className: "cms:text-sm cms:text-muted-foreground", children: p }),
    m && m.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-4 cms:text-sm", children: [
      /* @__PURE__ */ e.jsxs("div", { "aria-hidden": !0, className: "cms:hidden cms:gap-2 cms:text-xs cms:font-medium cms:text-muted-foreground cms:sm:grid cms:sm:grid-cols-2", children: [
        /* @__PURE__ */ e.jsx("span", { children: t }),
        /* @__PURE__ */ e.jsx("span", { children: d })
      ] }),
      /* @__PURE__ */ e.jsx("dl", { className: "cms:flex cms:flex-col cms:gap-4", children: m.map((g) => /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-1", children: [
        /* @__PURE__ */ e.jsx("dt", { className: "cms:font-medium", children: g.label }),
        /* @__PURE__ */ e.jsxs("dd", { className: "cms:grid cms:gap-2 cms:sm:grid-cols-2", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cms:rounded-md cms:border cms:bg-muted/30 cms:p-2 cms:break-words cms:whitespace-pre-wrap", children: [
            /* @__PURE__ */ e.jsx("span", { className: "cms:block cms:text-xs cms:text-muted-foreground cms:sm:sr-only", children: t }),
            /* @__PURE__ */ e.jsx(Me, { old: g.old, next: g.new, side: "old" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "cms:rounded-md cms:border cms:bg-muted/30 cms:p-2 cms:break-words cms:whitespace-pre-wrap", children: [
            /* @__PURE__ */ e.jsx("span", { className: "cms:block cms:text-xs cms:text-muted-foreground cms:sm:sr-only", children: d }),
            /* @__PURE__ */ e.jsx(Me, { old: g.old, next: g.new, side: "new" })
          ] })
        ] })
      ] }, g.label)) })
    ] }),
    /* @__PURE__ */ e.jsx(a.DialogFooter, { children: /* @__PURE__ */ e.jsx(a.Button, { type: "button", variant: "outline", onClick: x, children: s("Close") }) })
  ] }) });
}
function tt({ open: l, onClose: i, url: r, expiresAt: o }) {
  const u = () => {
    navigator.clipboard?.writeText(r).then(() => a.toast.success(s("Link copied.")), () => a.toast.error(s("Couldn't copy: select the link and copy it.")));
  };
  return /* @__PURE__ */ e.jsx(a.Dialog, { open: l, onOpenChange: (t) => !t && i(), children: /* @__PURE__ */ e.jsxs(a.DialogContent, { children: [
    /* @__PURE__ */ e.jsxs(a.DialogHeader, { children: [
      /* @__PURE__ */ e.jsx(a.DialogTitle, { children: s("Share preview link") }),
      /* @__PURE__ */ e.jsx(a.DialogDescription, { children: s("Anyone with this link sees what's saved, as the page would look published, without signing in. Visitors of the site don't see it.") })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
      /* @__PURE__ */ e.jsx(a.Label, { htmlFor: "preview-link", children: s("Preview link") }),
      /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:gap-2", children: [
        /* @__PURE__ */ e.jsx(a.Input, { id: "preview-link", readOnly: !0, value: r, className: "cms:font-mono cms:text-xs", onFocus: (t) => t.target.select() }),
        /* @__PURE__ */ e.jsxs(a.Button, { type: "button", variant: "outline", onClick: u, children: [
          /* @__PURE__ */ e.jsx(ze, {}),
          " ",
          s("Copy")
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs("p", { className: "cms:text-sm cms:text-muted-foreground", children: [
        o ? s("It stops working at :time. Reload the editor for a new one.", { time: C(o) }) : s("It stops working after a while. Reload the editor for a new one."),
        " ",
        s("It shows changes saved after you share it too.")
      ] })
    ] }),
    /* @__PURE__ */ e.jsx(a.DialogFooter, { children: /* @__PURE__ */ e.jsx(a.Button, { type: "button", variant: "outline", onClick: i, children: s("Close") }) })
  ] }) });
}
function He({ collection: l, value: i, error: r, onChange: o }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:min-w-0 cms:flex-col cms:gap-2", children: [
    /* @__PURE__ */ e.jsx(a.Label, { htmlFor: "parent", children: s("Parent") }),
    /* @__PURE__ */ e.jsx(
      js,
      {
        id: "parent",
        multiple: !1,
        max: 1,
        collections: [l.handle],
        invalid: r !== void 0,
        value: i,
        onChange: (u) => o(typeof u == "number" ? u : null)
      }
    ),
    /* @__PURE__ */ e.jsx(z, { message: r })
  ] });
}
function at({ entryUrl: l, collection: i, settings: r, templates: o, blueprints: u, disabled: t, values: d, errors: p, onChange: x, draftDirty: f, commentCount: m = null }) {
  const h = u.length > 1 ? r.blueprint ?? u[0].handle : void 0, j = b.useForm({ blueprint: h ?? "" }), y = j.errors.blueprint, $ = ["parent_id", "template", "comments_closed"].some((g) => p[g] !== void 0) || y !== void 0;
  return /* @__PURE__ */ e.jsx(a.CollapsibleCard, { title: s("Page settings"), titleClassName: "cms:text-base", storageKey: "cms:entry:page-settings", hasErrors: $, children: /* @__PURE__ */ e.jsxs("fieldset", { disabled: t, className: "cms:flex cms:min-w-0 cms:flex-col cms:gap-4 cms:text-sm", children: [
    i.hierarchical && /* @__PURE__ */ e.jsx(He, { collection: i, value: d.parent_id, error: p.parent_id, onChange: (g) => x({ parent_id: g }) }),
    u.length > 1 && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
      /* @__PURE__ */ e.jsx(a.Label, { htmlFor: "blueprint", children: s("Blueprint") }),
      /* @__PURE__ */ e.jsxs(a.Select, { value: j.data.blueprint, onValueChange: (g) => j.setData("blueprint", g), children: [
        /* @__PURE__ */ e.jsx(a.SelectTrigger, { id: "blueprint", className: "cms:w-full cms:min-w-0", "aria-invalid": y !== void 0, children: /* @__PURE__ */ e.jsx(a.SelectValue, {}) }),
        /* @__PURE__ */ e.jsx(a.SelectContent, { children: u.map((g) => /* @__PURE__ */ e.jsx(a.SelectItem, { value: g.handle, children: g.title }, g.handle)) })
      ] }),
      j.data.blueprint !== h && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        /* @__PURE__ */ e.jsx("p", { className: "cms:text-muted-foreground", children: s("The fields change in every language. Values of fields the new blueprint doesn't have stay saved and come back if you switch back. The editor reloads.") }),
        /* @__PURE__ */ e.jsx(
          a.Button,
          {
            type: "button",
            size: "sm",
            className: "cms:w-fit",
            disabled: j.processing || f,
            "aria-describedby": f ? "blueprint-save-first" : void 0,
            onClick: () => j.put(`${l}/settings`, { preserveScroll: !0 }),
            children: s("Change blueprint")
          }
        ),
        f && /* @__PURE__ */ e.jsx("p", { id: "blueprint-save-first", className: "cms:text-xs cms:text-amber-700 cms:dark:text-amber-400", children: s("Save your draft first.") })
      ] }),
      /* @__PURE__ */ e.jsx(z, { message: y })
    ] }),
    /* @__PURE__ */ e.jsx(
      vs,
      {
        id: "template",
        value: d.template,
        onChange: (g) => x({ template: g }),
        lookup: o,
        example: `cms.${i.handle}-landing`,
        automatic: s("Automatic uses the collection's template."),
        error: p.template,
        disabled: t
      }
    ),
    i.comments && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-1 cms:border-t cms:border-border/60 cms:pt-4", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:items-center cms:justify-between cms:gap-3", children: [
        /* @__PURE__ */ e.jsx(a.Label, { htmlFor: "comments-open", className: "cms:whitespace-nowrap", children: s("Accept new comments") }),
        /* @__PURE__ */ e.jsx(a.Switch, { id: "comments-open", checked: !d.comments_closed, onCheckedChange: (g) => x({ comments_closed: !g }) })
      ] }),
      /* @__PURE__ */ e.jsx("a", { href: L(`cms/comments?entry=${l.split("/").slice(-1)[0]}`), className: "cms:w-fit cms:text-xs cms:text-muted-foreground cms:underline-offset-4 cms:hover:text-foreground cms:hover:underline", children: m === null ? s("View comments") : s("View comments (:count)", { count: m }) })
    ] })
  ] }) });
}
function Pe({ presentation: l, taxonomies: i, value: r, labels: o, errors: u, changed: t, disabled: d, onChange: p }) {
  if (i.length === 0) return null;
  const x = t.some((h) => h.startsWith("terms.")), f = u.terms !== void 0 || i.some((h) => u[`terms.${h.handle}`] !== void 0), m = l?.organization ?? s("Taxonomies");
  return /* @__PURE__ */ e.jsx(a.CollapsibleCard, { title: x ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    m,
    /* @__PURE__ */ e.jsx(te, {})
  ] }) : m, titleClassName: "cms:text-base", storageKey: "cms:entry:taxonomies", hasErrors: f, children: /* @__PURE__ */ e.jsx(_e.Provider, { value: o, children: /* @__PURE__ */ e.jsxs("fieldset", { disabled: d, className: "cms:flex cms:min-w-0 cms:flex-col cms:gap-4 cms:text-sm", children: [
    i.map((h) => {
      const j = `terms-${h.handle}`, y = r[h.handle] ?? [], $ = u[`terms.${h.handle}`], g = l?.pickers[h.handle];
      return /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:min-w-0 cms:flex-col cms:gap-2", children: [
        /* @__PURE__ */ e.jsxs(a.Label, { htmlFor: j, children: [
          h.title,
          t.includes(`terms.${h.handle}`) && /* @__PURE__ */ e.jsx(te, {})
        ] }),
        /* @__PURE__ */ e.jsx(
          bs,
          {
            id: j,
            taxonomy: h.handle,
            multiple: !h.single,
            max: null,
            required: !1,
            invalid: $ !== void 0,
            placeholder: g?.select,
            searchPlaceholder: g?.search,
            value: h.single ? y[0] ?? null : y,
            onChange: (M) => p(h.handle, M === null ? [] : Array.isArray(M) ? M : [M])
          }
        ),
        h.single && !g && /* @__PURE__ */ e.jsx("p", { className: "cms:text-xs cms:text-muted-foreground", children: s("One term only.") }),
        /* @__PURE__ */ e.jsx(z, { message: $ })
      ] }, h.handle);
    }),
    /* @__PURE__ */ e.jsx(z, { message: u.terms })
  ] }) }) });
}
export {
  St as default
};
