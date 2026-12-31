import { j as e, t as s, a as A, r as j, b as Be, d as ds, e as ms, l as U, c as us, f as hs, g as ps, h as xs, i as gs, s as fs } from "./admin-CTGYU8bD.js";
import { c as F, _ as k, u as a } from "./ui-BzV6lfEf.js";
import { s as vs, w as bs, T as js } from "./seo-DAoiJVSY.js";
import { E as Ne, a as Ee, C as te, T as ws } from "./TermsPicker-C4kYGxGi.js";
import { E as ks } from "./EntriesPicker-DuX1My1U.js";
import { C as ze } from "./check-Cvm5ZpBE.js";
import { S as Cs, M as Ns, U as de } from "./undo-2-B1yF9-es.js";
import { F as Ss, e as ys } from "./languages-AsTsM2H3.js";
import { S as Ds, P as Ts } from "./PluginCards-D-zWyiZx.js";
import { F as z } from "./FieldError-C0qjhafp.js";
import { z as $s, R as As, A as Ps, b as Ms, h as Ls, B as _s } from "./FieldInput-CHPfqp3X.js";
import { R as Bs } from "./rotate-ccw-BxpZ9siY.js";
import { T as Se } from "./trash-Djw7mwln.js";
import { L as Es } from "./link-2-HefnCw8K.js";
import { C as Fe } from "./copy-D11fpdhs.js";
import { L as zs } from "./layout-template-Btp-VVsS.js";
import { L as Ie } from "./loader-circle-CjVcQmAV.js";
import { E as Fs } from "./external-link-Mqd1ZxLN.js";
const Re = {
  name: "arrow-right",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
  ]
};
Re.node;
const ye = F(Re);
const Oe = {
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
Oe.node;
const me = F(Oe);
const Ke = {
  name: "ellipsis-vertical",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "12", cy: "5", r: "1", key: "gxeob9" }],
    ["circle", { cx: "12", cy: "19", r: "1", key: "lyex9k" }]
  ],
  aliases: ["more-vertical"]
};
Ke.node;
const Is = F(Ke);
const Ve = {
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
Ve.node;
const Rs = F(Ve);
const Ue = {
  name: "git-compare",
  size: 24,
  node: [
    ["circle", { cx: "18", cy: "18", r: "3", key: "1xkwt0" }],
    ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
    ["path", { d: "M13 6h3a2 2 0 0 1 2 2v7", key: "1yeb86" }],
    ["path", { d: "M11 18H8a2 2 0 0 1-2-2V9", key: "19pyzm" }]
  ]
};
Ue.node;
const Os = F(Ue);
const qe = {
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
qe.node;
const De = F(qe);
const He = {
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
He.node;
const Ks = F(He);
function Te(l) {
  return l.match(/\n|[^\s]+[^\S\n]*|[^\S\n]+/g) ?? [];
}
const Vs = 25e4;
function Us(l, i) {
  if (l === i) return l === "" ? [] : [{ text: l, op: "same" }];
  const o = Te(l), c = Te(i);
  if (o.length * c.length > Vs)
    return [...l ? [{ text: l, op: "removed" }] : [], ...i ? [{ text: i, op: "added" }] : []];
  const d = o.length + 1, u = c.length + 1, p = new Uint32Array(d * u);
  for (let h = o.length - 1; h >= 0; h--)
    for (let g = c.length - 1; g >= 0; g--)
      p[h * u + g] = o[h].trimEnd() === c[g].trimEnd() ? p[(h + 1) * u + g + 1] + 1 : Math.max(p[(h + 1) * u + g], p[h * u + g + 1]);
  const t = [], x = (h, g) => {
    const S = t[t.length - 1];
    S && S.op === g ? S.text += h : t.push({ text: h, op: g });
  };
  let v = 0, m = 0;
  for (; v < o.length && m < c.length; )
    o[v].trimEnd() === c[m].trimEnd() ? (x(c[m], "same"), v++, m++) : p[(v + 1) * u + m] >= p[v * u + m + 1] ? x(o[v++], "removed") : x(c[m++], "added");
  for (; v < o.length; ) x(o[v++], "removed");
  for (; m < c.length; ) x(c[m++], "added");
  return t;
}
function qs(l, i) {
  return l.filter((o) => o.op === "same" || o.op === (i === "old" ? "removed" : "added"));
}
const $e = { preserveScroll: !0, preserveState: !0 };
function Hs({ entryId: l, comments: i }) {
  const [o, c] = k.useState(null), [d, u] = k.useState(""), [p, t] = k.useState(!1), x = (m, h) => j.router.post(A(`cms/comments/${m}/status`), { status: h }, $e), v = (m) => j.router.post(A(`cms/comments/${m}/reply`), { body: d }, {
    ...$e,
    onStart: () => t(!0),
    onFinish: () => t(!1),
    onSuccess: () => {
      c(null), u("");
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
            a.formatDateTime(m.createdAt),
            m.reply ? ` · ${s("a reply")}` : ""
          ] }),
          i.canModerate && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-wrap cms:gap-1", children: [
            m.status === "pending" && /* @__PURE__ */ e.jsxs(a.Button, { type: "button", variant: "outline", size: "sm", onClick: () => x(m.id, "approved"), children: [
              /* @__PURE__ */ e.jsx(ze, {}),
              " ",
              s("Approve")
            ] }),
            /* @__PURE__ */ e.jsxs(a.Button, { type: "button", variant: "ghost", size: "sm", onClick: () => x(m.id, "spam"), children: [
              /* @__PURE__ */ e.jsx(Cs, {}),
              " ",
              s("Spam")
            ] }),
            /* @__PURE__ */ e.jsxs(
              a.Button,
              {
                type: "button",
                variant: "ghost",
                size: "sm",
                "aria-expanded": o === m.id,
                onClick: () => {
                  c(o === m.id ? null : m.id), u("");
                },
                children: [
                  /* @__PURE__ */ e.jsx(Ns, {}),
                  " ",
                  s("Reply")
                ]
              }
            )
          ] }),
          o === m.id && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
            /* @__PURE__ */ e.jsx(
              a.Textarea,
              {
                "aria-label": s("Reply to :author", { author: m.author }),
                rows: 3,
                value: d,
                onChange: (h) => u(h.target.value)
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:gap-2", children: [
              /* @__PURE__ */ e.jsx(a.Button, { type: "button", size: "sm", disabled: d.trim() === "" || p, onClick: () => v(m.id), children: s("Post reply") }),
              /* @__PURE__ */ e.jsx(a.Button, { type: "button", variant: "ghost", size: "sm", onClick: () => c(null), children: s("Cancel") })
            ] })
          ] })
        ] }, m.id)),
        /* @__PURE__ */ e.jsx("a", { href: A(`cms/comments?entry=${l}`), className: "cms:text-sm cms:font-medium cms:underline-offset-4 cms:hover:underline", children: s("All comments on this entry") })
      ] }) : /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
        /* @__PURE__ */ e.jsx(a.Skeleton, { className: "cms:h-10" }),
        /* @__PURE__ */ e.jsx(a.Skeleton, { className: "cms:h-10" })
      ] })
    }
  );
}
function Ys(l, i) {
  const o = new Set(l), c = new Set(i);
  return o.size === c.size && [...o].every((d) => c.has(d));
}
function Ws(l, i) {
  const o = {}, c = {};
  for (const [d, u] of Object.entries(i)) {
    const p = l[d] ?? [];
    Ys(p, u) || (o[d] = u.slice(), c[d] = p.slice());
  }
  return Object.keys(o).length === 0 ? null : { terms: o, terms_base: c };
}
function Ae(l) {
  if (l.length === 0) return "";
  const i = l.slice(0, 5).map((o) => o.label).join("; ");
  return ` ${l.length > 5 ? s("It's used by :list and :count more: those links will show nothing.", { list: i, count: l.length - 5 }) : s("It's used by :list: those links will show nothing.", { list: i })}`;
}
function Tt(l) {
  const { entry: i } = l;
  return /* @__PURE__ */ e.jsx(Gs, { ...l }, i ? `${i.id}:${i.locale}` : `new:${l.collection.handle}`);
}
function Gs(l) {
  const { entry: i } = l, o = j.usePage().props.errors ?? {}, c = i ? `${i.version}:${i.status}:${i.trashed}:${i.publishedAt}` : "new", [d, u] = k.useState({ serverKey: c, formKey: c, held: !1 });
  if (d.serverKey !== c) {
    const t = d.held || Object.keys(o).length > 0;
    u({ serverKey: c, formKey: t ? d.formKey : c, held: t });
  }
  const p = () => u((t) => ({ serverKey: t.serverKey, formKey: t.serverKey, held: !1 }));
  return /* @__PURE__ */ e.jsx(Js, { ...l, resetForm: p }, d.formKey);
}
function Js({ collection: l, fields: i, contentDirection: o, sharedContentDirection: c, locales: d = [], shared: u = [], sharedValues: p = {}, entry: t, values: x, revisions: v, comments: m, termLabels: h, usedBy: g = [], termsVersion: S = null, undoRestore: P = null, machineTranslate: f = null, machineTranslateMissing: $ = !1, settings: M, taxonomies: G = [], blueprints: We = [], blueprintUrl: ae = null, homepage: I, redirectsUrl: Ge = null, templates: Je = null, templateChoices: Qe, links: ue = [], cards: Xe = [], can: w, resetForm: J }) {
  const q = A(`cms/collections/${l.handle}/entries`), N = t ? A(`cms/entries/${t.id}`) : q, { cmsEditor: Ze } = j.usePage().props, Q = Ze?.entry, le = t ? x.title : Q?.create ?? s("New entry");
  a.useBreadcrumbs([{ label: l.title, href: q }, { label: le }]);
  const [B, es] = a.useConfirm(), [ss, H] = k.useState(!1), re = t?.publishedAt ? Be(new Date(t.publishedAt)) : "", [he, pe] = k.useState(re);
  k.useEffect(() => pe(re), [re]);
  const [R, xe] = k.useState(null), [ts, ge] = k.useState(!1), [as, fe] = k.useState(!1), [ls, ie] = k.useState(!1), [rs] = k.useState(S), [ve] = k.useState(() => Array.isArray(x.terms) || !x.terms ? {} : x.terms), n = j.useForm({
    ...x,
    seo: x.seo ?? {},
    terms: ve,
    locale: t?.locale ?? null,
    version: t?.version ?? null,
    publish: !1,
    published_at: null,
    parent_id: M?.parentId ?? null,
    template: M?.template ?? "",
    comments_closed: M?.commentsClosed === !0
  }), be = (r) => n.setData((b) => ({ ...b, ...r })), O = t ? { locale: t.locale } : {}, L = d.find((r) => r.main)?.code, C = n.errors, X = t !== null && t.version !== n.data.version, K = j.usePage().props.errors ?? {}, V = (r) => {
    const b = _s(C, r);
    b.length > 0 && n.clearErrors(...b);
  }, E = t !== null && t.status !== "draft" && !t.hasUnpublishedChanges && !n.isDirty, Z = ds(t?.status ?? "draft", he, t?.publishedAt ?? null), je = t === null ? w.create : w.update && !t.trashed, Y = t?.status === "scheduled", _ = t ? ms(t) : null, W = t?.live?.changed ?? [], we = (r) => W.includes(r) ? /* @__PURE__ */ e.jsx(te, {}) : null, ee = l.pages !== !1, ne = (r) => {
    const { terms: b, ...D } = r, ke = w.terms === !0 && G.length > 0 ? Ws(ve, b) : null, Ce = ke === null ? D : { ...D, ...ke };
    if (M || t === null) return Ce;
    const { parent_id: nt, template: ct, comments_closed: ot, ...os } = Ce;
    return os;
  }, ce = Array.isArray(h) || !h ? {} : h, oe = (r = !1, b = null) => {
    n.transform((D) => ({ ...ne(D), publish: r, published_at: b })), t ? n.put(N, { preserveScroll: !0, onSuccess: () => {
      J(), H(!1);
    } }) : n.post(N);
  }, is = (r) => {
    n.transform((b) => ({ ...ne(b), version: r, publish: !1, published_at: null })), n.put(N, { preserveScroll: !0, onSuccess: J });
  }, T = a.useEditLock({
    type: "cms.entry",
    id: t?.id,
    locale: t?.locale,
    enabled: t !== null && je,
    noun: s("entry"),
    leaveTo: q,
    getUnsaved: () => n.isDirty ? { title: n.data.title, slug: n.data.slug, data: n.data.data, seo: n.data.seo, terms: n.data.terms } : null
  }), y = je && !T.readOnly, ns = async (r) => {
    const b = await T.loadKept(r);
    n.setData((D) => ({ ...D, title: b.title ?? D.title, slug: b.slug ?? D.slug, data: b.data ?? D.data, seo: b.seo ?? D.seo, terms: b.terms ?? D.terms }));
  };
  a.useUnsavedChanges(n.isDirty && !T.takenOver, y ? () => n.processing || oe() : void 0);
  const cs = () => {
    const r = () => j.router.post(`${N}/review`, O, { preserveScroll: !0 });
    n.isDirty ? (n.transform((b) => ({ ...ne(b), publish: !1, published_at: null })), n.put(N, { preserveScroll: !0, onSuccess: () => {
      J(), r();
    } })) : r();
  }, se = (r = null) => {
    w.update ? oe(!0, r) : t && j.router.post(`${N}/publish`, { ...O, published_at: r }, { preserveScroll: !0, onSuccess: () => H(!1) });
  };
  return /* @__PURE__ */ e.jsxs("form", { noValidate: !0, onSubmit: (r) => {
    r.preventDefault(), oe();
  }, className: "cms:flex cms:flex-col cms:gap-6", children: [
    /* @__PURE__ */ e.jsx(j.Head, { title: le }),
    es,
    T.dialogs,
    /* @__PURE__ */ e.jsxs(
      a.PageHeader,
      {
        title: le,
        back: { href: q, label: s("Back to :title", { title: l.title }) },
        actions: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          t?.trashed && w.delete && /* @__PURE__ */ e.jsxs(a.Button, { type: "button", variant: "outline", onClick: () => j.router.post(`${N}/restore`, {}, { preserveScroll: !0 }), children: [
            /* @__PURE__ */ e.jsx(Bs, {}),
            " ",
            s("Restore")
          ] }),
          t?.trashed && w.delete && /* @__PURE__ */ e.jsxs(
            a.Button,
            {
              type: "button",
              variant: "outline",
              className: "cms:text-destructive",
              onClick: () => B(
                s(`Permanently delete ":title" in every language, with its revisions? This can't be undone.`, { title: x.title }) + Ae(g),
                () => j.router.delete(`${N}/force`, { data: g.length > 0 ? { force: 1 } : {} }),
                { label: s("Permanently delete"), destructive: !0 }
              ),
              children: [
                /* @__PURE__ */ e.jsx(Se, {}),
                " ",
                s("Permanently delete")
              ]
            }
          ),
          t && !t.trashed && (ee || w.create || w.delete && !T.readOnly || y && f !== null || ae || ue.length > 0) && /* @__PURE__ */ e.jsxs(a.DropdownMenu, { children: [
            /* @__PURE__ */ e.jsx(a.DropdownMenuTrigger, { asChild: !0, children: /* @__PURE__ */ e.jsx(a.Button, { type: "button", variant: "outline", size: "icon", "aria-label": s("More actions"), children: /* @__PURE__ */ e.jsx(Is, {}) }) }),
            /* @__PURE__ */ e.jsxs(a.DropdownMenuContent, { align: "end", className: "cms:min-w-52", children: [
              y && f !== null && /* @__PURE__ */ e.jsxs(
                a.DropdownMenuItem,
                {
                  disabled: n.processing || n.isDirty,
                  title: n.isDirty ? void 0 : s("Fill in what isn't translated yet, into the draft"),
                  onSelect: () => j.router.post(A(`cms/entries/${t.id}/translations/${t.locale}/translate`), { version: t.version }, { preserveScroll: !0 }),
                  children: [
                    /* @__PURE__ */ e.jsx(De, {}),
                    " ",
                    n.isDirty ? s("Save to translate") : s("Translate from :language", { language: d.find((r) => r.main)?.name ?? (L ? U(L) : s("the main language")) })
                  ]
                }
              ),
              ee && /* @__PURE__ */ e.jsxs(a.DropdownMenuItem, { title: s("A link that shows the saved draft to anyone, without signing in, for a while"), onSelect: () => fe(!0), children: [
                /* @__PURE__ */ e.jsx(Es, {}),
                " ",
                s("Share preview link…")
              ] }),
              w.create && /* @__PURE__ */ e.jsxs(a.DropdownMenuItem, { title: s("Copy every language as a new draft"), onSelect: () => j.router.post(`${N}/duplicate`), children: [
                /* @__PURE__ */ e.jsx(Fe, {}),
                " ",
                s("Duplicate")
              ] }),
              ae && /* @__PURE__ */ e.jsx(a.DropdownMenuItem, { asChild: !0, children: /* @__PURE__ */ e.jsxs(j.Link, { href: ae, children: [
                /* @__PURE__ */ e.jsx(zs, {}),
                " ",
                s("Edit blueprint")
              ] }) }),
              ue.map((r) => /* @__PURE__ */ e.jsx(a.DropdownMenuItem, { asChild: !0, children: /^https?:\/\//i.test(r.href) ? /* @__PURE__ */ e.jsxs("a", { href: r.href, children: [
                /* @__PURE__ */ e.jsx(ye, {}),
                " ",
                r.label
              ] }) : /* @__PURE__ */ e.jsxs(j.Link, { href: r.href, children: [
                /* @__PURE__ */ e.jsx(ye, {}),
                " ",
                r.label
              ] }) }, r.href)),
              w.delete && !T.readOnly && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                /* @__PURE__ */ e.jsx(a.DropdownMenuSeparator, {}),
                /* @__PURE__ */ e.jsxs(
                  a.DropdownMenuItem,
                  {
                    className: "cms:text-destructive",
                    onSelect: () => B(s('Move ":title" to the trash? It comes off the site; you can restore it.', { title: x.title }) + Ae(g), () => j.router.delete(N), { label: s("Move to trash"), destructive: !0 }),
                    children: [
                      /* @__PURE__ */ e.jsx(Se, {}),
                      " ",
                      s("Move to trash")
                    ]
                  }
                )
              ] })
            ] })
          ] }),
          t && y && $ && /* @__PURE__ */ e.jsxs("span", { title: s("Machine translation isn't set up on this site: ask your developer (SUNRICE_TRANSLATE_DRIVER, see Help → Developer docs → Machine translation)."), children: [
            /* @__PURE__ */ e.jsxs(a.Button, { type: "button", variant: "outline", disabled: !0, "aria-describedby": "machine-translate-missing", children: [
              /* @__PURE__ */ e.jsx(De, {}),
              " ",
              s("Translate from :language", { language: d.find((r) => r.main)?.name ?? (L ? U(L) : s("the main language")) })
            ] }),
            /* @__PURE__ */ e.jsx("span", { id: "machine-translate-missing", className: "cms:sr-only", children: s("Machine translation isn't set up on this site: ask your developer.") })
          ] }),
          y && /* @__PURE__ */ e.jsxs(a.Button, { type: "submit", variant: t ? "outline" : "default", disabled: n.processing, children: [
            n.processing && /* @__PURE__ */ e.jsx(Ie, { className: "cms:animate-spin" }),
            Q?.save ?? (t ? s("Save draft") : s("Create draft"))
          ] }),
          t && !t.trashed && y && !w.publish && (t.status === "draft" || t.hasUnpublishedChanges || n.isDirty) && /* @__PURE__ */ e.jsxs(
            a.Button,
            {
              type: "button",
              disabled: n.processing,
              onClick: cs,
              title: t.review ? s("Already sent; sending again tells them again") : s("Ask those who can publish to review it"),
              children: [
                /* @__PURE__ */ e.jsx(Ks, {}),
                " ",
                t.review ? s("Send for review again") : s("Submit for review")
              ]
            }
          ),
          t && !t.trashed && w.publish && !T.readOnly && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex", children: [
            Y && E ? /* @__PURE__ */ e.jsxs(a.Button, { type: "button", variant: "outline", className: "cms:rounded-r-none", disabled: n.processing, title: s("Change the date"), onClick: () => H(!0), children: [
              /* @__PURE__ */ e.jsx(me, {}),
              " ",
              s("Scheduled for :date", { date: a.formatDateTime(t.publishedAt) })
            ] }) : /* @__PURE__ */ e.jsxs(a.Button, { type: "button", variant: E ? "outline" : "default", className: "cms:rounded-r-none cms:disabled:opacity-100", disabled: n.processing || E, onClick: () => se(Z.at), children: [
              E && /* @__PURE__ */ e.jsx(ze, { className: "cms:text-emerald-600 cms:dark:text-emerald-400" }),
              E ? s("Published") : Z.action === "schedule" ? s("Schedule") : Z.action === "backdate" ? s("Publish now, back-dated") : _ === "offline" ? s("Publish again") : t.status === "draft" ? s("Publish") : s("Publish changes")
            ] }),
            /* @__PURE__ */ e.jsxs(a.DropdownMenu, { children: [
              /* @__PURE__ */ e.jsx(a.DropdownMenuTrigger, { asChild: !0, children: /* @__PURE__ */ e.jsx(a.Button, { type: "button", size: "icon", variant: E ? "outline" : "default", className: E ? "cms:-ml-px cms:rounded-l-none" : "cms:rounded-l-none cms:border-l cms:border-primary-foreground/20", "aria-label": s("More publishing options"), children: /* @__PURE__ */ e.jsx($s, {}) }) }),
              /* @__PURE__ */ e.jsxs(a.DropdownMenuContent, { align: "end", children: [
                /* @__PURE__ */ e.jsxs(a.DropdownMenuItem, { onSelect: () => H(!0), children: [
                  /* @__PURE__ */ e.jsx(me, {}),
                  " ",
                  Y ? s("Change the date…") : s("Publish on a date…")
                ] }),
                Y && /* @__PURE__ */ e.jsx(a.DropdownMenuItem, { onSelect: () => se((/* @__PURE__ */ new Date()).toISOString()), children: s("Publish now") }),
                t.status !== "draft" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx(a.DropdownMenuSeparator, {}),
                  /* @__PURE__ */ e.jsx(a.DropdownMenuItem, { onSelect: () => j.router.post(`${N}/unpublish`, O, { preserveScroll: !0 }), children: Y ? s("Unschedule (back to draft)") : s("Unpublish") })
                ] })
              ] })
            ] })
          ] })
        ] }),
        children: [
          t && (t.trashed ? /* @__PURE__ */ e.jsx(a.Badge, { variant: "secondary", children: s("In the trash") }) : /* @__PURE__ */ e.jsx(Ne, { status: t.status, changes: t.status !== "draft" && t.hasUnpublishedChanges })),
          t?.review && !t.trashed && /* @__PURE__ */ e.jsx(a.Badge, { variant: "warning", title: t.review.by ? s(":name sent it on :date", { name: t.review.by, date: a.formatDateTime(t.review.requestedAt) }) : s("Sent on :date", { date: a.formatDateTime(t.review.requestedAt) }), children: s("Waiting for review") })
        ]
      }
    ),
    t && _ && /* @__PURE__ */ e.jsx(
      lt,
      {
        state: _,
        entry: t,
        dirty: n.isDirty,
        actions: us(_, { liveUrl: t.url !== null, pages: ee, canUpdate: y }),
        onCompare: () => ge(!0),
        onDiscard: () => B(
          s(`Discard the unpublished changes to ":title"? The editor goes back to the live version, as visitors see it. This can't be undone.`, { title: x.title }) + (n.isDirty ? ` ${s("Your unsaved edits are lost too.")}` : ""),
          () => j.router.post(A(`cms/entries/${t.id}/translations/${t.locale}/discard`), { version: t.version }, { preserveScroll: !0 }),
          { label: s("Discard changes"), destructive: !0 }
        )
      }
    ),
    t && d.length > 1 && /* @__PURE__ */ e.jsx(
      Xs,
      {
        entryUrl: N,
        editUrl: `${q}/${t.id}/edit`,
        current: t.locale,
        locales: d,
        canAdd: (w.create || w.translate === !0) && !t.trashed,
        canRemove: w.delete && !t.isMain && !t.trashed,
        onRemove: () => B(
          s('Remove the :language translation of ":title"? Its revisions go with it.', { language: U(t.locale), title: x.title }),
          () => j.router.delete(`${N}/translations/${t.locale}`),
          { label: s("Remove"), destructive: !0 }
        )
      }
    ),
    /* @__PURE__ */ e.jsx(a.ViewingNotice, { by: T.viewingBy, onTakeOver: T.requestTakeOver }),
    /* @__PURE__ */ e.jsx(a.KeptEditsNotice, { kept: T.kept, disabled: !y, onLoad: (r) => {
      ns(r);
    }, onDiscard: (r) => {
      T.discardKept(r);
    } }),
    (X || C.version) && /* @__PURE__ */ e.jsxs("div", { role: "alert", className: "cms:flex cms:flex-wrap cms:items-center cms:justify-between cms:gap-3 cms:rounded-lg cms:border cms:border-destructive cms:p-3 cms:text-sm cms:text-destructive", children: [
      /* @__PURE__ */ e.jsx("span", { children: X ? s("Someone else saved this entry. Your unsaved edits are still here.") : C.version }),
      X && /* @__PURE__ */ e.jsxs("span", { className: "cms:flex cms:flex-wrap cms:gap-2", children: [
        /* @__PURE__ */ e.jsx(
          a.Button,
          {
            type: "button",
            variant: "outline",
            size: "sm",
            disabled: n.processing,
            onClick: () => B(s("Load the saved draft and discard your unsaved edits?"), J, { label: s("Load saved draft"), destructive: !0 }),
            children: s("Load saved draft")
          }
        ),
        y && /* @__PURE__ */ e.jsx(
          a.Button,
          {
            type: "button",
            variant: "destructive",
            size: "sm",
            disabled: n.processing,
            onClick: () => B(s("Save your version over theirs? Their changes are replaced (their earlier published versions stay in the revisions)."), () => is(t.version), { label: s("Save mine anyway"), destructive: !0 }),
            children: s("Save mine anyway")
          }
        )
      ] })
    ] }),
    K.version && !X && !C.version && /* @__PURE__ */ e.jsx("p", { role: "alert", className: "cms:text-sm cms:text-destructive", children: K.version }),
    (C.entry || C.published_at || K.published_at || K.homepage) && /* @__PURE__ */ e.jsx("p", { role: "alert", className: "cms:text-sm cms:text-destructive", children: C.entry ?? C.published_at ?? K.published_at ?? K.homepage }),
    /* @__PURE__ */ e.jsxs("div", { className: "cms:grid cms:gap-6 cms:lg:grid-cols-[minmax(0,1fr)_18rem]", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:min-w-0 cms:flex-col cms:gap-6", children: [
        /* @__PURE__ */ e.jsx(a.Card, { children: /* @__PURE__ */ e.jsx(a.CardContent, { children: /* @__PURE__ */ e.jsxs("fieldset", { disabled: !y, className: "cms:grid cms:gap-4 cms:md:grid-cols-[2fr_1fr]", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
            /* @__PURE__ */ e.jsxs(a.Label, { htmlFor: "title", children: [
              s("Title"),
              /* @__PURE__ */ e.jsx("span", { className: "cms:text-destructive", "aria-hidden": !0, children: "*" }),
              we("title")
            ] }),
            /* @__PURE__ */ e.jsx(
              a.Input,
              {
                id: "title",
                dir: "auto",
                value: n.data.title,
                "aria-required": !0,
                "aria-invalid": C.title !== void 0,
                "aria-describedby": C.title ? "entry-title-error" : void 0,
                onChange: (r) => {
                  const b = r.target.value;
                  n.setData((D) => ({ ...D, title: b, slug: hs(D.slug, D.title, b, t !== null && t.publishedAt === null && t.status === "draft") })), V("title");
                }
              }
            ),
            /* @__PURE__ */ e.jsx(z, { id: "entry-title-error", message: C.title })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
            /* @__PURE__ */ e.jsxs(a.Label, { htmlFor: "slug", children: [
              s("Slug"),
              we("slug")
            ] }),
            /* @__PURE__ */ e.jsx(
              a.Input,
              {
                id: "slug",
                className: "cms:font-mono",
                value: n.data.slug,
                placeholder: s("Made from the title"),
                "aria-invalid": C.slug !== void 0,
                "aria-describedby": C.slug ? "entry-slug-error" : void 0,
                onChange: (r) => {
                  n.setData("slug", r.target.value), V("slug");
                }
              }
            ),
            /* @__PURE__ */ e.jsx(Ds, { note: ps(t?.publishedSlug, n.data.slug, t !== null && t.status !== "draft"), redirectsUrl: Ge }),
            /* @__PURE__ */ e.jsx(z, { id: "entry-slug-error", message: C.slug })
          ] })
        ] }) }) }),
        /* @__PURE__ */ e.jsx(Ee.Provider, { value: ce, children: /* @__PURE__ */ e.jsx(As.Provider, { value: { content: o, shared: c }, children: /* @__PURE__ */ e.jsx(
          Ss,
          {
            disabled: !y,
            fields: i,
            values: n.data.data,
            errors: C,
            storageKey: `cms:entry:${l.handle}`,
            shared: u,
            sharedValues: p,
            changed: W,
            mainLanguage: d.find((r) => r.main)?.name ?? (L ? U(L) : null),
            onChange: (r, b) => {
              n.setData("data", { ...n.data.data, [r]: b }), V(`data.${r}`);
            }
          }
        ) }) }),
        /* @__PURE__ */ e.jsx(a.CollapsibleCard, { title: W.some((r) => r.startsWith("seo.")) ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          s("SEO"),
          /* @__PURE__ */ e.jsx(te, {})
        ] }) : s("SEO"), description: s("How this entry appears in search results and shared links."), titleClassName: "cms:text-base", storageKey: "cms:entry:seo", hasErrors: Ls(C, "seo"), children: /* @__PURE__ */ e.jsx("fieldset", { disabled: !y, className: "cms:min-w-0", children: /* @__PURE__ */ e.jsx(
          Ps,
          {
            bare: !0,
            id: "seo",
            fields: vs(),
            value: n.data.seo,
            errors: Ms(C, "seo"),
            onChange: (r) => {
              n.setData("seo", r), V("seo");
            }
          }
        ) }) })
      ] }),
      !t && (l.hierarchical || G.length > 0) && /* @__PURE__ */ e.jsxs("aside", { className: "cms:flex cms:min-w-0 cms:flex-col cms:gap-4", children: [
        l.hierarchical && /* @__PURE__ */ e.jsx(a.CollapsibleCard, { title: s("Page settings"), titleClassName: "cms:text-base", storageKey: "cms:entry:page-settings", hasErrors: C.parent_id !== void 0, children: /* @__PURE__ */ e.jsx("fieldset", { disabled: !y, className: "cms:flex cms:min-w-0 cms:flex-col cms:gap-4 cms:text-sm", children: /* @__PURE__ */ e.jsx(Ye, { collection: l, value: n.data.parent_id, error: C.parent_id, onChange: (r) => be({ parent_id: r }) }) }) }),
        /* @__PURE__ */ e.jsx(
          _e,
          {
            presentation: Q,
            taxonomies: G,
            value: n.data.terms,
            labels: ce,
            errors: C,
            changed: W,
            disabled: !y || w.terms !== !0,
            onChange: (r, b) => {
              n.setData("terms", { ...n.data.terms, [r]: b }), V(`terms.${r}`);
            }
          }
        )
      ] }),
      t && /* @__PURE__ */ e.jsxs("aside", { className: "cms:flex cms:min-w-0 cms:flex-col cms:gap-4", children: [
        /* @__PURE__ */ e.jsxs(a.CollapsibleCard, { title: s("Status"), titleClassName: "cms:text-base", storageKey: "cms:entry:status", contentClassName: "cms:flex cms:flex-col cms:gap-3 cms:text-sm", children: [
          /* @__PURE__ */ e.jsxs("dl", { className: "cms:flex cms:flex-col cms:gap-2", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:items-center cms:justify-between cms:gap-3", children: [
              /* @__PURE__ */ e.jsx("dt", { className: "cms:text-muted-foreground", children: s("Status") }),
              /* @__PURE__ */ e.jsx("dd", { className: "cms:flex cms:flex-wrap cms:justify-end cms:gap-1", children: t.trashed ? /* @__PURE__ */ e.jsx(a.Badge, { variant: "secondary", children: s("In the trash") }) : /* @__PURE__ */ e.jsx(Ne, { status: t.status, changes: t.status !== "draft" && t.hasUnpublishedChanges }) })
            ] }),
            t.status !== "draft" && t.publishedAt && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:items-baseline cms:justify-between cms:gap-3", children: [
              /* @__PURE__ */ e.jsx("dt", { className: "cms:text-muted-foreground", children: t.status === "scheduled" ? s("Scheduled for") : s("Published") }),
              /* @__PURE__ */ e.jsx("dd", { className: "cms:text-right cms:tabular-nums", children: a.formatDateTime(t.publishedAt) })
            ] })
          ] }),
          t.review && /* @__PURE__ */ e.jsxs("p", { className: "cms:text-muted-foreground", children: [
            t.review.by ? s("Sent for review by :name · :date.", { name: t.review.by, date: a.formatDateTime(t.review.requestedAt) }) : s("Sent for review · :date.", { date: a.formatDateTime(t.review.requestedAt) }),
            w.publish ? ` ${s("Publishing it answers the request.")}` : ""
          ] }),
          t.review && !t.trashed && (t.review.mine || w.publish && !T.readOnly) && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-wrap cms:gap-2", children: [
            w.publish && !T.readOnly && /* @__PURE__ */ e.jsxs(a.Button, { type: "button", variant: "outline", size: "sm", disabled: n.processing, onClick: () => ie(!0), children: [
              /* @__PURE__ */ e.jsx(de, {}),
              " ",
              s("Send back…")
            ] }),
            t.review.mine && /* @__PURE__ */ e.jsx(
              a.Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                disabled: n.processing,
                title: s("Take the request back, to keep working on it"),
                onClick: () => j.router.post(`${N}/review/withdraw`, O, { preserveScroll: !0 }),
                children: s("Withdraw the request")
              }
            )
          ] }),
          !t.trashed && w.publish && !T.readOnly && /* @__PURE__ */ e.jsx(
            Zs,
            {
              status: t.status,
              value: he,
              onChange: pe,
              dated: Z,
              processing: n.processing,
              onPublish: (r) => se(r),
              onUnpublish: () => j.router.post(`${N}/unpublish`, O, { preserveScroll: !0 })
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
              onClick: () => B(
                (I.current ? s('Make ":title" the homepage? Visitors to / will see it instead of ":current".', { title: x.title, current: I.current }) : s('Make ":title" the homepage? Visitors to / will see it.', { title: x.title })) + " " + s("Its own address will lead to / as well."),
                () => j.router.post(`${N}/homepage`, {}, { preserveScroll: !0 }),
                { label: s("Make this the homepage") }
              ),
              children: s("Make this the homepage")
            }
          ),
          d.find((r) => r.code === t.locale)?.outdated && /* @__PURE__ */ e.jsx("p", { className: "cms:text-amber-700 cms:dark:text-amber-400", children: L ? s("The :language version changed since this translation was last saved.", { language: U(L) }) : s("The main version changed since this translation was last saved.") })
        ] }),
        /* @__PURE__ */ e.jsxs(a.CollapsibleCard, { title: s("Used by"), titleClassName: "cms:text-base", storageKey: "cms:entry:used-by", contentClassName: "cms:flex cms:flex-col cms:gap-1 cms:text-sm", children: [
          g.length === 0 && /* @__PURE__ */ e.jsx("p", { className: "cms:text-muted-foreground", children: s("No other content links here.") }),
          g.map((r) => /* @__PURE__ */ e.jsxs("div", { className: "cms:min-w-0", children: [
            r.url ? /* @__PURE__ */ e.jsx("a", { href: r.url, className: "cms:block cms:truncate cms:underline-offset-4 cms:hover:underline", children: r.label }) : /* @__PURE__ */ e.jsx("span", { className: "cms:block cms:truncate", children: r.label }),
            /* @__PURE__ */ e.jsx("span", { className: "cms:text-xs cms:text-muted-foreground", title: r.field, children: r.fieldLabel ?? r.field })
          ] }, `${r.label}:${r.field}`))
        ] }),
        M && /* @__PURE__ */ e.jsx(
          it,
          {
            entryUrl: N,
            collection: l,
            settings: M,
            templates: bs(Je, Qe),
            blueprints: We,
            disabled: !y,
            values: n.data,
            errors: C,
            onChange: be,
            draftDirty: n.isDirty,
            commentCount: m ? m.counts.pending + m.counts.approved : null
          }
        ),
        /* @__PURE__ */ e.jsx(Ts, { cards: Xe, disabled: !y, storageKey: "cms:entry:card" }),
        /* @__PURE__ */ e.jsx(
          _e,
          {
            presentation: Q,
            taxonomies: G,
            value: n.data.terms,
            labels: ce,
            errors: C,
            changed: W,
            disabled: !y || w.terms !== !0,
            onChange: (r, b) => {
              n.setData("terms", { ...n.data.terms, [r]: b }), V(`terms.${r}`);
            }
          }
        ),
        m !== null && l.comments && /* @__PURE__ */ e.jsx(Hs, { entryId: t.id, comments: m }),
        /* @__PURE__ */ e.jsxs(a.CollapsibleCard, { title: s("Revisions"), titleClassName: "cms:text-base", storageKey: "cms:entry:revisions", contentClassName: "cms:flex cms:flex-col cms:gap-2 cms:text-sm", children: [
          P !== null && w.update && /* @__PURE__ */ e.jsxs(a.Button, { type: "button", variant: "outline", size: "sm", onClick: () => j.router.post(A(`cms/entries/${t.id}/translations/${t.locale}/undo-restore`), { version: n.data.version }, { preserveScroll: !0 }), children: [
            /* @__PURE__ */ e.jsx(de, {}),
            " ",
            s("Undo the restore")
          ] }),
          /* @__PURE__ */ e.jsx(j.Deferred, { data: "revisions", fallback: /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
            /* @__PURE__ */ e.jsx(a.Skeleton, { className: "cms:h-8" }),
            /* @__PURE__ */ e.jsx(a.Skeleton, { className: "cms:h-8" })
          ] }), children: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            (v ?? []).length === 0 && /* @__PURE__ */ e.jsx("p", { className: "cms:text-muted-foreground", children: s("Each publish keeps one.") }),
            (v ?? []).map((r) => /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-1 cms:border-b cms:border-border/60 cms:pb-2 cms:last:border-b-0 cms:last:pb-0", children: [
              /* @__PURE__ */ e.jsxs("div", { className: "cms:min-w-0", children: [
                /* @__PURE__ */ e.jsx("div", { className: "cms:truncate", children: r.title }),
                /* @__PURE__ */ e.jsxs("div", { className: "cms:text-xs cms:text-muted-foreground", children: [
                  a.formatDateTime(r.createdAt),
                  r.author ? ` · ${r.author}` : ""
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "cms:text-xs cms:text-muted-foreground", children: r.changed === null ? s("First kept version") : r.changed.length === 0 ? s("No field changed") : s("Changed: :fields", { fields: r.changed.join(", ") }) })
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:gap-1", children: [
                /* @__PURE__ */ e.jsx(a.Button, { type: "button", variant: "ghost", size: "sm", onClick: () => xe(r), children: s("Compare") }),
                w.update && !t.trashed && /* @__PURE__ */ e.jsx(
                  a.Button,
                  {
                    type: "button",
                    variant: "ghost",
                    size: "sm",
                    onClick: () => j.router.post(A(`cms/entries/${t.id}/revisions/${r.id}/restore`), { version: n.data.version, terms_version: w.terms ? rs : null }, { preserveScroll: !0 }),
                    children: s("Restore")
                  }
                )
              ] })
            ] }, r.id))
          ] }) })
        ] })
      ] })
    ] }),
    t?.review && /* @__PURE__ */ e.jsx(
      Qs,
      {
        open: ls,
        onClose: () => ie(!1),
        by: t.review.by,
        onSend: (r, b) => j.router.post(`${N}/review/send-back`, { ...O, note: r }, { preserveScroll: !0, onSuccess: () => {
          ie(!1), b();
        }, onError: b })
      }
    ),
    t && _ && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx(
        Le,
        {
          open: ts,
          onClose: () => ge(!1),
          dirty: n.isDirty,
          url: A(`cms/entries/${t.id}/translations/${t.locale}/compare-live`),
          read: (r) => ({ label: String(r.label), old: String(r.live ?? ""), new: String(r.draft ?? "") }),
          title: s("Your changes compared with the live version"),
          description: s("What visitors see, beside your saved changes. Removed words are struck through, added ones highlighted."),
          oldLabel: st(t.live),
          newLabel: s("Your changes (not published)"),
          same: s("Your changes are the same as the live version.")
        }
      ),
      /* @__PURE__ */ e.jsx(
        Le,
        {
          open: R !== null,
          onClose: () => xe(null),
          dirty: n.isDirty,
          url: R ? A(`cms/entries/${t.id}/revisions/${R.id}/compare`) : null,
          read: (r) => ({ label: String(r.label), old: String(r.revision ?? ""), new: String(r.draft ?? "") }),
          title: s("Version of :date compared with :current", { date: a.formatDateTime(R?.createdAt), current: Pe(_) }),
          description: s("A version published earlier, beside :current. Removed words are struck through, added ones highlighted.", { current: Pe(_) }),
          oldLabel: R ? tt(R) : "",
          newLabel: at(_),
          same: s("The two versions are the same.")
        }
      ),
      ee && /* @__PURE__ */ e.jsx(rt, { open: as, onClose: () => fe(!1), url: t.previewUrl, expiresAt: t.previewExpiresAt ?? null })
    ] }),
    /* @__PURE__ */ e.jsx(
      et,
      {
        open: ss,
        onClose: () => H(!1),
        processing: n.processing,
        rescheduling: Y,
        current: t?.publishedAt ?? null,
        onSchedule: (r) => se(r)
      }
    )
  ] });
}
function Qs({ open: l, onClose: i, by: o, onSend: c }) {
  const [d, u] = k.useState(""), [p, t] = k.useState(!1), x = j.usePage().props.errors ?? {};
  return k.useEffect(() => {
    l && u("");
  }, [l]), /* @__PURE__ */ e.jsx(a.Dialog, { open: l, dirty: d !== "" && !p, onOpenChange: (v) => !v && !p && i(), children: /* @__PURE__ */ e.jsxs(a.DialogContent, { children: [
    /* @__PURE__ */ e.jsxs(a.DialogHeader, { children: [
      /* @__PURE__ */ e.jsx(a.DialogTitle, { children: s("Send back without publishing") }),
      /* @__PURE__ */ e.jsx(a.DialogDescription, { children: o ? s(":name gets an email with your note, and the request is cleared. The draft stays as it is.", { name: o }) : s("The one who asked gets an email with your note, and the request is cleared. The draft stays as it is.") })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
      /* @__PURE__ */ e.jsx(a.Label, { htmlFor: "send-back-note", children: s("Note (optional)") }),
      /* @__PURE__ */ e.jsx(
        a.Textarea,
        {
          id: "send-back-note",
          rows: 4,
          maxLength: 2e3,
          value: d,
          placeholder: s("What to change before it can be published"),
          "aria-invalid": x.note !== void 0,
          onChange: (v) => u(v.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx(z, { message: x.note })
    ] }),
    /* @__PURE__ */ e.jsxs(a.DialogFooter, { children: [
      /* @__PURE__ */ e.jsx(a.DialogClose, { asChild: !0, children: /* @__PURE__ */ e.jsx(a.Button, { type: "button", variant: "outline", disabled: p, children: s("Cancel") }) }),
      /* @__PURE__ */ e.jsxs(a.Button, { type: "button", disabled: p, onClick: () => {
        t(!0), c(d, () => t(!1));
      }, children: [
        p && /* @__PURE__ */ e.jsx(Ie, { className: "cms:animate-spin" }),
        " ",
        s("Send back")
      ] })
    ] })
  ] }) });
}
function Xs({ entryUrl: l, editUrl: i, current: o, locales: c, canAdd: d, canRemove: u, onRemove: p }) {
  return /* @__PURE__ */ e.jsx(
    a.LanguageTabs,
    {
      value: o,
      languages: ys(c, d, s, fs, U),
      onValueChange: (t) => j.router.get(i, { locale: t }),
      onAdd: (t) => j.router.post(`${l}/translations`, { locale: t }),
      actions: u ? /* @__PURE__ */ e.jsx(a.Button, { type: "button", variant: "ghost", size: "sm", className: "cms:text-destructive", onClick: p, children: s("Remove this language") }) : void 0
    }
  );
}
function Zs({ status: l, value: i, onChange: o, dated: c, processing: d, onPublish: u, onUnpublish: p }) {
  const t = c.action !== "now", x = {
    now: s("Publish"),
    schedule: l === "scheduled" ? s("Reschedule") : s("Schedule"),
    backdate: s("Publish now, back-dated"),
    redate: s("Change date")
  }[c.action];
  return /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2 cms:border-t cms:border-border/60 cms:pt-3", children: [
    /* @__PURE__ */ e.jsx(a.Label, { htmlFor: "entry-published-at", children: s("Publish date") }),
    /* @__PURE__ */ e.jsx(a.DatePicker, { id: "entry-published-at", withTime: !0, className: "cms:max-w-none", value: i || null, onChange: (v) => o(v ?? "") }),
    /* @__PURE__ */ e.jsx("p", { className: "cms:text-xs cms:text-muted-foreground", children: l === "draft" ? s("Empty: now. A date in the future schedules it.") : s("The date shown as published. A date in the future takes it off the site until then.") }),
    /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-wrap cms:gap-2", children: [
      (l === "draft" || t) && /* @__PURE__ */ e.jsxs(a.Button, { type: "button", size: "sm", disabled: d, onClick: () => u(c.at), children: [
        /* @__PURE__ */ e.jsx(me, {}),
        " ",
        x
      ] }),
      l !== "draft" && /* @__PURE__ */ e.jsx(a.Button, { type: "button", size: "sm", variant: "outline", disabled: d, onClick: p, children: s("Unpublish") })
    ] })
  ] });
}
function et({ open: l, onClose: i, onSchedule: o, current: c, processing: d, rescheduling: u }) {
  const [p, t] = k.useState(""), [x, v] = k.useState("");
  k.useEffect(() => {
    if (!l) return;
    const g = Be(xs(c));
    t(g), v(g);
  }, [l, c]);
  const m = x === "" ? null : new Date(x), h = m !== null && m.getTime() <= Date.now();
  return /* @__PURE__ */ e.jsx(a.Dialog, { open: l, dirty: x !== p && !d, onOpenChange: (g) => !g && i(), children: /* @__PURE__ */ e.jsxs(a.DialogContent, { children: [
    /* @__PURE__ */ e.jsxs(a.DialogHeader, { children: [
      /* @__PURE__ */ e.jsx(a.DialogTitle, { children: u ? s("Change the publish date") : s("Publish on a date") }),
      /* @__PURE__ */ e.jsx(a.DialogDescription, { children: s("The entry goes live then.") })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
      /* @__PURE__ */ e.jsx(a.Label, { htmlFor: "published-at", children: s("Date and time") }),
      /* @__PURE__ */ e.jsx(a.DatePicker, { id: "published-at", withTime: !0, required: !0, className: "cms:max-w-none", value: x || null, onChange: (g) => v(g ?? "") }),
      /* @__PURE__ */ e.jsx("p", { className: "cms:text-sm cms:text-muted-foreground", children: s("In your time zone.") }),
      h && /* @__PURE__ */ e.jsx("p", { role: "alert", className: "cms:text-sm cms:text-amber-700 cms:dark:text-amber-400", children: s("This date has passed: the entry goes live now, dated :date.", { date: a.formatDateTime(m.toISOString()) }) })
    ] }),
    /* @__PURE__ */ e.jsxs(a.DialogFooter, { children: [
      /* @__PURE__ */ e.jsx(a.DialogClose, { asChild: !0, children: /* @__PURE__ */ e.jsx(a.Button, { type: "button", variant: "outline", children: s("Cancel") }) }),
      /* @__PURE__ */ e.jsx(a.Button, { type: "button", disabled: m === null || d, onClick: () => m && o(m.toISOString()), children: h ? s("Publish now, back-dated") : u ? s("Change the date") : s("Schedule") })
    ] })
  ] }) });
}
function st(l) {
  return l?.publishedAt ? l.by ? s("Live (published :date by :name)", { date: a.formatDateTime(l.publishedAt), name: l.by }) : s("Live (published :date)", { date: a.formatDateTime(l.publishedAt) }) : s("Live");
}
function tt(l) {
  return l.author ? s("Version of :date by :name", { date: a.formatDateTime(l.createdAt), name: l.author }) : s("Version of :date", { date: a.formatDateTime(l.createdAt) });
}
function at(l) {
  return l === "live" ? s("Live") : l === "scheduled" ? s("Published (scheduled)") : l === "draft" || l === "trashed" ? s("Draft (not published)") : s("Your changes (not published)");
}
function Pe(l) {
  return l === "live" ? s("the live version") : l === "scheduled" ? s("the scheduled version") : l === "draft" || l === "trashed" ? s("the draft") : s("your changes");
}
function lt({ state: l, entry: i, dirty: o, actions: c, onCompare: d, onDiscard: u }) {
  const p = i.live, t = p?.publishedAt ? p.by ? s("the version published on :date by :name", { date: a.formatDateTime(p.publishedAt), name: p.by }) : s("the version published on :date", { date: a.formatDateTime(p.publishedAt) }) : s("the version last published"), x = {
    draft: { title: s("Not published yet"), text: s("Only people who can edit see it."), tone: "muted" },
    offline: { title: s("Taken off the site"), text: s("Only people who can edit see it."), tone: "muted" },
    scheduled: { title: s("Scheduled"), text: s("Goes live on :date.", { date: a.formatDateTime(i.publishedAt) }), tone: "scheduled" },
    "scheduled-changes": { title: s("Scheduled, with unpublished changes"), text: s("Goes live on :date with :version; your changes since aren't in it.", { date: a.formatDateTime(i.publishedAt), version: t }), tone: "pending" },
    live: { title: s("Live"), text: o ? s("Visitors see what was last published.") : s("Visitors see exactly this."), tone: "live" },
    "live-changes": { title: s("Live, with unpublished changes"), text: s("Visitors still see :version.", { version: t }), tone: "pending" },
    trashed: { title: s("In the trash"), text: s("It's off the site. Restore it to edit it again."), tone: "trash" }
  }, { title: v, text: m, tone: h } = x[l], g = { muted: "cms:bg-muted-foreground/50", live: "cms:bg-emerald-500", pending: "cms:bg-amber-500", scheduled: "cms:bg-sky-500", trash: "cms:bg-destructive" }[h], S = h === "pending" ? "cms:border-amber-500/40 cms:bg-amber-500/5" : h === "live" ? "cms:border-emerald-500/30 cms:bg-emerald-500/5" : "cms:border-border cms:bg-card", P = gs(l);
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      "aria-label": s("Publishing status"),
      "data-state": l,
      className: `cms:flex cms:flex-col cms:gap-3 cms:rounded-lg cms:border cms:px-4 cms:py-3 cms:md:flex-row cms:md:items-center cms:md:justify-between ${S}`,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:min-w-0 cms:items-start cms:gap-3", children: [
          /* @__PURE__ */ e.jsx("span", { "aria-hidden": !0, className: `cms:mt-1.5 cms:size-2.5 cms:shrink-0 cms:rounded-full ${g}` }),
          /* @__PURE__ */ e.jsxs("div", { className: "cms:min-w-0 cms:text-sm", children: [
            /* @__PURE__ */ e.jsx("p", { className: "cms:font-medium", children: v }),
            /* @__PURE__ */ e.jsx("p", { className: "cms:text-muted-foreground", children: m }),
            o && /* @__PURE__ */ e.jsx("p", { className: "cms:text-amber-700 cms:dark:text-amber-400", children: s("You have unsaved edits.") })
          ] })
        ] }),
        (c.viewLive || c.compare || c.preview || c.discard) && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-wrap cms:gap-2 cms:md:justify-end", children: [
          c.viewLive && i.url && /* @__PURE__ */ e.jsx(a.Button, { type: "button", variant: "outline", size: "sm", asChild: !0, children: /* @__PURE__ */ e.jsxs("a", { href: i.url, target: "_blank", rel: "noopener noreferrer", children: [
            /* @__PURE__ */ e.jsx(Fs, {}),
            " ",
            s("View live page")
          ] }) }),
          c.compare && /* @__PURE__ */ e.jsxs(a.Button, { type: "button", variant: "outline", size: "sm", onClick: d, children: [
            /* @__PURE__ */ e.jsx(Os, {}),
            " ",
            s("Compare with live")
          ] }),
          c.preview && /* @__PURE__ */ e.jsx(a.Button, { type: "button", variant: "outline", size: "sm", asChild: !0, children: /* @__PURE__ */ e.jsxs(
            "a",
            {
              href: i.previewUrl,
              target: "_blank",
              rel: "noopener noreferrer",
              title: o ? s("Shows what's saved: save first to see your unsaved edits.") : s("Shows what's saved, as visitors would see it once published."),
              children: [
                /* @__PURE__ */ e.jsx(Rs, {}),
                " ",
                P ? s("Preview changes") : s("Preview")
              ]
            }
          ) }),
          c.discard && /* @__PURE__ */ e.jsxs(a.Button, { type: "button", variant: "ghost", size: "sm", className: "cms:text-destructive", onClick: u, children: [
            /* @__PURE__ */ e.jsx(de, {}),
            " ",
            s("Discard changes")
          ] })
        ] })
      ]
    }
  );
}
function Me({ old: l, next: i, side: o }) {
  if ((o === "old" ? l : i).trim() === "") return /* @__PURE__ */ e.jsx("span", { className: "cms:text-muted-foreground cms:italic", children: s("(empty)") });
  const d = qs(Us(l, i), o);
  return /* @__PURE__ */ e.jsx(e.Fragment, { children: d.map((u, p) => u.op === "same" ? /* @__PURE__ */ e.jsx(k.Fragment, { children: u.text }, p) : u.op === "removed" ? /* @__PURE__ */ e.jsx("del", { className: "cms:rounded-sm cms:bg-red-500/15 cms:text-red-900 cms:decoration-red-500/60 cms:dark:text-red-200", children: u.text }, p) : /* @__PURE__ */ e.jsx("ins", { className: "cms:rounded-sm cms:bg-emerald-500/20 cms:text-emerald-900 cms:no-underline cms:dark:text-emerald-200", children: u.text }, p)) });
}
function Le({ open: l, url: i, read: o, title: c, description: d, oldLabel: u, newLabel: p, same: t, onClose: x, dirty: v }) {
  const [m, h] = k.useState(null), [g, S] = k.useState(!1), P = k.useRef(o);
  return P.current = o, k.useEffect(() => {
    if (h(null), S(!1), !l || !i) return;
    let f = !0;
    return fetch(i, { headers: { Accept: "application/json" }, credentials: "same-origin" }).then(($) => $.ok ? $.json() : Promise.reject(new Error(String($.status)))).then(($) => {
      f && h($.fields.map((M) => P.current(M)));
    }).catch(() => {
      f && S(!0);
    }), () => {
      f = !1;
    };
  }, [l, i]), /* @__PURE__ */ e.jsx(a.Dialog, { open: l, onOpenChange: (f) => !f && x(), children: /* @__PURE__ */ e.jsxs(a.DialogContent, { className: "cms:max-h-[85vh] cms:overflow-y-auto cms:sm:max-w-3xl", children: [
    /* @__PURE__ */ e.jsxs(a.DialogHeader, { children: [
      /* @__PURE__ */ e.jsx(a.DialogTitle, { children: c }),
      /* @__PURE__ */ e.jsxs(a.DialogDescription, { children: [
        d,
        v ? ` ${s("Your unsaved edits aren't included.")}` : ""
      ] })
    ] }),
    g && /* @__PURE__ */ e.jsx("p", { className: "cms:text-sm cms:text-destructive", children: s("The comparison could not be loaded. Try again.") }),
    !g && m === null && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
      /* @__PURE__ */ e.jsx(a.Skeleton, { className: "cms:h-12" }),
      /* @__PURE__ */ e.jsx(a.Skeleton, { className: "cms:h-12" })
    ] }),
    m?.length === 0 && /* @__PURE__ */ e.jsx("p", { className: "cms:text-sm cms:text-muted-foreground", children: t }),
    m && m.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-4 cms:text-sm", children: [
      /* @__PURE__ */ e.jsxs("div", { "aria-hidden": !0, className: "cms:hidden cms:gap-2 cms:text-xs cms:font-medium cms:text-muted-foreground cms:sm:grid cms:sm:grid-cols-2", children: [
        /* @__PURE__ */ e.jsx("span", { children: u }),
        /* @__PURE__ */ e.jsx("span", { children: p })
      ] }),
      /* @__PURE__ */ e.jsx("dl", { className: "cms:flex cms:flex-col cms:gap-4", children: m.map((f) => /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-1", children: [
        /* @__PURE__ */ e.jsx("dt", { className: "cms:font-medium", children: f.label }),
        /* @__PURE__ */ e.jsxs("dd", { className: "cms:grid cms:gap-2 cms:sm:grid-cols-2", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cms:rounded-md cms:border cms:bg-muted/30 cms:p-2 cms:break-words cms:whitespace-pre-wrap", children: [
            /* @__PURE__ */ e.jsx("span", { className: "cms:block cms:text-xs cms:text-muted-foreground cms:sm:sr-only", children: u }),
            /* @__PURE__ */ e.jsx(Me, { old: f.old, next: f.new, side: "old" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "cms:rounded-md cms:border cms:bg-muted/30 cms:p-2 cms:break-words cms:whitespace-pre-wrap", children: [
            /* @__PURE__ */ e.jsx("span", { className: "cms:block cms:text-xs cms:text-muted-foreground cms:sm:sr-only", children: p }),
            /* @__PURE__ */ e.jsx(Me, { old: f.old, next: f.new, side: "new" })
          ] })
        ] })
      ] }, f.label)) })
    ] }),
    /* @__PURE__ */ e.jsx(a.DialogFooter, { children: /* @__PURE__ */ e.jsx(a.Button, { type: "button", variant: "outline", onClick: x, children: s("Close") }) })
  ] }) });
}
function rt({ open: l, onClose: i, url: o, expiresAt: c }) {
  const d = () => {
    navigator.clipboard?.writeText(o).then(() => a.toast.success(s("Link copied.")), () => a.toast.error(s("Couldn't copy: select the link and copy it.")));
  };
  return /* @__PURE__ */ e.jsx(a.Dialog, { open: l, onOpenChange: (u) => !u && i(), children: /* @__PURE__ */ e.jsxs(a.DialogContent, { children: [
    /* @__PURE__ */ e.jsxs(a.DialogHeader, { children: [
      /* @__PURE__ */ e.jsx(a.DialogTitle, { children: s("Share preview link") }),
      /* @__PURE__ */ e.jsx(a.DialogDescription, { children: s("Anyone with this link sees what's saved, as the page would look published, without signing in. Visitors of the site don't see it.") })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
      /* @__PURE__ */ e.jsx(a.Label, { htmlFor: "preview-link", children: s("Preview link") }),
      /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:gap-2", children: [
        /* @__PURE__ */ e.jsx(a.Input, { id: "preview-link", readOnly: !0, value: o, className: "cms:font-mono cms:text-xs", onFocus: (u) => u.target.select() }),
        /* @__PURE__ */ e.jsxs(a.Button, { type: "button", variant: "outline", onClick: d, children: [
          /* @__PURE__ */ e.jsx(Fe, {}),
          " ",
          s("Copy")
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs("p", { className: "cms:text-sm cms:text-muted-foreground", children: [
        c ? s("It stops working at :time. Reload the editor for a new one.", { time: a.formatDateTime(c) }) : s("It stops working after a while. Reload the editor for a new one."),
        " ",
        s("It shows changes saved after you share it too.")
      ] })
    ] }),
    /* @__PURE__ */ e.jsx(a.DialogFooter, { children: /* @__PURE__ */ e.jsx(a.Button, { type: "button", variant: "outline", onClick: i, children: s("Close") }) })
  ] }) });
}
function Ye({ collection: l, value: i, error: o, onChange: c }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:min-w-0 cms:flex-col cms:gap-2", children: [
    /* @__PURE__ */ e.jsx(a.Label, { htmlFor: "parent", children: s("Parent") }),
    /* @__PURE__ */ e.jsx(
      ks,
      {
        id: "parent",
        multiple: !1,
        max: 1,
        collections: [l.handle],
        invalid: o !== void 0,
        value: i,
        onChange: (d) => c(typeof d == "number" ? d : null)
      }
    ),
    /* @__PURE__ */ e.jsx(z, { message: o })
  ] });
}
function it({ entryUrl: l, collection: i, settings: o, templates: c, blueprints: d, disabled: u, values: p, errors: t, onChange: x, draftDirty: v, commentCount: m = null }) {
  const h = d.length > 1 ? o.blueprint ?? d[0].handle : void 0, g = j.useForm({ blueprint: h ?? "" }), S = g.errors.blueprint, P = ["parent_id", "template", "comments_closed"].some((f) => t[f] !== void 0) || S !== void 0;
  return /* @__PURE__ */ e.jsx(a.CollapsibleCard, { title: s("Page settings"), titleClassName: "cms:text-base", storageKey: "cms:entry:page-settings", hasErrors: P, children: /* @__PURE__ */ e.jsxs("fieldset", { disabled: u, className: "cms:flex cms:min-w-0 cms:flex-col cms:gap-4 cms:text-sm", children: [
    i.hierarchical && /* @__PURE__ */ e.jsx(Ye, { collection: i, value: p.parent_id, error: t.parent_id, onChange: (f) => x({ parent_id: f }) }),
    d.length > 1 && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
      /* @__PURE__ */ e.jsx(a.Label, { htmlFor: "blueprint", children: s("Blueprint") }),
      /* @__PURE__ */ e.jsxs(a.Select, { value: g.data.blueprint, onValueChange: (f) => g.setData("blueprint", f), children: [
        /* @__PURE__ */ e.jsx(a.SelectTrigger, { id: "blueprint", className: "cms:w-full cms:min-w-0", "aria-invalid": S !== void 0, children: /* @__PURE__ */ e.jsx(a.SelectValue, {}) }),
        /* @__PURE__ */ e.jsx(a.SelectContent, { children: d.map((f) => /* @__PURE__ */ e.jsx(a.SelectItem, { value: f.handle, children: f.title }, f.handle)) })
      ] }),
      g.data.blueprint !== h && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        /* @__PURE__ */ e.jsx("p", { className: "cms:text-muted-foreground", children: s("The fields change in every language. Values of fields the new blueprint doesn't have stay saved and come back if you switch back. The editor reloads.") }),
        /* @__PURE__ */ e.jsx(
          a.Button,
          {
            type: "button",
            size: "sm",
            className: "cms:w-fit",
            disabled: g.processing || v,
            "aria-describedby": v ? "blueprint-save-first" : void 0,
            onClick: () => g.put(`${l}/settings`, { preserveScroll: !0 }),
            children: s("Change blueprint")
          }
        ),
        v && /* @__PURE__ */ e.jsx("p", { id: "blueprint-save-first", className: "cms:text-xs cms:text-amber-700 cms:dark:text-amber-400", children: s("Save your draft first.") })
      ] }),
      /* @__PURE__ */ e.jsx(z, { message: S })
    ] }),
    /* @__PURE__ */ e.jsx(
      js,
      {
        id: "template",
        value: p.template,
        onChange: (f) => x({ template: f }),
        lookup: c,
        example: `cms.${i.handle}-landing`,
        automatic: s("Automatic uses the collection's template."),
        error: t.template,
        disabled: u
      }
    ),
    i.comments && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-1 cms:border-t cms:border-border/60 cms:pt-4", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:items-center cms:justify-between cms:gap-3", children: [
        /* @__PURE__ */ e.jsx(a.Label, { htmlFor: "comments-open", className: "cms:whitespace-nowrap", children: s("Accept new comments") }),
        /* @__PURE__ */ e.jsx(a.Switch, { id: "comments-open", checked: !p.comments_closed, onCheckedChange: (f) => x({ comments_closed: !f }) })
      ] }),
      /* @__PURE__ */ e.jsx("a", { href: A(`cms/comments?entry=${l.split("/").slice(-1)[0]}`), className: "cms:w-fit cms:text-xs cms:text-muted-foreground cms:underline-offset-4 cms:hover:text-foreground cms:hover:underline", children: m === null ? s("View comments") : s("View comments (:count)", { count: m }) })
    ] })
  ] }) });
}
function _e({ presentation: l, taxonomies: i, value: o, labels: c, errors: d, changed: u, disabled: p, onChange: t }) {
  if (i.length === 0) return null;
  const x = u.some((h) => h.startsWith("terms.")), v = d.terms !== void 0 || i.some((h) => d[`terms.${h.handle}`] !== void 0), m = l?.organization ?? s("Taxonomies");
  return /* @__PURE__ */ e.jsx(a.CollapsibleCard, { title: x ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    m,
    /* @__PURE__ */ e.jsx(te, {})
  ] }) : m, titleClassName: "cms:text-base", storageKey: "cms:entry:taxonomies", hasErrors: v, children: /* @__PURE__ */ e.jsx(Ee.Provider, { value: c, children: /* @__PURE__ */ e.jsxs("fieldset", { disabled: p, className: "cms:flex cms:min-w-0 cms:flex-col cms:gap-4 cms:text-sm", children: [
    i.map((h) => {
      const g = `terms-${h.handle}`, S = o[h.handle] ?? [], P = d[`terms.${h.handle}`], f = l?.pickers[h.handle];
      return /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:min-w-0 cms:flex-col cms:gap-2", children: [
        /* @__PURE__ */ e.jsxs(a.Label, { htmlFor: g, children: [
          h.title,
          u.includes(`terms.${h.handle}`) && /* @__PURE__ */ e.jsx(te, {})
        ] }),
        /* @__PURE__ */ e.jsx(
          ws,
          {
            id: g,
            taxonomy: h.handle,
            multiple: !h.single,
            max: null,
            required: !1,
            invalid: P !== void 0,
            placeholder: f?.select,
            searchPlaceholder: f?.search,
            value: h.single ? S[0] ?? null : S,
            onChange: ($) => t(h.handle, $ === null ? [] : Array.isArray($) ? $ : [$])
          }
        ),
        h.single && !f && /* @__PURE__ */ e.jsx("p", { className: "cms:text-xs cms:text-muted-foreground", children: s("One term only.") }),
        /* @__PURE__ */ e.jsx(z, { message: P })
      ] }, h.handle);
    }),
    /* @__PURE__ */ e.jsx(z, { message: d.terms })
  ] }) }) });
}
export {
  Tt as default
};
