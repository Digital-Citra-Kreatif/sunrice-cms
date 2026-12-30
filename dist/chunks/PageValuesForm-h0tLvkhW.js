import { j as e, r as c, l as D, t as i } from "./admin-CfrNVIzi.js";
import { u as t } from "./ui-BzV6lfEf.js";
import { D as z, E as K, G as W, F, H as L, b as P, I as q, A as Q, h as X, B as Y } from "./FieldInput-DQaAyln6.js";
import { l as Z, S as ee } from "./languages-C6lzufxy.js";
import { V as se } from "./VersionConflict-Dk_9mQ8m.js";
import { s as ae, T as te, w as re } from "./seo-CHGijktE.js";
import { U as le } from "./UnsavedNote-CBDilUXi.js";
import { L as ne } from "./loader-circle-CjVcQmAV.js";
import { E as ie } from "./external-link-Mqd1ZxLN.js";
function fe(r) {
  return /* @__PURE__ */ e.jsx(oe, { ...r }, `${r.editUrl}:${JSON.stringify(r.params ?? {})}:${r.locale}:${r.version}:${JSON.stringify([r.values, r.seo])}`);
}
function oe({
  title: r,
  breadcrumbs: T,
  back: V,
  saveUrl: g,
  editUrl: k,
  params: m = {},
  viewUrl: p,
  empty: B,
  emptyAction: d = null,
  seoDescription: A,
  storageKey: j,
  menu: H,
  children: O,
  fields: f,
  locale: v,
  locales: C,
  translated: R = [],
  shared: I,
  values: x,
  seo: M,
  version: _,
  can: h,
  template: b,
  templates: N,
  templateChoices: G,
  templateHelp: J
}) {
  t.useBreadcrumbs(T);
  const u = N !== void 0, E = h.update && h.template === !0, a = c.useForm({
    locale: v,
    data: x,
    seo: M ?? {},
    version: _,
    ...u && E ? { template: b ?? "" } : {}
  }), l = a.errors, $ = (s) => {
    const o = Y(l, s);
    o.length > 0 && a.clearErrors(...o);
  }, S = C[0], n = h.update, y = () => {
    a.processing || (a.transform((s) => ({ ...s, ...m })), a.put(g, { preserveScroll: !0 }));
  }, U = () => {
    a.transform((s) => ({ ...s, ...m, version: null })), a.put(g, { preserveScroll: !0 });
  };
  t.useUnsavedChanges(a.isDirty, n ? y : void 0);
  const w = /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    O,
    /* @__PURE__ */ e.jsx(t.LanguageTabs, { value: v, languages: Z(C, R, D), onValueChange: (s) => c.router.get(k, { ...m, locale: s }) }),
    /* @__PURE__ */ e.jsxs("fieldset", { disabled: !n, className: "cms:flex cms:flex-col cms:gap-6", children: [
      /* @__PURE__ */ e.jsx(se, { message: l.version, processing: a.processing, onSaveMine: U }),
      f.length === 0 ? (
        // A card like the fields' would be, so it lines up with the cards beside it.
        /* @__PURE__ */ e.jsx(t.Card, { children: /* @__PURE__ */ e.jsxs(t.CardContent, { className: "cms:flex cms:flex-col cms:items-start cms:gap-3", children: [
          /* @__PURE__ */ e.jsx("p", { className: "cms:text-sm cms:text-muted-foreground", children: B }),
          d && /* @__PURE__ */ e.jsx(t.Button, { type: "button", variant: "outline", size: "sm", asChild: !0, children: /* @__PURE__ */ e.jsx(c.Link, { href: d.href, children: d.label }) })
        ] }) })
      ) : /* @__PURE__ */ e.jsx(t.Card, { children: /* @__PURE__ */ e.jsx(t.CardContent, { className: "cms:flex cms:flex-col cms:gap-6", children: /* @__PURE__ */ e.jsx(z.Provider, { value: S ? D(S) : null, children: /* @__PURE__ */ e.jsx(K.Provider, { value: !n, children: /* @__PURE__ */ e.jsx("div", { className: q(), children: f.filter((s) => W(s, { ...x, ...a.data.data })).map((s) => I.includes(s.handle) ? /* @__PURE__ */ e.jsx("fieldset", { disabled: !0, className: `${ee} ${L(s)}`, children: /* @__PURE__ */ e.jsx(F, { id: `data-${s.handle}`, field: s, content: !0, value: x[s.handle], errors: {}, onChange: () => {
      }, shared: !0 }) }, s.handle) : /* @__PURE__ */ e.jsx("div", { className: L(s), children: /* @__PURE__ */ e.jsx(
        F,
        {
          id: `data-${s.handle}`,
          field: s,
          content: !0,
          value: a.data.data[s.handle],
          errors: P(l, `data.${s.handle}`),
          onChange: (o) => {
            a.setData("data", { ...a.data.data, [s.handle]: o }), $(`data.${s.handle}`);
          }
        }
      ) }, s.handle)) }) }) }) }) })
    ] }),
    /* @__PURE__ */ e.jsx(t.CollapsibleCard, { title: i("SEO"), description: A, titleClassName: "cms:text-base", storageKey: j, hasErrors: X(l, "seo"), children: /* @__PURE__ */ e.jsx("fieldset", { disabled: !n, className: "cms:min-w-0", children: /* @__PURE__ */ e.jsx(Q, { bare: !0, id: "seo", fields: ae(), value: a.data.seo, errors: P(l, "seo"), onChange: (s) => {
      a.setData("seo", s), $("seo");
    } }) }) })
  ] });
  return /* @__PURE__ */ e.jsxs("form", { noValidate: !0, onSubmit: (s) => {
    s.preventDefault(), y();
  }, className: `cms:flex cms:flex-col cms:gap-6 ${u ? "" : "cms:max-w-5xl"}`, children: [
    /* @__PURE__ */ e.jsx(c.Head, { title: r }),
    /* @__PURE__ */ e.jsx(
      t.PageHeader,
      {
        title: r,
        back: V,
        menu: H,
        actions: p && /* @__PURE__ */ e.jsx(t.Button, { type: "button", variant: "ghost", asChild: !0, children: /* @__PURE__ */ e.jsxs("a", { href: p, target: "_blank", rel: "noopener noreferrer", children: [
          /* @__PURE__ */ e.jsx(ie, {}),
          " ",
          i("View")
        ] }) }),
        primary: n && /* @__PURE__ */ e.jsxs(t.Button, { type: "submit", disabled: a.processing, children: [
          a.processing && /* @__PURE__ */ e.jsx(ne, { className: "cms:animate-spin" }),
          " ",
          i("Save")
        ] }),
        children: /* @__PURE__ */ e.jsx(le, { dirty: a.isDirty })
      }
    ),
    u ? (
      // Like the entry and term editors: the page's texts, and its settings beside them.
      /* @__PURE__ */ e.jsxs("div", { className: "cms:grid cms:items-start cms:gap-6 cms:lg:grid-cols-[minmax(0,1fr)_18rem]", children: [
        /* @__PURE__ */ e.jsx("div", { className: "cms:flex cms:min-w-0 cms:flex-col cms:gap-6", children: w }),
        /* @__PURE__ */ e.jsx("aside", { className: "cms:flex cms:min-w-0 cms:flex-col cms:gap-6", children: /* @__PURE__ */ e.jsx(
          t.CollapsibleCard,
          {
            title: i("Page settings"),
            titleClassName: "cms:text-base",
            storageKey: `${j}:page-settings`,
            hasErrors: l.template !== void 0,
            contentClassName: "cms:flex cms:flex-col cms:gap-2",
            children: /* @__PURE__ */ e.jsx(
              te,
              {
                id: "template",
                value: a.data.template ?? b ?? "",
                lookup: re(N ?? null, G),
                onChange: (s) => {
                  a.setData("template", s), a.clearErrors("template");
                },
                example: "cms.landing",
                automatic: J ?? i("Automatic uses the first file that exists."),
                error: l.template,
                disabled: !E
              }
            )
          }
        ) })
      ] })
    ) : w
  ] });
}
export {
  fe as P
};
