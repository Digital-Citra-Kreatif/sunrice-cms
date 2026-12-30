const g = globalThis.Sunrice;
if (!g) throw new Error("[sunrice] This bundle needs the Sunrice admin panel (window.Sunrice is missing).");
const C = g.modules["react/jsx-runtime"], p = globalThis.Sunrice;
if (!p) throw new Error("[sunrice] This bundle needs the Sunrice admin panel (window.Sunrice is missing).");
const b = p.modules["@inertiajs/react"], d = 3;
function c() {
  const e = globalThis.Sunrice;
  if (!e)
    throw new Error("[sunrice] This script runs outside the Sunrice admin panel (window.Sunrice is missing).");
  return e;
}
function S(e) {
  const n = c();
  if (n.version !== d)
    throw new Error(`[sunrice] This plugin was built for admin runtime ${d}, but the panel runs ${n.version}. Rebuild it with a matching @imajiner/admin-sdk.`);
  for (const [t, s] of Object.entries(e.pages ?? {}))
    n.registerPage(t, s);
  for (const [t, s] of Object.entries(e.lazyPages ?? {}))
    n.registerPageLoader(t, s);
}
function a(e, n = {}) {
  return c().t(e, n);
}
function x(e = "") {
  return c().adminUrl(e);
}
function $(e) {
  return { draft: a("Draft"), scheduled: a("Scheduled"), published: a("Live") }[e];
}
function P(e, n = /* @__PURE__ */ new Date()) {
  const t = e ? new Date(e) : null;
  if (t && !Number.isNaN(t.getTime()) && t > n) return t;
  const s = new Date(n);
  return s.setDate(s.getDate() + 1), s.setMinutes(0, 0, 0), s;
}
function j(e) {
  const n = (t) => String(t).padStart(2, "0");
  return `${e.getFullYear()}-${n(e.getMonth() + 1)}-${n(e.getDate())}T${n(e.getHours())}:${n(e.getMinutes())}`;
}
function F(e, n, t, s = Date.now()) {
  const i = n === "" ? null : new Date(n);
  if (i === null || Number.isNaN(i.getTime())) return { action: "now", at: null };
  const r = (w) => Math.floor(w / 6e4), l = t ? new Date(t).getTime() : null;
  if (l !== null && r(l) === r(i.getTime()) && (e !== "draft" || i.getTime() <= s)) return { action: "now", at: null };
  const m = i.toISOString();
  return i.getTime() > s ? { action: "schedule", at: m } : { action: e === "draft" ? "backdate" : "redate", at: m };
}
let u = {};
function E(e) {
  u = e ?? {};
}
function L(e, n) {
  if (n === void 0 && u[e]) return u[e];
  try {
    return new Intl.DisplayNames(n ? [n] : void 0, { type: "language" }).of(e.replace("_", "-")) ?? e;
  } catch {
    return e;
  }
}
function f(e) {
  return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function M(e, n, t, s) {
  const i = f(n), r = e === i || e.startsWith(`${i}-`) && /^\d+$/.test(e.slice(i.length + 1));
  return s && i !== "" && r ? f(t) : e;
}
function O(e, n, t) {
  return !e || n.trim() === "" || n.trim() === e ? null : t ? "redirects" : "breaks";
}
function U(e) {
  return e.trashed ? "trashed" : e.status === "draft" ? e.everPublished ? "offline" : "draft" : e.status === "scheduled" ? e.hasUnpublishedChanges ? "scheduled-changes" : "scheduled" : e.hasUnpublishedChanges ? "live-changes" : "live";
}
function T(e) {
  return e === "live-changes" || e === "scheduled-changes";
}
function z(e, n) {
  const t = T(e);
  return {
    viewLive: n.liveUrl && (e === "live" || e === "live-changes"),
    compare: t,
    preview: n.pages && e !== "trashed" && e !== "live",
    discard: t && n.canUpdate
  };
}
function k(e) {
  return e.status !== "draft" && e.changes === !0;
}
const o = /* @__PURE__ */ new Map();
function v(e, n) {
  o.has(e) && console.warn(`[sunrice] The field input "${e}" was registered twice; the second registration wins.`), o.set(e, n);
}
function R(e) {
  return o.get(e);
}
function D() {
  const e = globalThis, n = { version: 1, registerFieldInput: v };
  e.SunriceCms = n;
  const t = e.SunriceCmsQueue ?? [], s = (i) => {
    try {
      i(n);
    } catch (r) {
      console.error("[sunrice] A queued SunriceCms call failed.", r);
    }
  };
  t.splice(0).forEach(s), t.push = (...i) => (i.forEach(s), 0), e.SunriceCmsQueue = t;
}
D();
function I(e) {
  return function(t) {
    const s = b.usePage().props.cms;
    return E(s?.locales), /* @__PURE__ */ C.jsx(e, { ...t });
  };
}
const h = () => (__sunricePreload(["./ui-BzV6lfEf.js","./triangle-alert-CDOdGjCe.js","./FieldInput-DQaAyln6.js","./EntriesPicker-DxL2AKFI.js","./TermsPicker-DUEWM-uO.js","./check-Cvm5ZpBE.js","./search-Dj4j-7U0.js","./FieldError-CfOzM9I0.js","./plus-Cn7AaagX.js","./trash-Djw7mwln.js","./link-2-HefnCw8K.js","./tags-RK9FkZvx.js","./copy-D11fpdhs.js","./loader-circle-CjVcQmAV.js"]), import("./Edit-BrWscJWz.js")), N = {
  "Cms/Blueprints/Index": () => (__sunricePreload(["./FieldError-CfOzM9I0.js","./StructureList-nNjGmLjV.js","./ui-BzV6lfEf.js","./plus-Cn7AaagX.js","./ellipsis-BA6pVhi_.js","./pencil-BROVvpkc.js","./trash-Djw7mwln.js"]), import("./Index-C7egL9E4.js")),
  "Cms/Blueprints/Edit": h,
  "Cms/Fieldsets/Index": () => (__sunricePreload(["./FieldError-CfOzM9I0.js","./StructureList-nNjGmLjV.js","./ui-BzV6lfEf.js","./plus-Cn7AaagX.js","./ellipsis-BA6pVhi_.js","./pencil-BROVvpkc.js","./trash-Djw7mwln.js"]), import("./Index-Di1bdUs2.js")),
  // A fieldset is edited like a blueprint.
  "Cms/Fieldsets/Edit": h,
  "Cms/Entries/Index": () => (__sunricePreload(["./ui-BzV6lfEf.js","./TermsPicker-DUEWM-uO.js","./check-Cvm5ZpBE.js","./search-Dj4j-7U0.js","./ellipsis-BA6pVhi_.js","./tree-BdgFD7PS.js","./download-O5RUS1Kt.js","./plus-Cn7AaagX.js","./trash-Djw7mwln.js","./rotate-ccw-BxpZ9siY.js"]), import("./Index-BwjRm96E.js")),
  "Cms/Entries/Edit": () => (__sunricePreload(["./ui-BzV6lfEf.js","./seo-CHGijktE.js","./FieldError-CfOzM9I0.js","./TermsPicker-DUEWM-uO.js","./check-Cvm5ZpBE.js","./search-Dj4j-7U0.js","./EntriesPicker-DxL2AKFI.js","./undo-2-B1yF9-es.js","./languages-C6lzufxy.js","./FieldInput-DQaAyln6.js","./plus-Cn7AaagX.js","./trash-Djw7mwln.js","./PluginCards-CNaNdVVs.js","./rotate-ccw-BxpZ9siY.js","./link-2-HefnCw8K.js","./copy-D11fpdhs.js","./layout-template-Btp-VVsS.js","./loader-circle-CjVcQmAV.js","./external-link-Mqd1ZxLN.js"]), import("./Edit-Bry9GDe0.js")),
  "Cms/Listing/Edit": () => (__sunricePreload(["./PageValuesForm-h0tLvkhW.js","./ui-BzV6lfEf.js","./FieldInput-DQaAyln6.js","./EntriesPicker-DxL2AKFI.js","./TermsPicker-DUEWM-uO.js","./check-Cvm5ZpBE.js","./search-Dj4j-7U0.js","./FieldError-CfOzM9I0.js","./plus-Cn7AaagX.js","./trash-Djw7mwln.js","./languages-C6lzufxy.js","./VersionConflict-Dk_9mQ8m.js","./seo-CHGijktE.js","./UnsavedNote-CBDilUXi.js","./loader-circle-CjVcQmAV.js","./external-link-Mqd1ZxLN.js","./settings-2-B2-hLaF4.js","./layout-template-Btp-VVsS.js"]), import("./Edit-xtu7NHFU.js")),
  "Cms/Terms/Index": () => (__sunricePreload(["./ui-BzV6lfEf.js","./tree-BdgFD7PS.js","./settings-2-B2-hLaF4.js","./layout-template-Btp-VVsS.js","./plus-Cn7AaagX.js","./search-Dj4j-7U0.js","./trash-Djw7mwln.js","./external-link-Mqd1ZxLN.js","./rotate-ccw-BxpZ9siY.js","./ellipsis-BA6pVhi_.js","./pencil-BROVvpkc.js"]), import("./Index-aYR88n4d.js")),
  "Cms/TaxonomyIndex/Edit": () => (__sunricePreload(["./ui-BzV6lfEf.js","./PageValuesForm-h0tLvkhW.js","./FieldInput-DQaAyln6.js","./EntriesPicker-DxL2AKFI.js","./TermsPicker-DUEWM-uO.js","./check-Cvm5ZpBE.js","./search-Dj4j-7U0.js","./FieldError-CfOzM9I0.js","./plus-Cn7AaagX.js","./trash-Djw7mwln.js","./languages-C6lzufxy.js","./VersionConflict-Dk_9mQ8m.js","./seo-CHGijktE.js","./UnsavedNote-CBDilUXi.js","./loader-circle-CjVcQmAV.js","./external-link-Mqd1ZxLN.js","./settings-2-B2-hLaF4.js","./layout-template-Btp-VVsS.js"]), import("./Edit-Zo9lWyam.js")),
  "Cms/Translations/Edit": () => (__sunricePreload(["./ui-BzV6lfEf.js","./FieldError-CfOzM9I0.js","./UnsavedNote-CBDilUXi.js","./loader-circle-CjVcQmAV.js","./external-link-Mqd1ZxLN.js"]), import("./Edit-gfafHoXh.js")),
  "Cms/Terms/Edit": () => (__sunricePreload(["./ui-BzV6lfEf.js","./FieldError-CfOzM9I0.js","./PluginCards-CNaNdVVs.js","./FieldInput-DQaAyln6.js","./EntriesPicker-DxL2AKFI.js","./TermsPicker-DUEWM-uO.js","./check-Cvm5ZpBE.js","./search-Dj4j-7U0.js","./plus-Cn7AaagX.js","./trash-Djw7mwln.js","./languages-C6lzufxy.js","./seo-CHGijktE.js","./VersionConflict-Dk_9mQ8m.js","./UnsavedNote-CBDilUXi.js","./loader-circle-CjVcQmAV.js","./external-link-Mqd1ZxLN.js","./layout-template-Btp-VVsS.js"]), import("./Edit-D-WctHYM.js")),
  "Cms/Globals/Edit": () => (__sunricePreload(["./ui-BzV6lfEf.js","./languages-C6lzufxy.js","./FieldInput-DQaAyln6.js","./EntriesPicker-DxL2AKFI.js","./TermsPicker-DUEWM-uO.js","./check-Cvm5ZpBE.js","./search-Dj4j-7U0.js","./FieldError-CfOzM9I0.js","./plus-Cn7AaagX.js","./trash-Djw7mwln.js","./VersionConflict-Dk_9mQ8m.js","./UnsavedNote-CBDilUXi.js","./loader-circle-CjVcQmAV.js","./settings-2-B2-hLaF4.js","./layout-template-Btp-VVsS.js"]), import("./Edit-B3ClCEw2.js")),
  "Cms/Menus/Edit": () => (__sunricePreload(["./ui-BzV6lfEf.js","./EntriesPicker-DxL2AKFI.js","./TermsPicker-DUEWM-uO.js","./check-Cvm5ZpBE.js","./search-Dj4j-7U0.js","./FieldError-CfOzM9I0.js","./VersionConflict-Dk_9mQ8m.js","./tree-BdgFD7PS.js","./UnsavedNote-CBDilUXi.js","./loader-circle-CjVcQmAV.js","./plus-Cn7AaagX.js","./tags-RK9FkZvx.js","./link-2-HefnCw8K.js","./settings-2-B2-hLaF4.js","./pencil-BROVvpkc.js","./trash-Djw7mwln.js"]), import("./Edit-BHUUKZQH.js")),
  "Cms/Comments/Index": () => (__sunricePreload(["./ui-BzV6lfEf.js","./FieldError-CfOzM9I0.js","./check-Cvm5ZpBE.js","./undo-2-B1yF9-es.js","./trash-Djw7mwln.js","./rotate-ccw-BxpZ9siY.js","./external-link-Mqd1ZxLN.js","./pencil-BROVvpkc.js"]), import("./Index-Bn7jYBdf.js")),
  "Cms/Seo/Edit": () => (__sunricePreload(["./ui-BzV6lfEf.js","./FieldError-CfOzM9I0.js","./triangle-alert-CDOdGjCe.js"]), import("./Edit-F-ob6KbZ.js")),
  "Cms/Submissions/Index": () => (__sunricePreload(["./ui-BzV6lfEf.js","./plus-Cn7AaagX.js","./download-O5RUS1Kt.js","./layout-template-Btp-VVsS.js","./trash-Djw7mwln.js"]), import("./Index-BmcLgWvh.js"))
};
S({
  lazyPages: Object.fromEntries(Object.entries(N).map(([e, n]) => [
    e,
    async () => I((await n()).default)
  ]))
});
export {
  x as a,
  j as b,
  z as c,
  F as d,
  U as e,
  M as f,
  O as g,
  P as h,
  T as i,
  C as j,
  R as k,
  L as l,
  k as m,
  b as r,
  $ as s,
  a as t
};

function __sunricePreload(files) {
    if (typeof document === 'undefined') return;
    for (const file of files) {
        const href = new URL(file, import.meta.url).href;
        if (document.querySelector('link[rel="modulepreload"][href="' + CSS.escape(href) + '"]')) continue;
        const link = document.createElement('link');
        link.rel = 'modulepreload';
        link.href = href;
        document.head.appendChild(link);
    }
}
