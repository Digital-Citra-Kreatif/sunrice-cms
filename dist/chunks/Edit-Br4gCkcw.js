import { j as e, r as h, a as S, t as r, l as f, g as q } from "./admin-B6ABzDjB.js";
import { u as l } from "./ui-BzV6lfEf.js";
import { F as v } from "./FieldError-CGLDRjjp.js";
import { S as H, P as M } from "./PluginCards-Cs8dNIss.js";
import { A as G, b as J, h as R, B as z } from "./FieldInput-CYvuzGiF.js";
import { l as Q, F as W } from "./languages-DaBYdnvm.js";
import { s as X, T as Y, w as Z } from "./seo-CV_fpdy4.js";
import { T as ee } from "./TermsPicker-CpV1DsPC.js";
import { V as se } from "./VersionConflict-CI6lVE4n.js";
import { U as ae } from "./UnsavedNote-B_6wctwk.js";
import { L as te } from "./loader-circle-CjVcQmAV.js";
import { E as le } from "./external-link-Mqd1ZxLN.js";
import { L as re } from "./layout-template-Btp-VVsS.js";
const b = "__top";
function be(n) {
  return /* @__PURE__ */ e.jsx(ie, { ...n }, `${n.term?.id ?? "new"}:${n.locale}:${n.version}:${JSON.stringify([n.values, n.seo, n.term?.template, n.parentId])}`);
}
function ie({ taxonomy: n, term: t, parentId: k = null, terms: N = [], translated: C, fields: _, locale: c, locales: x, shared: L, sharedValues: E, values: D, seo: F, version: K, usedBy: y = [], redirectsUrl: P = null, blueprint: w = null, templates: V = null, templateChoices: I, cards: O = [] }) {
  const { cmsEditor: U } = h.usePage().props, u = S(`cms/taxonomies/${n.handle}/terms`), j = t ? S(`cms/terms/${t.id}/content`) : u, T = t ? t.title : r("New term");
  l.useBreadcrumbs([{ label: n.title, href: `${u}?locale=${c}` }, { label: T }]);
  const a = h.useForm({
    locale: c,
    title: t?.ownTitle ?? "",
    slug: t?.slug ?? "",
    parent_id: k,
    data: D,
    seo: F ?? {},
    template: t?.template ?? "",
    version: K
  }), d = a.errors, g = (s) => {
    const i = z(d, s);
    i.length > 0 && a.clearErrors(...i);
  }, $ = () => a.processing || (t ? a.put(j, { preserveScroll: !0 }) : a.post(j)), A = () => {
    a.transform((s) => ({ ...s, version: null })), a.put(j, { preserveScroll: !0 });
  }, o = l.useEditLock({
    type: "cms.term",
    id: t?.id,
    locale: c,
    enabled: t !== null && C,
    noun: r("term"),
    leaveTo: `${u}?locale=${c}`,
    getUnsaved: () => a.isDirty ? { data: a.data.data, seo: a.data.seo, template: a.data.template } : null
  }), m = !o.readOnly, B = async (s) => {
    const i = await o.loadKept(s);
    a.setData((p) => ({
      ...p,
      data: i.data && typeof i.data == "object" ? i.data : p.data,
      seo: i.seo && typeof i.seo == "object" ? i.seo : p.seo,
      template: typeof i.template == "string" ? i.template : p.template
    }));
  };
  return l.useUnsavedChanges(a.isDirty && !o.takenOver, m ? $ : void 0), /* @__PURE__ */ e.jsxs("form", { noValidate: !0, onSubmit: (s) => {
    s.preventDefault(), $();
  }, className: "cms:flex cms:flex-col cms:gap-6", children: [
    /* @__PURE__ */ e.jsx(h.Head, { title: t ? t.title : r("New term · :taxonomy", { taxonomy: n.title }) }),
    o.dialogs,
    /* @__PURE__ */ e.jsx(
      l.PageHeader,
      {
        title: T,
        back: { href: `${u}?locale=${c}`, label: r("Back to :title", { title: n.title }) },
        menu: w ? [{ label: r("Edit blueprint"), href: w, icon: /* @__PURE__ */ e.jsx(re, {}) }] : [],
        actions: t?.url && /* @__PURE__ */ e.jsx(l.Button, { type: "button", variant: "ghost", asChild: !0, children: /* @__PURE__ */ e.jsxs("a", { href: t.url, target: "_blank", rel: "noopener noreferrer", children: [
          /* @__PURE__ */ e.jsx(le, {}),
          " ",
          r("View page")
        ] }) }),
        primary: m && /* @__PURE__ */ e.jsxs(l.Button, { type: "submit", disabled: a.processing, children: [
          a.processing && /* @__PURE__ */ e.jsx(te, { className: "cms:animate-spin" }),
          " ",
          t ? r("Save") : r("Create term")
        ] }),
        children: /* @__PURE__ */ e.jsx(ae, { dirty: a.isDirty })
      }
    ),
    /* @__PURE__ */ e.jsxs("div", { className: "cms:grid cms:items-start cms:gap-6 cms:lg:grid-cols-[minmax(0,1fr)_18rem]", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:min-w-0 cms:flex-col cms:gap-6", children: [
        /* @__PURE__ */ e.jsx(
          l.LanguageTabs,
          {
            value: c,
            languages: Q(x, t ? t.translatedIn ?? null : [c], f),
            onValueChange: (s) => h.router.get(t ? `${u}/${t.id}/edit` : `${u}/create`, { locale: s, ...t === null && a.data.parent_id !== null ? { parent: a.data.parent_id } : {} })
          }
        ),
        /* @__PURE__ */ e.jsx(l.ViewingNotice, { by: o.viewingBy, onTakeOver: o.requestTakeOver }),
        t === null && x.length > 1 && /* @__PURE__ */ e.jsx("p", { className: "cms:text-sm cms:text-muted-foreground", children: r("In :language. Translate it here afterwards: switch the language and give it a title there.", { language: f(c) }) }),
        !C && /* @__PURE__ */ e.jsx("p", { className: "cms:rounded-lg cms:border cms:bg-muted/40 cms:p-3 cms:text-sm cms:text-muted-foreground", role: "note", children: r("Not in :language yet: the site shows the :main term meanwhile. Give it a title in :language and save to add it.", { language: f(c), main: f(x[0] ?? "en") }) }),
        /* @__PURE__ */ e.jsx(l.Card, { children: /* @__PURE__ */ e.jsx(l.CardContent, { children: /* @__PURE__ */ e.jsxs("fieldset", { disabled: !m, className: "cms:grid cms:min-w-0 cms:gap-4 cms:sm:grid-cols-2", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
            /* @__PURE__ */ e.jsxs(l.Label, { htmlFor: "term-title", children: [
              r("Title"),
              /* @__PURE__ */ e.jsx("span", { className: "cms:text-destructive", "aria-hidden": !0, children: "*" })
            ] }),
            /* @__PURE__ */ e.jsx(
              l.Input,
              {
                id: "term-title",
                dir: "auto",
                value: a.data.title,
                required: !0,
                autoFocus: t === null,
                placeholder: t?.mainTitle ?? "",
                maxLength: 255,
                "aria-invalid": d.title !== void 0,
                "aria-describedby": d.title ? "term-title-error" : void 0,
                onChange: (s) => {
                  a.setData("title", s.target.value), g("title");
                }
              }
            ),
            /* @__PURE__ */ e.jsx(v, { id: "term-title-error", message: d.title })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
            /* @__PURE__ */ e.jsx(l.Label, { htmlFor: "term-slug", children: r("Slug") }),
            /* @__PURE__ */ e.jsx(
              l.Input,
              {
                id: "term-slug",
                className: "cms:font-mono",
                value: a.data.slug,
                placeholder: r("Made from the title"),
                maxLength: 200,
                "aria-invalid": d.slug !== void 0,
                "aria-describedby": d.slug ? "term-slug-error" : void 0,
                onChange: (s) => {
                  a.setData("slug", s.target.value), g("slug");
                }
              }
            ),
            /* @__PURE__ */ e.jsx(H, { note: q(t?.hasPage ? t.slug : null, a.data.slug, !1), redirectsUrl: P }),
            /* @__PURE__ */ e.jsx(v, { id: "term-slug-error", message: d.slug })
          ] }),
          n.hierarchical && /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2 cms:sm:col-span-2", children: [
            /* @__PURE__ */ e.jsx(l.Label, { htmlFor: "term-parent", children: r("Under") }),
            N === null ? /* @__PURE__ */ e.jsx("div", { className: "cms:sm:w-1/2", children: /* @__PURE__ */ e.jsx(
              ee,
              {
                id: "term-parent",
                taxonomy: n.handle,
                multiple: !1,
                max: null,
                required: !1,
                invalid: d.parent_id !== void 0,
                placeholder: r("Top level"),
                except: t?.id ?? null,
                value: a.data.parent_id,
                onChange: (s) => {
                  a.setData("parent_id", typeof s == "number" ? s : null), g("parent_id");
                }
              }
            ) }) : /* @__PURE__ */ e.jsxs(
              l.Select,
              {
                value: a.data.parent_id === null ? b : String(a.data.parent_id),
                onValueChange: (s) => {
                  a.setData("parent_id", s === b ? null : Number(s)), g("parent_id");
                },
                children: [
                  /* @__PURE__ */ e.jsx(l.SelectTrigger, { id: "term-parent", className: "cms:sm:w-1/2", "aria-invalid": d.parent_id !== void 0, children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
                  /* @__PURE__ */ e.jsxs(l.SelectContent, { children: [
                    /* @__PURE__ */ e.jsx(l.SelectItem, { value: b, children: r("Top level") }),
                    N.map((s) => /* @__PURE__ */ e.jsxs(l.SelectItem, { value: String(s.id), children: [
                      "— ".repeat(s.depth),
                      s.title
                    ] }, s.id))
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsx(v, { message: d.parent_id })
          ] })
        ] }) }) }),
        /* @__PURE__ */ e.jsx(l.KeptEditsNotice, { kept: o.kept, disabled: !m, onLoad: (s) => {
          B(s);
        }, onDiscard: (s) => {
          o.discardKept(s);
        } }),
        /* @__PURE__ */ e.jsx(se, { message: d.version, processing: a.processing, onSaveMine: A }),
        /* @__PURE__ */ e.jsx(
          W,
          {
            disabled: !m,
            fields: _,
            values: a.data.data,
            errors: d,
            storageKey: `cms:term:${n.handle}`,
            shared: L,
            sharedValues: E,
            mainLanguage: x[0] ? f(x[0]) : null,
            onChange: (s, i) => {
              a.setData("data", { ...a.data.data, [s]: i }), g(`data.${s}`);
            }
          }
        ),
        /* @__PURE__ */ e.jsx(l.CollapsibleCard, { title: r("SEO"), description: r("How this term's page appears in search results and shared links."), titleClassName: "cms:text-base", storageKey: "cms:term:seo", hasErrors: R(d, "seo"), children: /* @__PURE__ */ e.jsx("fieldset", { disabled: !m, className: "cms:min-w-0", children: /* @__PURE__ */ e.jsx(G, { bare: !0, id: "seo", fields: X(), value: a.data.seo, errors: J(d, "seo"), onChange: (s) => {
          a.setData("seo", s), g("seo");
        } }) }) })
      ] }),
      /* @__PURE__ */ e.jsxs("aside", { className: "cms:flex cms:min-w-0 cms:flex-col cms:gap-6", children: [
        U?.term?.map((s) => /* @__PURE__ */ e.jsx(
          l.CollapsibleCard,
          {
            title: s.title,
            description: s.description,
            titleClassName: "cms:text-base",
            contentClassName: "cms:grid cms:gap-3 cms:text-sm",
            children: s.items.map((i, p) => /* @__PURE__ */ e.jsxs("div", { className: "cms:grid cms:gap-0.5", children: [
              i.href ? /* @__PURE__ */ e.jsx(h.Link, { className: "cms:font-medium cms:underline cms:underline-offset-2", href: i.href, children: i.label }) : /* @__PURE__ */ e.jsx("span", { children: i.label }),
              i.detail && /* @__PURE__ */ e.jsx("span", { className: "cms:text-xs cms:text-muted-foreground", children: i.detail })
            ] }, p))
          },
          s.title
        )),
        /* @__PURE__ */ e.jsx(
          l.CollapsibleCard,
          {
            title: r("Page settings"),
            titleClassName: "cms:text-base",
            storageKey: "cms:term:page-settings",
            hasErrors: d.template !== void 0,
            contentClassName: "cms:flex cms:flex-col cms:gap-2",
            children: /* @__PURE__ */ e.jsx("fieldset", { disabled: !m, className: "cms:flex cms:min-w-0 cms:flex-col cms:gap-2", children: /* @__PURE__ */ e.jsx(
              Y,
              {
                id: "template",
                value: a.data.template,
                onChange: (s) => a.setData("template", s),
                lookup: Z(V, I),
                example: `cms.${n.handle}-special`,
                automatic: r("Automatic uses the taxonomy's template."),
                error: d.template,
                disabled: !m
              }
            ) })
          }
        ),
        t && /* @__PURE__ */ e.jsx(M, { cards: O, disabled: !m, storageKey: "cms:term:card" }),
        t && /* @__PURE__ */ e.jsxs(l.CollapsibleCard, { title: r("Used by"), titleClassName: "cms:text-base", storageKey: "cms:term:used-by", contentClassName: "cms:flex cms:flex-col cms:gap-1 cms:text-sm", children: [
          y.length === 0 && /* @__PURE__ */ e.jsx("p", { className: "cms:text-muted-foreground", children: r("No content links here through its fields.") }),
          y.map((s) => /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:items-baseline cms:gap-2", children: [
            s.url ? /* @__PURE__ */ e.jsx("a", { href: s.url, className: "cms:truncate cms:underline-offset-4 cms:hover:underline", children: s.label }) : /* @__PURE__ */ e.jsx("span", { className: "cms:truncate", children: s.label }),
            /* @__PURE__ */ e.jsx("span", { className: "cms:text-xs cms:text-muted-foreground", title: s.field, children: s.fieldLabel ?? s.field })
          ] }, `${s.label}:${s.field}`))
        ] })
      ] })
    ] })
  ] });
}
export {
  be as default
};
