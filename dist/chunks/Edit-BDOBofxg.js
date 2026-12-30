import { j as e, t as s, f as C, a as P, r as j, b as Be, d as ms, e as us, l as q, c as hs, g as ps, h as xs, i as gs, k as fs, s as vs } from "./admin-CltB23sR.js";
import { c as I, _ as k, u as a } from "./ui-BzV6lfEf.js";
import { s as bs, w as js, T as ws } from "./seo-B0cZTYP8.js";
import { E as Se, a as ze, C as ae, T as ks } from "./TermsPicker-BZ033FRy.js";
import { E as Ns } from "./EntriesPicker-B933vtAG.js";
import { C as Fe } from "./check-Cvm5ZpBE.js";
import { S as Cs, M as Ss, U as me } from "./undo-2-B1yF9-es.js";
import { F as ys, e as Ds } from "./languages-D1EmIqJY.js";
import { S as $s, P as Ts } from "./PluginCards-D75YxvpG.js";
import { F } from "./FieldError-CcP38ikw.js";
import { C as As, R as Ps, z as Ms, b as Ls, h as _s, A as Es } from "./FieldInput-DPOMrIXf.js";
import { R as Bs } from "./rotate-ccw-BxpZ9siY.js";
import { T as ye } from "./trash-Djw7mwln.js";
import { L as zs } from "./link-2-HefnCw8K.js";
import { C as Ie } from "./copy-D11fpdhs.js";
import { L as Fs } from "./layout-template-Btp-VVsS.js";
import { L as Re } from "./loader-circle-CjVcQmAV.js";
import { E as Is } from "./external-link-Mqd1ZxLN.js";
const Oe = {
  name: "arrow-right",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
  ]
};
Oe.node;
const De = I(Oe);
const Ke = {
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
Ke.node;
const ue = I(Ke);
const Ve = {
  name: "ellipsis-vertical",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "12", cy: "5", r: "1", key: "gxeob9" }],
    ["circle", { cx: "12", cy: "19", r: "1", key: "lyex9k" }]
  ],
  aliases: ["more-vertical"]
};
Ve.node;
const Rs = I(Ve);
const Ue = {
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
Ue.node;
const Os = I(Ue);
const qe = {
  name: "git-compare",
  size: 24,
  node: [
    ["circle", { cx: "18", cy: "18", r: "3", key: "1xkwt0" }],
    ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
    ["path", { d: "M13 6h3a2 2 0 0 1 2 2v7", key: "1yeb86" }],
    ["path", { d: "M11 18H8a2 2 0 0 1-2-2V9", key: "19pyzm" }]
  ]
};
qe.node;
const Ks = I(qe);
const He = {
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
He.node;
const $e = I(He);
const Ye = {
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
Ye.node;
const Vs = I(Ye);
function Te(l) {
  return l.match(/\n|[^\s]+[^\S\n]*|[^\S\n]+/g) ?? [];
}
const Us = 25e4;
function qs(l, n) {
  if (l === n) return l === "" ? [] : [{ text: l, op: "same" }];
  const o = Te(l), c = Te(n);
  if (o.length * c.length > Us)
    return [...l ? [{ text: l, op: "removed" }] : [], ...n ? [{ text: n, op: "added" }] : []];
  const d = o.length + 1, u = c.length + 1, h = new Uint32Array(d * u);
  for (let p = o.length - 1; p >= 0; p--)
    for (let v = c.length - 1; v >= 0; v--)
      h[p * u + v] = o[p].trimEnd() === c[v].trimEnd() ? h[(p + 1) * u + v + 1] + 1 : Math.max(h[(p + 1) * u + v], h[p * u + v + 1]);
  const t = [], x = (p, v) => {
    const y = t[t.length - 1];
    y && y.op === v ? y.text += p : t.push({ text: p, op: v });
  };
  let f = 0, m = 0;
  for (; f < o.length && m < c.length; )
    o[f].trimEnd() === c[m].trimEnd() ? (x(c[m], "same"), f++, m++) : h[(f + 1) * u + m] >= h[f * u + m + 1] ? x(o[f++], "removed") : x(c[m++], "added");
  for (; f < o.length; ) x(o[f++], "removed");
  for (; m < c.length; ) x(c[m++], "added");
  return t;
}
function Hs(l, n) {
  return l.filter((o) => o.op === "same" || o.op === (n === "old" ? "removed" : "added"));
}
const Ae = { preserveScroll: !0, preserveState: !0 };
function Ys({ entryId: l, comments: n }) {
  const [o, c] = k.useState(null), [d, u] = k.useState(""), [h, t] = k.useState(!1), x = (m, p) => j.router.post(P(`cms/comments/${m}/status`), { status: p }, Ae), f = (m) => j.router.post(P(`cms/comments/${m}/reply`), { body: d }, {
    ...Ae,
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
      headerAction: n && n.counts.pending > 0 ? /* @__PURE__ */ e.jsx(a.Badge, { children: s(":count pending", { count: n.counts.pending }) }) : void 0,
      children: n ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        /* @__PURE__ */ e.jsx("p", { className: "cms:text-muted-foreground", children: s(":approved approved · :pending pending · :spam spam", { approved: n.counts.approved, pending: n.counts.pending, spam: n.counts.spam }) }),
        n.latest.length === 0 && /* @__PURE__ */ e.jsx("p", { className: "cms:text-muted-foreground", children: s("No comments yet.") }),
        n.latest.map((m) => /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-1.5 cms:border-t cms:border-border/70 cms:pt-3 cms:first-of-type:border-t-0 cms:first-of-type:pt-0", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:items-center cms:gap-2", children: [
            /* @__PURE__ */ e.jsx("span", { className: "cms:min-w-0 cms:flex-1 cms:truncate cms:font-medium", children: m.author }),
            m.status === "pending" && /* @__PURE__ */ e.jsx(a.Badge, { variant: "outline", children: s("Pending") })
          ] }),
          /* @__PURE__ */ e.jsx("p", { className: "cms:line-clamp-3 cms:break-words cms:whitespace-pre-line", children: m.excerpt }),
          /* @__PURE__ */ e.jsxs("div", { className: "cms:text-xs cms:text-muted-foreground", children: [
            C(m.createdAt),
            m.reply ? ` · ${s("a reply")}` : ""
          ] }),
          n.canModerate && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-wrap cms:gap-1", children: [
            m.status === "pending" && /* @__PURE__ */ e.jsxs(a.Button, { type: "button", variant: "outline", size: "sm", onClick: () => x(m.id, "approved"), children: [
              /* @__PURE__ */ e.jsx(Fe, {}),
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
                  /* @__PURE__ */ e.jsx(Ss, {}),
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
                onChange: (p) => u(p.target.value)
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:gap-2", children: [
              /* @__PURE__ */ e.jsx(a.Button, { type: "button", size: "sm", disabled: d.trim() === "" || h, onClick: () => f(m.id), children: s("Post reply") }),
              /* @__PURE__ */ e.jsx(a.Button, { type: "button", variant: "ghost", size: "sm", onClick: () => c(null), children: s("Cancel") })
            ] })
          ] })
        ] }, m.id)),
        /* @__PURE__ */ e.jsx("a", { href: P(`cms/comments?entry=${l}`), className: "cms:text-sm cms:font-medium cms:underline-offset-4 cms:hover:underline", children: s("All comments on this entry") })
      ] }) : /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
        /* @__PURE__ */ e.jsx(a.Skeleton, { className: "cms:h-10" }),
        /* @__PURE__ */ e.jsx(a.Skeleton, { className: "cms:h-10" })
      ] })
    }
  );
}
function Ws(l, n) {
  const o = new Set(l), c = new Set(n);
  return o.size === c.size && [...o].every((d) => c.has(d));
}
function Gs(l, n) {
  const o = {}, c = {};
  for (const [d, u] of Object.entries(n)) {
    const h = l[d] ?? [];
    Ws(h, u) || (o[d] = u.slice(), c[d] = h.slice());
  }
  return Object.keys(o).length === 0 ? null : { terms: o, terms_base: c };
}
function Pe(l) {
  if (l.length === 0) return "";
  const n = l.slice(0, 5).map((o) => o.label).join("; ");
  return ` ${l.length > 5 ? s("It's used by :list and :count more: those links will show nothing.", { list: n, count: l.length - 5 }) : s("It's used by :list: those links will show nothing.", { list: n })}`;
}
function Tt(l) {
  const { entry: n } = l;
  return /* @__PURE__ */ e.jsx(Js, { ...l }, n ? `${n.id}:${n.locale}` : `new:${l.collection.handle}`);
}
function Js(l) {
  const { entry: n } = l, o = j.usePage().props.errors ?? {}, c = n ? `${n.version}:${n.status}:${n.trashed}:${n.publishedAt}` : "new", [d, u] = k.useState({ serverKey: c, formKey: c, held: !1 });
  if (d.serverKey !== c) {
    const t = d.held || Object.keys(o).length > 0;
    u({ serverKey: c, formKey: t ? d.formKey : c, held: t });
  }
  const h = () => u((t) => ({ serverKey: t.serverKey, formKey: t.serverKey, held: !1 }));
  return /* @__PURE__ */ e.jsx(Qs, { ...l, resetForm: h }, d.formKey);
}
function Qs({ collection: l, fields: n, contentDirection: o, sharedContentDirection: c, locales: d = [], shared: u = [], sharedValues: h = {}, entry: t, values: x, revisions: f, comments: m, termLabels: p, usedBy: v = [], termsVersion: y = null, undoRestore: M = null, machineTranslate: g = null, machineTranslateMissing: A = !1, settings: L, taxonomies: J = [], blueprints: Ge = [], blueprintUrl: le = null, homepage: R, redirectsUrl: Je = null, templates: Qe = null, templateChoices: Xe, links: he = [], cards: Ze = [], can: w, resetForm: Q }) {
  const H = P(`cms/collections/${l.handle}/entries`), S = t ? P(`cms/entries/${t.id}`) : H, { cmsEditor: es } = j.usePage().props, X = es?.entry, re = t ? x.title : X?.create ?? s("New entry");
  a.useBreadcrumbs([{ label: l.title, href: H }, { label: re }]);
  const [B, ss] = a.useConfirm(), [ts, Y] = k.useState(!1), ne = t?.publishedAt ? Be(new Date(t.publishedAt)) : "", [pe, xe] = k.useState(ne);
  k.useEffect(() => xe(ne), [ne]);
  const [O, ge] = k.useState(null), [as, fe] = k.useState(!1), [ls, ve] = k.useState(!1), [rs, ie] = k.useState(!1), [ns] = k.useState(y), [be] = k.useState(() => Array.isArray(x.terms) || !x.terms ? {} : x.terms), i = j.useForm({
    ...x,
    seo: x.seo ?? {},
    terms: be,
    locale: t?.locale ?? null,
    version: t?.version ?? null,
    publish: !1,
    published_at: null,
    parent_id: L?.parentId ?? null,
    template: L?.template ?? "",
    comments_closed: L?.commentsClosed === !0
  }), je = (r) => i.setData((b) => ({ ...b, ...r })), K = t ? { locale: t.locale } : {}, _ = d.find((r) => r.main)?.code, N = i.errors, Z = t !== null && t.version !== i.data.version, V = j.usePage().props.errors ?? {}, U = (r) => {
    const b = Es(N, r);
    b.length > 0 && i.clearErrors(...b);
  }, z = t !== null && t.status !== "draft" && !t.hasUnpublishedChanges && !i.isDirty, ee = ms(t?.status ?? "draft", pe, t?.publishedAt ?? null), we = t === null ? w.create : w.update && !t.trashed, W = t?.status === "scheduled", E = t ? us(t) : null, G = t?.live?.changed ?? [], ke = (r) => G.includes(r) ? /* @__PURE__ */ e.jsx(ae, {}) : null, se = l.pages !== !1, ce = (r) => {
    const { terms: b, ...$ } = r, Ne = w.terms === !0 && J.length > 0 ? Gs(be, b) : null, Ce = Ne === null ? $ : { ...$, ...Ne };
    if (L || t === null) return Ce;
    const { parent_id: ct, template: ot, comments_closed: dt, ...ds } = Ce;
    return ds;
  }, oe = Array.isArray(p) || !p ? {} : p, de = (r = !1, b = null) => {
    i.transform(($) => ({ ...ce($), publish: r, published_at: b })), t ? i.put(S, { preserveScroll: !0, onSuccess: () => {
      Q(), Y(!1);
    } }) : i.post(S);
  }, is = (r) => {
    i.transform((b) => ({ ...ce(b), version: r, publish: !1, published_at: null })), i.put(S, { preserveScroll: !0, onSuccess: Q });
  }, T = a.useEditLock({
    type: "cms.entry",
    id: t?.id,
    locale: t?.locale,
    enabled: t !== null && we,
    noun: s("entry"),
    leaveTo: H,
    getUnsaved: () => i.isDirty ? { title: i.data.title, slug: i.data.slug, data: i.data.data, seo: i.data.seo, terms: i.data.terms } : null
  }), D = we && !T.readOnly, cs = async (r) => {
    const b = await T.loadKept(r);
    i.setData(($) => ({ ...$, title: b.title ?? $.title, slug: b.slug ?? $.slug, data: b.data ?? $.data, seo: b.seo ?? $.seo, terms: b.terms ?? $.terms }));
  };
  a.useUnsavedChanges(i.isDirty && !T.takenOver, D ? () => i.processing || de() : void 0);
  const os = () => {
    const r = () => j.router.post(`${S}/review`, K, { preserveScroll: !0 });
    i.isDirty ? (i.transform((b) => ({ ...ce(b), publish: !1, published_at: null })), i.put(S, { preserveScroll: !0, onSuccess: () => {
      Q(), r();
    } })) : r();
  }, te = (r = null) => {
    w.update ? de(!0, r) : t && j.router.post(`${S}/publish`, { ...K, published_at: r }, { preserveScroll: !0, onSuccess: () => Y(!1) });
  };
  return /* @__PURE__ */ e.jsxs("form", { noValidate: !0, onSubmit: (r) => {
    r.preventDefault(), de();
  }, className: "cms:flex cms:flex-col cms:gap-6", children: [
    /* @__PURE__ */ e.jsx(j.Head, { title: re }),
    ss,
    T.dialogs,
    /* @__PURE__ */ e.jsxs(
      a.PageHeader,
      {
        title: re,
        back: { href: H, label: s("Back to :title", { title: l.title }) },
        actions: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          t?.trashed && w.delete && /* @__PURE__ */ e.jsxs(a.Button, { type: "button", variant: "outline", onClick: () => j.router.post(`${S}/restore`, {}, { preserveScroll: !0 }), children: [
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
                s(`Permanently delete ":title" in every language, with its revisions? This can't be undone.`, { title: x.title }) + Pe(v),
                () => j.router.delete(`${S}/force`, { data: v.length > 0 ? { force: 1 } : {} }),
                { label: s("Permanently delete"), destructive: !0 }
              ),
              children: [
                /* @__PURE__ */ e.jsx(ye, {}),
                " ",
                s("Permanently delete")
              ]
            }
          ),
          t && !t.trashed && (se || w.create || w.delete && !T.readOnly || D && g !== null || le || he.length > 0) && /* @__PURE__ */ e.jsxs(a.DropdownMenu, { children: [
            /* @__PURE__ */ e.jsx(a.DropdownMenuTrigger, { asChild: !0, children: /* @__PURE__ */ e.jsx(a.Button, { type: "button", variant: "outline", size: "icon", "aria-label": s("More actions"), children: /* @__PURE__ */ e.jsx(Rs, {}) }) }),
            /* @__PURE__ */ e.jsxs(a.DropdownMenuContent, { align: "end", className: "cms:min-w-52", children: [
              D && g !== null && /* @__PURE__ */ e.jsxs(
                a.DropdownMenuItem,
                {
                  disabled: i.processing || i.isDirty,
                  title: i.isDirty ? void 0 : s("Fill in what isn't translated yet, into the draft"),
                  onSelect: () => j.router.post(P(`cms/entries/${t.id}/translations/${t.locale}/translate`), { version: t.version }, { preserveScroll: !0 }),
                  children: [
                    /* @__PURE__ */ e.jsx($e, {}),
                    " ",
                    i.isDirty ? s("Save to translate") : s("Translate from :language", { language: d.find((r) => r.main)?.name ?? (_ ? q(_) : s("the main language")) })
                  ]
                }
              ),
              se && /* @__PURE__ */ e.jsxs(a.DropdownMenuItem, { title: s("A link that shows the saved draft to anyone, without signing in, for a while"), onSelect: () => ve(!0), children: [
                /* @__PURE__ */ e.jsx(zs, {}),
                " ",
                s("Share preview link…")
              ] }),
              w.create && /* @__PURE__ */ e.jsxs(a.DropdownMenuItem, { title: s("Copy every language as a new draft"), onSelect: () => j.router.post(`${S}/duplicate`), children: [
                /* @__PURE__ */ e.jsx(Ie, {}),
                " ",
                s("Duplicate")
              ] }),
              le && /* @__PURE__ */ e.jsx(a.DropdownMenuItem, { asChild: !0, children: /* @__PURE__ */ e.jsxs(j.Link, { href: le, children: [
                /* @__PURE__ */ e.jsx(Fs, {}),
                " ",
                s("Edit blueprint")
              ] }) }),
              he.map((r) => /* @__PURE__ */ e.jsx(a.DropdownMenuItem, { asChild: !0, children: /^https?:\/\//i.test(r.href) ? /* @__PURE__ */ e.jsxs("a", { href: r.href, children: [
                /* @__PURE__ */ e.jsx(De, {}),
                " ",
                r.label
              ] }) : /* @__PURE__ */ e.jsxs(j.Link, { href: r.href, children: [
                /* @__PURE__ */ e.jsx(De, {}),
                " ",
                r.label
              ] }) }, r.href)),
              w.delete && !T.readOnly && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                /* @__PURE__ */ e.jsx(a.DropdownMenuSeparator, {}),
                /* @__PURE__ */ e.jsxs(
                  a.DropdownMenuItem,
                  {
                    className: "cms:text-destructive",
                    onSelect: () => B(s('Move ":title" to the trash? It comes off the site; you can restore it.', { title: x.title }) + Pe(v), () => j.router.delete(S), { label: s("Move to trash"), destructive: !0 }),
                    children: [
                      /* @__PURE__ */ e.jsx(ye, {}),
                      " ",
                      s("Move to trash")
                    ]
                  }
                )
              ] })
            ] })
          ] }),
          t && D && A && /* @__PURE__ */ e.jsxs("span", { title: s("Machine translation isn't set up on this site: ask your developer (SUNRICE_TRANSLATE_DRIVER, see Help → Developer docs → Machine translation)."), children: [
            /* @__PURE__ */ e.jsxs(a.Button, { type: "button", variant: "outline", disabled: !0, "aria-describedby": "machine-translate-missing", children: [
              /* @__PURE__ */ e.jsx($e, {}),
              " ",
              s("Translate from :language", { language: d.find((r) => r.main)?.name ?? (_ ? q(_) : s("the main language")) })
            ] }),
            /* @__PURE__ */ e.jsx("span", { id: "machine-translate-missing", className: "cms:sr-only", children: s("Machine translation isn't set up on this site: ask your developer.") })
          ] }),
          D && /* @__PURE__ */ e.jsxs(a.Button, { type: "submit", variant: t ? "outline" : "default", disabled: i.processing, children: [
            i.processing && /* @__PURE__ */ e.jsx(Re, { className: "cms:animate-spin" }),
            X?.save ?? (t ? s("Save draft") : s("Create draft"))
          ] }),
          t && !t.trashed && D && !w.publish && (t.status === "draft" || t.hasUnpublishedChanges || i.isDirty) && /* @__PURE__ */ e.jsxs(
            a.Button,
            {
              type: "button",
              disabled: i.processing,
              onClick: os,
              title: t.review ? s("Already sent; sending again tells them again") : s("Ask those who can publish to review it"),
              children: [
                /* @__PURE__ */ e.jsx(Vs, {}),
                " ",
                t.review ? s("Send for review again") : s("Submit for review")
              ]
            }
          ),
          t && !t.trashed && w.publish && !T.readOnly && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex", children: [
            W && z ? /* @__PURE__ */ e.jsxs(a.Button, { type: "button", variant: "outline", className: "cms:rounded-r-none", disabled: i.processing, title: s("Change the date"), onClick: () => Y(!0), children: [
              /* @__PURE__ */ e.jsx(ue, {}),
              " ",
              s("Scheduled for :date", { date: C(t.publishedAt) })
            ] }) : /* @__PURE__ */ e.jsxs(a.Button, { type: "button", variant: z ? "outline" : "default", className: "cms:rounded-r-none cms:disabled:opacity-100", disabled: i.processing || z, onClick: () => te(ee.at), children: [
              z && /* @__PURE__ */ e.jsx(Fe, { className: "cms:text-emerald-600 cms:dark:text-emerald-400" }),
              z ? s("Published") : ee.action === "schedule" ? s("Schedule") : ee.action === "backdate" ? s("Publish now, back-dated") : E === "offline" ? s("Publish again") : t.status === "draft" ? s("Publish") : s("Publish changes")
            ] }),
            /* @__PURE__ */ e.jsxs(a.DropdownMenu, { children: [
              /* @__PURE__ */ e.jsx(a.DropdownMenuTrigger, { asChild: !0, children: /* @__PURE__ */ e.jsx(a.Button, { type: "button", size: "icon", variant: z ? "outline" : "default", className: z ? "cms:-ml-px cms:rounded-l-none" : "cms:rounded-l-none cms:border-l cms:border-primary-foreground/20", "aria-label": s("More publishing options"), children: /* @__PURE__ */ e.jsx(As, {}) }) }),
              /* @__PURE__ */ e.jsxs(a.DropdownMenuContent, { align: "end", children: [
                /* @__PURE__ */ e.jsxs(a.DropdownMenuItem, { onSelect: () => Y(!0), children: [
                  /* @__PURE__ */ e.jsx(ue, {}),
                  " ",
                  W ? s("Change the date…") : s("Publish on a date…")
                ] }),
                W && /* @__PURE__ */ e.jsx(a.DropdownMenuItem, { onSelect: () => te((/* @__PURE__ */ new Date()).toISOString()), children: s("Publish now") }),
                t.status !== "draft" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx(a.DropdownMenuSeparator, {}),
                  /* @__PURE__ */ e.jsx(a.DropdownMenuItem, { onSelect: () => j.router.post(`${S}/unpublish`, K, { preserveScroll: !0 }), children: W ? s("Unschedule (back to draft)") : s("Unpublish") })
                ] })
              ] })
            ] })
          ] })
        ] }),
        children: [
          t && (t.trashed ? /* @__PURE__ */ e.jsx(a.Badge, { variant: "secondary", children: s("In the trash") }) : /* @__PURE__ */ e.jsx(Se, { status: t.status, changes: t.status !== "draft" && t.hasUnpublishedChanges })),
          t?.review && !t.trashed && /* @__PURE__ */ e.jsx(a.Badge, { variant: "warning", title: t.review.by ? s(":name sent it on :date", { name: t.review.by, date: C(t.review.requestedAt) }) : s("Sent on :date", { date: C(t.review.requestedAt) }), children: s("Waiting for review") })
        ]
      }
    ),
    t && E && /* @__PURE__ */ e.jsx(
      rt,
      {
        state: E,
        entry: t,
        dirty: i.isDirty,
        actions: hs(E, { liveUrl: t.url !== null, pages: se, canUpdate: D }),
        onCompare: () => fe(!0),
        onDiscard: () => B(
          s(`Discard the unpublished changes to ":title"? The editor goes back to the live version, as visitors see it. This can't be undone.`, { title: x.title }) + (i.isDirty ? ` ${s("Your unsaved edits are lost too.")}` : ""),
          () => j.router.post(P(`cms/entries/${t.id}/translations/${t.locale}/discard`), { version: t.version }, { preserveScroll: !0 }),
          { label: s("Discard changes"), destructive: !0 }
        )
      }
    ),
    t && d.length > 1 && /* @__PURE__ */ e.jsx(
      Zs,
      {
        entryUrl: S,
        editUrl: `${H}/${t.id}/edit`,
        current: t.locale,
        locales: d,
        canAdd: (w.create || w.translate === !0) && !t.trashed,
        canRemove: w.delete && !t.isMain && !t.trashed,
        onRemove: () => B(
          s('Remove the :language translation of ":title"? Its revisions go with it.', { language: q(t.locale), title: x.title }),
          () => j.router.delete(`${S}/translations/${t.locale}`),
          { label: s("Remove"), destructive: !0 }
        )
      }
    ),
    /* @__PURE__ */ e.jsx(a.ViewingNotice, { by: T.viewingBy, onTakeOver: T.requestTakeOver }),
    /* @__PURE__ */ e.jsx(a.KeptEditsNotice, { kept: T.kept, disabled: !D, onLoad: (r) => {
      cs(r);
    }, onDiscard: (r) => {
      T.discardKept(r);
    } }),
    (Z || N.version) && /* @__PURE__ */ e.jsxs("div", { role: "alert", className: "cms:flex cms:flex-wrap cms:items-center cms:justify-between cms:gap-3 cms:rounded-lg cms:border cms:border-destructive cms:p-3 cms:text-sm cms:text-destructive", children: [
      /* @__PURE__ */ e.jsx("span", { children: Z ? s("Someone else saved this entry. Your unsaved edits are still here.") : N.version }),
      Z && /* @__PURE__ */ e.jsxs("span", { className: "cms:flex cms:flex-wrap cms:gap-2", children: [
        /* @__PURE__ */ e.jsx(
          a.Button,
          {
            type: "button",
            variant: "outline",
            size: "sm",
            disabled: i.processing,
            onClick: () => B(s("Load the saved draft and discard your unsaved edits?"), Q, { label: s("Load saved draft"), destructive: !0 }),
            children: s("Load saved draft")
          }
        ),
        D && /* @__PURE__ */ e.jsx(
          a.Button,
          {
            type: "button",
            variant: "destructive",
            size: "sm",
            disabled: i.processing,
            onClick: () => B(s("Save your version over theirs? Their changes are replaced (their earlier published versions stay in the revisions)."), () => is(t.version), { label: s("Save mine anyway"), destructive: !0 }),
            children: s("Save mine anyway")
          }
        )
      ] })
    ] }),
    V.version && !Z && !N.version && /* @__PURE__ */ e.jsx("p", { role: "alert", className: "cms:text-sm cms:text-destructive", children: V.version }),
    (N.entry || N.published_at || V.published_at || V.homepage) && /* @__PURE__ */ e.jsx("p", { role: "alert", className: "cms:text-sm cms:text-destructive", children: N.entry ?? N.published_at ?? V.published_at ?? V.homepage }),
    /* @__PURE__ */ e.jsxs("div", { className: "cms:grid cms:gap-6 cms:lg:grid-cols-[minmax(0,1fr)_18rem]", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:min-w-0 cms:flex-col cms:gap-6", children: [
        /* @__PURE__ */ e.jsx(a.Card, { children: /* @__PURE__ */ e.jsx(a.CardContent, { children: /* @__PURE__ */ e.jsxs("fieldset", { disabled: !D, className: "cms:grid cms:gap-4 cms:md:grid-cols-[2fr_1fr]", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
            /* @__PURE__ */ e.jsxs(a.Label, { htmlFor: "title", children: [
              s("Title"),
              ke("title")
            ] }),
            /* @__PURE__ */ e.jsx(
              a.Input,
              {
                id: "title",
                dir: "auto",
                value: i.data.title,
                "aria-invalid": N.title !== void 0,
                "aria-describedby": N.title ? "entry-title-error" : void 0,
                onChange: (r) => {
                  const b = r.target.value;
                  i.setData(($) => ({ ...$, title: b, slug: ps($.slug, $.title, b, t !== null && t.publishedAt === null && t.status === "draft") })), U("title");
                }
              }
            ),
            /* @__PURE__ */ e.jsx(F, { id: "entry-title-error", message: N.title })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
            /* @__PURE__ */ e.jsxs(a.Label, { htmlFor: "slug", children: [
              s("Slug"),
              ke("slug")
            ] }),
            /* @__PURE__ */ e.jsx(
              a.Input,
              {
                id: "slug",
                className: "cms:font-mono",
                value: i.data.slug,
                placeholder: s("Made from the title"),
                "aria-invalid": N.slug !== void 0,
                "aria-describedby": N.slug ? "entry-slug-error" : void 0,
                onChange: (r) => {
                  i.setData("slug", r.target.value), U("slug");
                }
              }
            ),
            /* @__PURE__ */ e.jsx($s, { note: xs(t?.publishedSlug, i.data.slug, t !== null && t.status !== "draft"), redirectsUrl: Je }),
            /* @__PURE__ */ e.jsx(F, { id: "entry-slug-error", message: N.slug })
          ] })
        ] }) }) }),
        /* @__PURE__ */ e.jsx(ze.Provider, { value: oe, children: /* @__PURE__ */ e.jsx(Ps.Provider, { value: { content: o, shared: c }, children: /* @__PURE__ */ e.jsx(
          ys,
          {
            disabled: !D,
            fields: n,
            values: i.data.data,
            errors: N,
            storageKey: `cms:entry:${l.handle}`,
            shared: u,
            sharedValues: h,
            changed: G,
            mainLanguage: d.find((r) => r.main)?.name ?? (_ ? q(_) : null),
            onChange: (r, b) => {
              i.setData("data", { ...i.data.data, [r]: b }), U(`data.${r}`);
            }
          }
        ) }) }),
        /* @__PURE__ */ e.jsx(a.CollapsibleCard, { title: G.some((r) => r.startsWith("seo.")) ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          s("SEO"),
          /* @__PURE__ */ e.jsx(ae, {})
        ] }) : s("SEO"), description: s("How this entry appears in search results and shared links."), titleClassName: "cms:text-base", storageKey: "cms:entry:seo", hasErrors: _s(N, "seo"), children: /* @__PURE__ */ e.jsx("fieldset", { disabled: !D, className: "cms:min-w-0", children: /* @__PURE__ */ e.jsx(
          Ms,
          {
            bare: !0,
            id: "seo",
            fields: bs(),
            value: i.data.seo,
            errors: Ls(N, "seo"),
            onChange: (r) => {
              i.setData("seo", r), U("seo");
            }
          }
        ) }) })
      ] }),
      !t && (l.hierarchical || J.length > 0) && /* @__PURE__ */ e.jsxs("aside", { className: "cms:flex cms:min-w-0 cms:flex-col cms:gap-4", children: [
        l.hierarchical && /* @__PURE__ */ e.jsx(a.CollapsibleCard, { title: "Page settings", titleClassName: "cms:text-base", storageKey: "cms:entry:page-settings", hasErrors: N.parent_id !== void 0, children: /* @__PURE__ */ e.jsx("fieldset", { disabled: !D, className: "cms:flex cms:min-w-0 cms:flex-col cms:gap-4 cms:text-sm", children: /* @__PURE__ */ e.jsx(We, { collection: l, value: i.data.parent_id, error: N.parent_id, onChange: (r) => je({ parent_id: r }) }) }) }),
        /* @__PURE__ */ e.jsx(
          Ee,
          {
            presentation: X,
            taxonomies: J,
            value: i.data.terms,
            labels: oe,
            errors: N,
            changed: G,
            disabled: !D || w.terms !== !0,
            onChange: (r, b) => {
              i.setData("terms", { ...i.data.terms, [r]: b }), U(`terms.${r}`);
            }
          }
        )
      ] }),
      t && /* @__PURE__ */ e.jsxs("aside", { className: "cms:flex cms:min-w-0 cms:flex-col cms:gap-4", children: [
        /* @__PURE__ */ e.jsxs(a.CollapsibleCard, { title: s("Status"), titleClassName: "cms:text-base", storageKey: "cms:entry:status", contentClassName: "cms:flex cms:flex-col cms:gap-3 cms:text-sm", children: [
          /* @__PURE__ */ e.jsxs("dl", { className: "cms:flex cms:flex-col cms:gap-2", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:items-center cms:justify-between cms:gap-3", children: [
              /* @__PURE__ */ e.jsx("dt", { className: "cms:text-muted-foreground", children: s("Status") }),
              /* @__PURE__ */ e.jsx("dd", { className: "cms:flex cms:flex-wrap cms:justify-end cms:gap-1", children: t.trashed ? /* @__PURE__ */ e.jsx(a.Badge, { variant: "secondary", children: s("In the trash") }) : /* @__PURE__ */ e.jsx(Se, { status: t.status, changes: t.status !== "draft" && t.hasUnpublishedChanges }) })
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
          t.review && !t.trashed && (t.review.mine || w.publish && !T.readOnly) && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-wrap cms:gap-2", children: [
            w.publish && !T.readOnly && /* @__PURE__ */ e.jsxs(a.Button, { type: "button", variant: "outline", size: "sm", disabled: i.processing, onClick: () => ie(!0), children: [
              /* @__PURE__ */ e.jsx(me, {}),
              " ",
              s("Send back…")
            ] }),
            t.review.mine && /* @__PURE__ */ e.jsx(
              a.Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                disabled: i.processing,
                title: s("Take the request back, to keep working on it"),
                onClick: () => j.router.post(`${S}/review/withdraw`, K, { preserveScroll: !0 }),
                children: s("Withdraw the request")
              }
            )
          ] }),
          !t.trashed && w.publish && !T.readOnly && /* @__PURE__ */ e.jsx(
            et,
            {
              status: t.status,
              value: pe,
              onChange: xe,
              dated: ee,
              processing: i.processing,
              onPublish: (r) => te(r),
              onUnpublish: () => j.router.post(`${S}/unpublish`, K, { preserveScroll: !0 })
            }
          ),
          R?.is && /* @__PURE__ */ e.jsx("p", { className: "cms:text-muted-foreground", children: s("This is the site's homepage.") }),
          R && !R.is && R.can && t.status === "published" && !t.trashed && /* @__PURE__ */ e.jsx(
            a.Button,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              className: "cms:mt-1 cms:self-start",
              onClick: () => B(
                (R.current ? s('Make ":title" the homepage? Visitors to / will see it instead of ":current".', { title: x.title, current: R.current }) : s('Make ":title" the homepage? Visitors to / will see it.', { title: x.title })) + " " + s("Its own address will lead to / as well."),
                () => j.router.post(`${S}/homepage`, {}, { preserveScroll: !0 }),
                { label: s("Make this the homepage") }
              ),
              children: s("Make this the homepage")
            }
          ),
          d.find((r) => r.code === t.locale)?.outdated && /* @__PURE__ */ e.jsx("p", { className: "cms:text-amber-700 cms:dark:text-amber-400", children: _ ? s("The :language version changed since this translation was last saved.", { language: q(_) }) : s("The main version changed since this translation was last saved.") })
        ] }),
        /* @__PURE__ */ e.jsxs(a.CollapsibleCard, { title: s("Used by"), titleClassName: "cms:text-base", storageKey: "cms:entry:used-by", contentClassName: "cms:flex cms:flex-col cms:gap-1 cms:text-sm", children: [
          v.length === 0 && /* @__PURE__ */ e.jsx("p", { className: "cms:text-muted-foreground", children: s("No other content links here.") }),
          v.map((r) => /* @__PURE__ */ e.jsxs("div", { className: "cms:min-w-0", children: [
            r.url ? /* @__PURE__ */ e.jsx("a", { href: r.url, className: "cms:block cms:truncate cms:underline-offset-4 cms:hover:underline", children: r.label }) : /* @__PURE__ */ e.jsx("span", { className: "cms:block cms:truncate", children: r.label }),
            /* @__PURE__ */ e.jsx("span", { className: "cms:text-xs cms:text-muted-foreground", title: r.field, children: r.fieldLabel ?? r.field })
          ] }, `${r.label}:${r.field}`))
        ] }),
        L && /* @__PURE__ */ e.jsx(
          it,
          {
            entryUrl: S,
            collection: l,
            settings: L,
            templates: js(Qe, Xe),
            blueprints: Ge,
            disabled: !D,
            values: i.data,
            errors: N,
            onChange: je,
            draftDirty: i.isDirty,
            commentCount: m ? m.counts.pending + m.counts.approved : null
          }
        ),
        /* @__PURE__ */ e.jsx(Ts, { cards: Ze, disabled: !D, storageKey: "cms:entry:card" }),
        /* @__PURE__ */ e.jsx(
          Ee,
          {
            presentation: X,
            taxonomies: J,
            value: i.data.terms,
            labels: oe,
            errors: N,
            changed: G,
            disabled: !D || w.terms !== !0,
            onChange: (r, b) => {
              i.setData("terms", { ...i.data.terms, [r]: b }), U(`terms.${r}`);
            }
          }
        ),
        m !== null && l.comments && /* @__PURE__ */ e.jsx(Ys, { entryId: t.id, comments: m }),
        /* @__PURE__ */ e.jsxs(a.CollapsibleCard, { title: s("Revisions"), titleClassName: "cms:text-base", storageKey: "cms:entry:revisions", contentClassName: "cms:flex cms:flex-col cms:gap-2 cms:text-sm", children: [
          M !== null && w.update && /* @__PURE__ */ e.jsxs(a.Button, { type: "button", variant: "outline", size: "sm", onClick: () => j.router.post(P(`cms/entries/${t.id}/translations/${t.locale}/undo-restore`), { version: i.data.version }, { preserveScroll: !0 }), children: [
            /* @__PURE__ */ e.jsx(me, {}),
            " ",
            s("Undo the restore")
          ] }),
          /* @__PURE__ */ e.jsx(j.Deferred, { data: "revisions", fallback: /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
            /* @__PURE__ */ e.jsx(a.Skeleton, { className: "cms:h-8" }),
            /* @__PURE__ */ e.jsx(a.Skeleton, { className: "cms:h-8" })
          ] }), children: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            (f ?? []).length === 0 && /* @__PURE__ */ e.jsx("p", { className: "cms:text-muted-foreground", children: s("Each publish keeps one.") }),
            (f ?? []).map((r) => /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-1 cms:border-b cms:border-border/60 cms:pb-2 cms:last:border-b-0 cms:last:pb-0", children: [
              /* @__PURE__ */ e.jsxs("div", { className: "cms:min-w-0", children: [
                /* @__PURE__ */ e.jsx("div", { className: "cms:truncate", children: r.title }),
                /* @__PURE__ */ e.jsxs("div", { className: "cms:text-xs cms:text-muted-foreground", children: [
                  C(r.createdAt),
                  r.author ? ` · ${r.author}` : ""
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "cms:text-xs cms:text-muted-foreground", children: r.changed === null ? s("First kept version") : r.changed.length === 0 ? s("No field changed") : s("Changed: :fields", { fields: r.changed.join(", ") }) })
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:gap-1", children: [
                /* @__PURE__ */ e.jsx(a.Button, { type: "button", variant: "ghost", size: "sm", onClick: () => ge(r), children: s("Compare") }),
                w.update && !t.trashed && /* @__PURE__ */ e.jsx(
                  a.Button,
                  {
                    type: "button",
                    variant: "ghost",
                    size: "sm",
                    onClick: () => j.router.post(P(`cms/entries/${t.id}/revisions/${r.id}/restore`), { version: i.data.version, terms_version: w.terms ? ns : null }, { preserveScroll: !0 }),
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
      Xs,
      {
        open: rs,
        onClose: () => ie(!1),
        by: t.review.by,
        onSend: (r, b) => j.router.post(`${S}/review/send-back`, { ...K, note: r }, { preserveScroll: !0, onSuccess: () => {
          ie(!1), b();
        }, onError: b })
      }
    ),
    t && E && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx(
        _e,
        {
          open: as,
          onClose: () => fe(!1),
          dirty: i.isDirty,
          url: P(`cms/entries/${t.id}/translations/${t.locale}/compare-live`),
          read: (r) => ({ label: String(r.label), old: String(r.live ?? ""), new: String(r.draft ?? "") }),
          title: s("Your changes compared with the live version"),
          description: s("What visitors see, beside your saved changes. Removed words are struck through, added ones highlighted."),
          oldLabel: tt(t.live),
          newLabel: s("Your changes (not published)"),
          same: s("Your changes are the same as the live version.")
        }
      ),
      /* @__PURE__ */ e.jsx(
        _e,
        {
          open: O !== null,
          onClose: () => ge(null),
          dirty: i.isDirty,
          url: O ? P(`cms/entries/${t.id}/revisions/${O.id}/compare`) : null,
          read: (r) => ({ label: String(r.label), old: String(r.revision ?? ""), new: String(r.draft ?? "") }),
          title: s("Version of :date compared with :current", { date: C(O?.createdAt), current: Me(E) }),
          description: s("A version published earlier, beside :current. Removed words are struck through, added ones highlighted.", { current: Me(E) }),
          oldLabel: O ? at(O) : "",
          newLabel: lt(E),
          same: s("The two versions are the same.")
        }
      ),
      se && /* @__PURE__ */ e.jsx(nt, { open: ls, onClose: () => ve(!1), url: t.previewUrl, expiresAt: t.previewExpiresAt ?? null })
    ] }),
    /* @__PURE__ */ e.jsx(
      st,
      {
        open: ts,
        onClose: () => Y(!1),
        processing: i.processing,
        rescheduling: W,
        current: t?.publishedAt ?? null,
        onSchedule: (r) => te(r)
      }
    )
  ] });
}
function Xs({ open: l, onClose: n, by: o, onSend: c }) {
  const [d, u] = k.useState(""), [h, t] = k.useState(!1), x = j.usePage().props.errors ?? {};
  return k.useEffect(() => {
    l && u("");
  }, [l]), /* @__PURE__ */ e.jsx(a.Dialog, { open: l, onOpenChange: (f) => !f && !h && n(), children: /* @__PURE__ */ e.jsxs(a.DialogContent, { children: [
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
          onChange: (f) => u(f.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx(F, { message: x.note })
    ] }),
    /* @__PURE__ */ e.jsxs(a.DialogFooter, { children: [
      /* @__PURE__ */ e.jsx(a.Button, { type: "button", variant: "outline", disabled: h, onClick: n, children: s("Cancel") }),
      /* @__PURE__ */ e.jsxs(a.Button, { type: "button", disabled: h, onClick: () => {
        t(!0), c(d, () => t(!1));
      }, children: [
        h && /* @__PURE__ */ e.jsx(Re, { className: "cms:animate-spin" }),
        " ",
        s("Send back")
      ] })
    ] })
  ] }) });
}
function Zs({ entryUrl: l, editUrl: n, current: o, locales: c, canAdd: d, canRemove: u, onRemove: h }) {
  return /* @__PURE__ */ e.jsx(
    a.LanguageTabs,
    {
      value: o,
      languages: Ds(c, d, s, vs, q),
      onValueChange: (t) => j.router.get(n, { locale: t }),
      onAdd: (t) => j.router.post(`${l}/translations`, { locale: t }),
      actions: u ? /* @__PURE__ */ e.jsx(a.Button, { type: "button", variant: "ghost", size: "sm", className: "cms:text-destructive", onClick: h, children: s("Remove this language") }) : void 0
    }
  );
}
function et({ status: l, value: n, onChange: o, dated: c, processing: d, onPublish: u, onUnpublish: h }) {
  const t = c.action !== "now", x = {
    now: s("Publish"),
    schedule: l === "scheduled" ? s("Reschedule") : s("Schedule"),
    backdate: s("Publish now, back-dated"),
    redate: s("Change date")
  }[c.action];
  return /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2 cms:border-t cms:border-border/60 cms:pt-3", children: [
    /* @__PURE__ */ e.jsx(a.Label, { htmlFor: "entry-published-at", children: s("Publish date") }),
    /* @__PURE__ */ e.jsx(a.DatePicker, { id: "entry-published-at", withTime: !0, className: "cms:max-w-none", value: n || null, onChange: (f) => o(f ?? "") }),
    /* @__PURE__ */ e.jsx("p", { className: "cms:text-xs cms:text-muted-foreground", children: l === "draft" ? s("Empty: now. A date in the future schedules it.") : s("The date shown as published. A date in the future takes it off the site until then.") }),
    /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-wrap cms:gap-2", children: [
      (l === "draft" || t) && /* @__PURE__ */ e.jsxs(a.Button, { type: "button", size: "sm", disabled: d, onClick: () => u(c.at), children: [
        /* @__PURE__ */ e.jsx(ue, {}),
        " ",
        x
      ] }),
      l !== "draft" && /* @__PURE__ */ e.jsx(a.Button, { type: "button", size: "sm", variant: "outline", disabled: d, onClick: h, children: s("Unpublish") })
    ] })
  ] });
}
function st({ open: l, onClose: n, onSchedule: o, current: c, processing: d, rescheduling: u }) {
  const [h, t] = k.useState("");
  k.useEffect(() => {
    l && t(Be(gs(c)));
  }, [l, c]);
  const x = h === "" ? null : new Date(h), f = x !== null && x.getTime() <= Date.now();
  return /* @__PURE__ */ e.jsx(a.Dialog, { open: l, onOpenChange: (m) => !m && n(), children: /* @__PURE__ */ e.jsxs(a.DialogContent, { children: [
    /* @__PURE__ */ e.jsxs(a.DialogHeader, { children: [
      /* @__PURE__ */ e.jsx(a.DialogTitle, { children: u ? s("Change the publish date") : s("Publish on a date") }),
      /* @__PURE__ */ e.jsx(a.DialogDescription, { children: s("The entry goes live then.") })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
      /* @__PURE__ */ e.jsx(a.Label, { htmlFor: "published-at", children: s("Date and time") }),
      /* @__PURE__ */ e.jsx(a.DatePicker, { id: "published-at", withTime: !0, required: !0, className: "cms:max-w-none", value: h || null, onChange: (m) => t(m ?? "") }),
      /* @__PURE__ */ e.jsx("p", { className: "cms:text-sm cms:text-muted-foreground", children: s("In your time zone.") }),
      f && /* @__PURE__ */ e.jsx("p", { role: "alert", className: "cms:text-sm cms:text-amber-700 cms:dark:text-amber-400", children: s("This date has passed: the entry goes live now, dated :date.", { date: C(x.toISOString()) }) })
    ] }),
    /* @__PURE__ */ e.jsxs(a.DialogFooter, { children: [
      /* @__PURE__ */ e.jsx(a.Button, { type: "button", variant: "outline", onClick: n, children: s("Cancel") }),
      /* @__PURE__ */ e.jsx(a.Button, { type: "button", disabled: x === null || d, onClick: () => x && o(x.toISOString()), children: f ? s("Publish now, back-dated") : u ? s("Change the date") : s("Schedule") })
    ] })
  ] }) });
}
function tt(l) {
  return l?.publishedAt ? l.by ? s("Live (published :date by :name)", { date: C(l.publishedAt), name: l.by }) : s("Live (published :date)", { date: C(l.publishedAt) }) : s("Live");
}
function at(l) {
  return l.author ? s("Version of :date by :name", { date: C(l.createdAt), name: l.author }) : s("Version of :date", { date: C(l.createdAt) });
}
function lt(l) {
  return l === "live" ? s("Live") : l === "scheduled" ? s("Published (scheduled)") : l === "draft" || l === "trashed" ? s("Draft (not published)") : s("Your changes (not published)");
}
function Me(l) {
  return l === "live" ? s("the live version") : l === "scheduled" ? s("the scheduled version") : l === "draft" || l === "trashed" ? s("the draft") : s("your changes");
}
function rt({ state: l, entry: n, dirty: o, actions: c, onCompare: d, onDiscard: u }) {
  const h = n.live, t = h?.publishedAt ? h.by ? s("the version published on :date by :name", { date: C(h.publishedAt), name: h.by }) : s("the version published on :date", { date: C(h.publishedAt) }) : s("the version last published"), x = {
    draft: { title: s("Not published yet"), text: s("Only people who can edit see it."), tone: "muted" },
    offline: { title: s("Taken off the site"), text: s("Only people who can edit see it."), tone: "muted" },
    scheduled: { title: s("Scheduled"), text: s("Goes live on :date.", { date: C(n.publishedAt) }), tone: "scheduled" },
    "scheduled-changes": { title: s("Scheduled, with unpublished changes"), text: s("Goes live on :date with :version; your changes since aren't in it.", { date: C(n.publishedAt), version: t }), tone: "pending" },
    live: { title: s("Live"), text: o ? s("Visitors see what was last published.") : s("Visitors see exactly this."), tone: "live" },
    "live-changes": { title: s("Live, with unpublished changes"), text: s("Visitors still see :version.", { version: t }), tone: "pending" },
    trashed: { title: s("In the trash"), text: s("It's off the site. Restore it to edit it again."), tone: "trash" }
  }, { title: f, text: m, tone: p } = x[l], v = { muted: "cms:bg-muted-foreground/50", live: "cms:bg-emerald-500", pending: "cms:bg-amber-500", scheduled: "cms:bg-sky-500", trash: "cms:bg-destructive" }[p], y = p === "pending" ? "cms:border-amber-500/40 cms:bg-amber-500/5" : p === "live" ? "cms:border-emerald-500/30 cms:bg-emerald-500/5" : "cms:border-border cms:bg-card", M = fs(l);
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      "aria-label": s("Publishing status"),
      "data-state": l,
      className: `cms:flex cms:flex-col cms:gap-3 cms:rounded-lg cms:border cms:px-4 cms:py-3 cms:md:flex-row cms:md:items-center cms:md:justify-between ${y}`,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:min-w-0 cms:items-start cms:gap-3", children: [
          /* @__PURE__ */ e.jsx("span", { "aria-hidden": !0, className: `cms:mt-1.5 cms:size-2.5 cms:shrink-0 cms:rounded-full ${v}` }),
          /* @__PURE__ */ e.jsxs("div", { className: "cms:min-w-0 cms:text-sm", children: [
            /* @__PURE__ */ e.jsx("p", { className: "cms:font-medium", children: f }),
            /* @__PURE__ */ e.jsx("p", { className: "cms:text-muted-foreground", children: m }),
            o && /* @__PURE__ */ e.jsx("p", { className: "cms:text-amber-700 cms:dark:text-amber-400", children: s("You have unsaved edits.") })
          ] })
        ] }),
        (c.viewLive || c.compare || c.preview || c.discard) && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-wrap cms:gap-2 cms:md:justify-end", children: [
          c.viewLive && n.url && /* @__PURE__ */ e.jsx(a.Button, { type: "button", variant: "outline", size: "sm", asChild: !0, children: /* @__PURE__ */ e.jsxs("a", { href: n.url, target: "_blank", rel: "noopener noreferrer", children: [
            /* @__PURE__ */ e.jsx(Is, {}),
            " ",
            s("View live page")
          ] }) }),
          c.compare && /* @__PURE__ */ e.jsxs(a.Button, { type: "button", variant: "outline", size: "sm", onClick: d, children: [
            /* @__PURE__ */ e.jsx(Ks, {}),
            " ",
            s("Compare with live")
          ] }),
          c.preview && /* @__PURE__ */ e.jsx(a.Button, { type: "button", variant: "outline", size: "sm", asChild: !0, children: /* @__PURE__ */ e.jsxs(
            "a",
            {
              href: n.previewUrl,
              target: "_blank",
              rel: "noopener noreferrer",
              title: o ? s("Shows what's saved: save first to see your unsaved edits.") : s("Shows what's saved, as visitors would see it once published."),
              children: [
                /* @__PURE__ */ e.jsx(Os, {}),
                " ",
                M ? s("Preview changes") : s("Preview")
              ]
            }
          ) }),
          c.discard && /* @__PURE__ */ e.jsxs(a.Button, { type: "button", variant: "ghost", size: "sm", className: "cms:text-destructive", onClick: u, children: [
            /* @__PURE__ */ e.jsx(me, {}),
            " ",
            s("Discard changes")
          ] })
        ] })
      ]
    }
  );
}
function Le({ old: l, next: n, side: o }) {
  if ((o === "old" ? l : n).trim() === "") return /* @__PURE__ */ e.jsx("span", { className: "cms:text-muted-foreground cms:italic", children: s("(empty)") });
  const d = Hs(qs(l, n), o);
  return /* @__PURE__ */ e.jsx(e.Fragment, { children: d.map((u, h) => u.op === "same" ? /* @__PURE__ */ e.jsx(k.Fragment, { children: u.text }, h) : u.op === "removed" ? /* @__PURE__ */ e.jsx("del", { className: "cms:rounded-sm cms:bg-red-500/15 cms:text-red-900 cms:decoration-red-500/60 cms:dark:text-red-200", children: u.text }, h) : /* @__PURE__ */ e.jsx("ins", { className: "cms:rounded-sm cms:bg-emerald-500/20 cms:text-emerald-900 cms:no-underline cms:dark:text-emerald-200", children: u.text }, h)) });
}
function _e({ open: l, url: n, read: o, title: c, description: d, oldLabel: u, newLabel: h, same: t, onClose: x, dirty: f }) {
  const [m, p] = k.useState(null), [v, y] = k.useState(!1), M = k.useRef(o);
  return M.current = o, k.useEffect(() => {
    if (p(null), y(!1), !l || !n) return;
    let g = !0;
    return fetch(n, { headers: { Accept: "application/json" }, credentials: "same-origin" }).then((A) => A.ok ? A.json() : Promise.reject(new Error(String(A.status)))).then((A) => {
      g && p(A.fields.map((L) => M.current(L)));
    }).catch(() => {
      g && y(!0);
    }), () => {
      g = !1;
    };
  }, [l, n]), /* @__PURE__ */ e.jsx(a.Dialog, { open: l, onOpenChange: (g) => !g && x(), children: /* @__PURE__ */ e.jsxs(a.DialogContent, { className: "cms:max-h-[85vh] cms:overflow-y-auto cms:sm:max-w-3xl", children: [
    /* @__PURE__ */ e.jsxs(a.DialogHeader, { children: [
      /* @__PURE__ */ e.jsx(a.DialogTitle, { children: c }),
      /* @__PURE__ */ e.jsxs(a.DialogDescription, { children: [
        d,
        f ? ` ${s("Your unsaved edits aren't included.")}` : ""
      ] })
    ] }),
    v && /* @__PURE__ */ e.jsx("p", { className: "cms:text-sm cms:text-destructive", children: s("The comparison could not be loaded. Try again.") }),
    !v && m === null && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
      /* @__PURE__ */ e.jsx(a.Skeleton, { className: "cms:h-12" }),
      /* @__PURE__ */ e.jsx(a.Skeleton, { className: "cms:h-12" })
    ] }),
    m?.length === 0 && /* @__PURE__ */ e.jsx("p", { className: "cms:text-sm cms:text-muted-foreground", children: t }),
    m && m.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-4 cms:text-sm", children: [
      /* @__PURE__ */ e.jsxs("div", { "aria-hidden": !0, className: "cms:hidden cms:gap-2 cms:text-xs cms:font-medium cms:text-muted-foreground cms:sm:grid cms:sm:grid-cols-2", children: [
        /* @__PURE__ */ e.jsx("span", { children: u }),
        /* @__PURE__ */ e.jsx("span", { children: h })
      ] }),
      /* @__PURE__ */ e.jsx("dl", { className: "cms:flex cms:flex-col cms:gap-4", children: m.map((g) => /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-1", children: [
        /* @__PURE__ */ e.jsx("dt", { className: "cms:font-medium", children: g.label }),
        /* @__PURE__ */ e.jsxs("dd", { className: "cms:grid cms:gap-2 cms:sm:grid-cols-2", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cms:rounded-md cms:border cms:bg-muted/30 cms:p-2 cms:break-words cms:whitespace-pre-wrap", children: [
            /* @__PURE__ */ e.jsx("span", { className: "cms:block cms:text-xs cms:text-muted-foreground cms:sm:sr-only", children: u }),
            /* @__PURE__ */ e.jsx(Le, { old: g.old, next: g.new, side: "old" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "cms:rounded-md cms:border cms:bg-muted/30 cms:p-2 cms:break-words cms:whitespace-pre-wrap", children: [
            /* @__PURE__ */ e.jsx("span", { className: "cms:block cms:text-xs cms:text-muted-foreground cms:sm:sr-only", children: h }),
            /* @__PURE__ */ e.jsx(Le, { old: g.old, next: g.new, side: "new" })
          ] })
        ] })
      ] }, g.label)) })
    ] }),
    /* @__PURE__ */ e.jsx(a.DialogFooter, { children: /* @__PURE__ */ e.jsx(a.Button, { type: "button", variant: "outline", onClick: x, children: s("Close") }) })
  ] }) });
}
function nt({ open: l, onClose: n, url: o, expiresAt: c }) {
  const d = () => {
    navigator.clipboard?.writeText(o).then(() => a.toast.success(s("Link copied.")), () => a.toast.error(s("Couldn't copy: select the link and copy it.")));
  };
  return /* @__PURE__ */ e.jsx(a.Dialog, { open: l, onOpenChange: (u) => !u && n(), children: /* @__PURE__ */ e.jsxs(a.DialogContent, { children: [
    /* @__PURE__ */ e.jsxs(a.DialogHeader, { children: [
      /* @__PURE__ */ e.jsx(a.DialogTitle, { children: s("Share preview link") }),
      /* @__PURE__ */ e.jsx(a.DialogDescription, { children: s("Anyone with this link sees what's saved, as the page would look published, without signing in. Visitors of the site don't see it.") })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
      /* @__PURE__ */ e.jsx(a.Label, { htmlFor: "preview-link", children: s("Preview link") }),
      /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:gap-2", children: [
        /* @__PURE__ */ e.jsx(a.Input, { id: "preview-link", readOnly: !0, value: o, className: "cms:font-mono cms:text-xs", onFocus: (u) => u.target.select() }),
        /* @__PURE__ */ e.jsxs(a.Button, { type: "button", variant: "outline", onClick: d, children: [
          /* @__PURE__ */ e.jsx(Ie, {}),
          " ",
          s("Copy")
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs("p", { className: "cms:text-sm cms:text-muted-foreground", children: [
        c ? s("It stops working at :time. Reload the editor for a new one.", { time: C(c) }) : s("It stops working after a while. Reload the editor for a new one."),
        " ",
        s("It shows changes saved after you share it too.")
      ] })
    ] }),
    /* @__PURE__ */ e.jsx(a.DialogFooter, { children: /* @__PURE__ */ e.jsx(a.Button, { type: "button", variant: "outline", onClick: n, children: s("Close") }) })
  ] }) });
}
function We({ collection: l, value: n, error: o, onChange: c }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:min-w-0 cms:flex-col cms:gap-2", children: [
    /* @__PURE__ */ e.jsx(a.Label, { htmlFor: "parent", children: s("Parent") }),
    /* @__PURE__ */ e.jsx(
      Ns,
      {
        id: "parent",
        multiple: !1,
        max: 1,
        collections: [l.handle],
        invalid: o !== void 0,
        value: n,
        onChange: (d) => c(typeof d == "number" ? d : null)
      }
    ),
    /* @__PURE__ */ e.jsx(F, { message: o })
  ] });
}
function it({ entryUrl: l, collection: n, settings: o, templates: c, blueprints: d, disabled: u, values: h, errors: t, onChange: x, draftDirty: f, commentCount: m = null }) {
  const p = d.length > 1 ? o.blueprint ?? d[0].handle : void 0, v = j.useForm({ blueprint: p ?? "" }), y = v.errors.blueprint, M = ["parent_id", "template", "comments_closed"].some((g) => t[g] !== void 0) || y !== void 0;
  return /* @__PURE__ */ e.jsx(a.CollapsibleCard, { title: s("Page settings"), titleClassName: "cms:text-base", storageKey: "cms:entry:page-settings", hasErrors: M, children: /* @__PURE__ */ e.jsxs("fieldset", { disabled: u, className: "cms:flex cms:min-w-0 cms:flex-col cms:gap-4 cms:text-sm", children: [
    n.hierarchical && /* @__PURE__ */ e.jsx(We, { collection: n, value: h.parent_id, error: t.parent_id, onChange: (g) => x({ parent_id: g }) }),
    d.length > 1 && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
      /* @__PURE__ */ e.jsx(a.Label, { htmlFor: "blueprint", children: s("Blueprint") }),
      /* @__PURE__ */ e.jsxs(a.Select, { value: v.data.blueprint, onValueChange: (g) => v.setData("blueprint", g), children: [
        /* @__PURE__ */ e.jsx(a.SelectTrigger, { id: "blueprint", className: "cms:w-full cms:min-w-0", "aria-invalid": y !== void 0, children: /* @__PURE__ */ e.jsx(a.SelectValue, {}) }),
        /* @__PURE__ */ e.jsx(a.SelectContent, { children: d.map((g) => /* @__PURE__ */ e.jsx(a.SelectItem, { value: g.handle, children: g.title }, g.handle)) })
      ] }),
      v.data.blueprint !== p && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        /* @__PURE__ */ e.jsx("p", { className: "cms:text-muted-foreground", children: s("The fields change in every language. Values of fields the new blueprint doesn't have stay saved and come back if you switch back. The editor reloads.") }),
        /* @__PURE__ */ e.jsx(
          a.Button,
          {
            type: "button",
            size: "sm",
            className: "cms:w-fit",
            disabled: v.processing || f,
            "aria-describedby": f ? "blueprint-save-first" : void 0,
            onClick: () => v.put(`${l}/settings`, { preserveScroll: !0 }),
            children: s("Change blueprint")
          }
        ),
        f && /* @__PURE__ */ e.jsx("p", { id: "blueprint-save-first", className: "cms:text-xs cms:text-amber-700 cms:dark:text-amber-400", children: s("Save your draft first.") })
      ] }),
      /* @__PURE__ */ e.jsx(F, { message: y })
    ] }),
    /* @__PURE__ */ e.jsx(
      ws,
      {
        id: "template",
        value: h.template,
        onChange: (g) => x({ template: g }),
        lookup: c,
        example: `cms.${n.handle}-landing`,
        automatic: s("Automatic uses the collection's template."),
        error: t.template,
        disabled: u
      }
    ),
    n.comments && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-1 cms:border-t cms:border-border/60 cms:pt-4", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:items-center cms:justify-between cms:gap-3", children: [
        /* @__PURE__ */ e.jsx(a.Label, { htmlFor: "comments-open", className: "cms:whitespace-nowrap", children: s("Accept new comments") }),
        /* @__PURE__ */ e.jsx(a.Switch, { id: "comments-open", checked: !h.comments_closed, onCheckedChange: (g) => x({ comments_closed: !g }) })
      ] }),
      /* @__PURE__ */ e.jsx("a", { href: P(`cms/comments?entry=${l.split("/").slice(-1)[0]}`), className: "cms:w-fit cms:text-xs cms:text-muted-foreground cms:underline-offset-4 cms:hover:text-foreground cms:hover:underline", children: m === null ? s("View comments") : s("View comments (:count)", { count: m }) })
    ] })
  ] }) });
}
function Ee({ presentation: l, taxonomies: n, value: o, labels: c, errors: d, changed: u, disabled: h, onChange: t }) {
  if (n.length === 0) return null;
  const x = u.some((p) => p.startsWith("terms.")), f = d.terms !== void 0 || n.some((p) => d[`terms.${p.handle}`] !== void 0), m = l?.organization ?? s("Taxonomies");
  return /* @__PURE__ */ e.jsx(a.CollapsibleCard, { title: x ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    m,
    /* @__PURE__ */ e.jsx(ae, {})
  ] }) : m, titleClassName: "cms:text-base", storageKey: "cms:entry:taxonomies", hasErrors: f, children: /* @__PURE__ */ e.jsx(ze.Provider, { value: c, children: /* @__PURE__ */ e.jsxs("fieldset", { disabled: h, className: "cms:flex cms:min-w-0 cms:flex-col cms:gap-4 cms:text-sm", children: [
    n.map((p) => {
      const v = `terms-${p.handle}`, y = o[p.handle] ?? [], M = d[`terms.${p.handle}`], g = l?.pickers[p.handle];
      return /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:min-w-0 cms:flex-col cms:gap-2", children: [
        /* @__PURE__ */ e.jsxs(a.Label, { htmlFor: v, children: [
          p.title,
          u.includes(`terms.${p.handle}`) && /* @__PURE__ */ e.jsx(ae, {})
        ] }),
        /* @__PURE__ */ e.jsx(
          ks,
          {
            id: v,
            taxonomy: p.handle,
            multiple: !p.single,
            max: null,
            required: !1,
            invalid: M !== void 0,
            placeholder: g?.select,
            searchPlaceholder: g?.search,
            value: p.single ? y[0] ?? null : y,
            onChange: (A) => t(p.handle, A === null ? [] : Array.isArray(A) ? A : [A])
          }
        ),
        p.single && !g && /* @__PURE__ */ e.jsx("p", { className: "cms:text-xs cms:text-muted-foreground", children: s("One term only.") }),
        /* @__PURE__ */ e.jsx(F, { message: M })
      ] }, p.handle);
    }),
    /* @__PURE__ */ e.jsx(F, { message: d.terms })
  ] }) }) });
}
export {
  Tt as default
};
