import { j as a, a as u, t as l, r as f, l as m } from "./admin-CTGYU8bD.js";
import { u as n } from "./ui-BzV6lfEf.js";
import { l as D, F as E } from "./languages-AsTsM2H3.js";
import { V as K } from "./VersionConflict-BImnDt8Q.js";
import { B as V } from "./FieldInput-CHPfqp3X.js";
import { U as $ } from "./UnsavedNote-CbGGjiOJ.js";
import { L as B } from "./loader-circle-CjVcQmAV.js";
import { S as C } from "./settings-2-B2-hLaF4.js";
import { L as O } from "./layout-template-Btp-VVsS.js";
function z(t) {
  return /* @__PURE__ */ a.jsx(U, { ...t }, `${t.locale}:${t.version}:${JSON.stringify(t.values)}`);
}
function U({ set: t, fields: b, locale: c, locales: h, shared: S, values: v, version: x, can: j, settings: y = null, blueprint: k = null }) {
  const g = u(`cms/globals/${t.handle}/values`);
  n.useBreadcrumbs([{ label: l("Globals"), href: u("cms/globals") }, { label: t.title }]);
  const e = f.useForm({ locale: c, data: v, version: x }), p = e.errors, w = (s) => {
    const r = V(p, s);
    r.length > 0 && e.clearErrors(...r);
  }, i = h[0], o = n.useEditLock({
    type: "cms.global",
    id: t.id,
    locale: c,
    enabled: j.update,
    noun: l("global set"),
    leaveTo: u("cms/globals"),
    getUnsaved: () => e.isDirty ? { data: e.data.data } : null
  }), d = j.update && !o.readOnly, N = () => e.processing || e.put(g, { preserveScroll: !0 }), L = () => {
    e.transform((s) => ({ ...s, version: null })), e.put(g, { preserveScroll: !0 });
  }, T = async (s) => {
    const r = await o.loadKept(s);
    r.data && typeof r.data == "object" && e.setData("data", r.data);
  };
  return n.useUnsavedChanges(e.isDirty && !o.takenOver, d ? N : void 0), /* @__PURE__ */ a.jsxs("form", { noValidate: !0, onSubmit: (s) => {
    s.preventDefault(), N();
  }, className: "cms:flex cms:max-w-5xl cms:flex-col cms:gap-6", children: [
    /* @__PURE__ */ a.jsx(f.Head, { title: t.title }),
    o.dialogs,
    /* @__PURE__ */ a.jsx(
      n.PageHeader,
      {
        title: t.title,
        menu: [
          ...y ? [{ label: l("Settings"), href: y, icon: /* @__PURE__ */ a.jsx(C, {}) }] : [],
          ...k ? [{ label: l("Edit blueprint"), href: k, icon: /* @__PURE__ */ a.jsx(O, {}) }] : []
        ],
        back: { href: u("cms/globals"), label: l("Back to globals") },
        primary: d && /* @__PURE__ */ a.jsxs(n.Button, { type: "submit", disabled: e.processing, children: [
          e.processing && /* @__PURE__ */ a.jsx(B, { className: "cms:animate-spin" }),
          " ",
          l("Save")
        ] }),
        children: /* @__PURE__ */ a.jsx($, { dirty: e.isDirty })
      }
    ),
    /* @__PURE__ */ a.jsx(n.LanguageTabs, { value: c, languages: D(h, null, m), onValueChange: (s) => f.router.get(g, { locale: s }) }),
    b.length === 0 ? /* @__PURE__ */ a.jsx("p", { className: "cms:text-muted-foreground", children: l("This global set has no fields: choose a blueprint for it in its Settings.") }) : /* @__PURE__ */ a.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-4", children: [
      /* @__PURE__ */ a.jsx(n.ViewingNotice, { by: o.viewingBy, onTakeOver: o.requestTakeOver }),
      i && c !== i && /* @__PURE__ */ a.jsx("p", { className: "cms:rounded-lg cms:border cms:bg-muted/40 cms:p-3 cms:text-sm cms:text-muted-foreground", role: "note", children: x === null ? l("Not saved in :language yet: these are the :main values, which the site shows meanwhile. Translate them, then save.", { language: m(c), main: m(i) }) : l("A field left empty shows the :main value on the site.", { main: m(i) }) }),
      /* @__PURE__ */ a.jsx(K, { message: p.version, processing: e.processing, onSaveMine: L }),
      /* @__PURE__ */ a.jsx(n.KeptEditsNotice, { kept: o.kept, disabled: !d, onLoad: (s) => {
        T(s);
      }, onDiscard: (s) => {
        o.discardKept(s);
      } }),
      /* @__PURE__ */ a.jsx(
        E,
        {
          disabled: !d,
          fields: b,
          values: e.data.data,
          errors: p,
          storageKey: `cms:global:${t.handle}`,
          shared: S,
          sharedValues: v,
          mainLanguage: i ? m(i) : null,
          onChange: (s, r) => {
            e.setData("data", { ...e.data.data, [s]: r }), w(`data.${s}`);
          }
        }
      )
    ] })
  ] });
}
export {
  z as default
};
