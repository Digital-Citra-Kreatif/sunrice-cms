import { j as s } from "./admin-BXZJaTso.js";
import { u as o } from "./ui-BzV6lfEf.js";
import { E as A, B as S, D as w, F as b, G as j, b as y, H as v, I as E, S as H, J as R, z as T, K as p, h as L, L as O, N as D, P as G } from "./FieldInput-DDTvqePY.js";
import { C } from "./TermsPicker-DHgEJpvH.js";
import { F as I } from "./FieldError-JYIpyKKu.js";
const P = (m) => {
  const { hint: t, tooltip: d } = G(m);
  return t !== null || d !== null;
}, k = "cms:flex cms:flex-col cms:gap-1 cms:opacity-60";
function W({ fields: m, values: t, onChange: d, errors: l, storageKey: h, shared: r = [], sharedValues: i = {}, mainLanguage: N = null, disabled: x = !1, changed: f = [] }) {
  const u = [], $ = { ...i, ...t };
  for (const a of m.filter((n) => A(n, $))) {
    const n = u[u.length - 1];
    a.type === "group" ? u.push(a) : Array.isArray(n) ? n.push(a) : u.push([a]);
  }
  return u.length === 0 ? null : /* @__PURE__ */ s.jsx(S.Provider, { value: N, children: /* @__PURE__ */ s.jsx(w.Provider, { value: x, children: /* @__PURE__ */ s.jsx(o.CollapsibleCardGroup, { className: "cms:gap-6", children: /* @__PURE__ */ s.jsx("div", { className: v("cms:gap-6"), children: u.map((a) => {
    if (Array.isArray(a))
      return /* @__PURE__ */ s.jsx(o.Card, { className: "cms:col-span-12 cms:min-w-0", children: /* @__PURE__ */ s.jsx(o.CardContent, { children: /* @__PURE__ */ s.jsx("fieldset", { disabled: x, className: "cms:min-w-0", children: /* @__PURE__ */ s.jsx("div", { className: v(), children: a.map((e) => r.includes(e.handle) ? /* @__PURE__ */ s.jsx("fieldset", { disabled: !0, className: `${k} ${j(e)}`, children: /* @__PURE__ */ s.jsx(b, { id: `data-${e.handle}`, field: e, content: !0, value: i[e.handle], errors: {}, onChange: () => {
      }, shared: !0 }) }, e.handle) : /* @__PURE__ */ s.jsx("div", { className: j(e), children: /* @__PURE__ */ s.jsx(
        b,
        {
          id: `data-${e.handle}`,
          field: e,
          content: !0,
          value: t[e.handle],
          errors: y(l, `data.${e.handle}`),
          onChange: (F) => d(e.handle, F),
          marker: f.includes(e.handle) ? /* @__PURE__ */ s.jsx(C, {}) : null
        }
      ) }, e.handle)) }) }) }) }, `fields-${a[0]?.handle ?? ""}`);
    const n = r.includes(a.handle), c = (n ? i : t)[a.handle], g = y(l, `data.${a.handle}`);
    return /* @__PURE__ */ s.jsx(
      o.CollapsibleCard,
      {
        className: j(a),
        summary: o.cardSummary(D(a.fields ?? [], c)) || void 0,
        title: f.includes(a.handle) ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
          p(a),
          /* @__PURE__ */ s.jsx(C, {})
        ] }) : p(a),
        titleClassName: "cms:text-base",
        headerAction: P(a) ? /* @__PURE__ */ s.jsx(O, { field: a, id: `data-${a.handle}`, label: p(a), maxWidth: "cms:max-w-40 cms:sm:max-w-64" }) : void 0,
        storageKey: `${h}:${a.handle}`,
        hasErrors: !n && L(l, `data.${a.handle}`),
        children: /* @__PURE__ */ s.jsxs("fieldset", { disabled: n || x, role: "group", "aria-label": p(a), className: `cms:flex cms:flex-col cms:gap-2 ${n ? "cms:opacity-60" : ""}`, children: [
          /* @__PURE__ */ s.jsx(E, { text: a.instructions, className: "cms:-mt-1 cms:mb-2" }),
          n && /* @__PURE__ */ s.jsx(H, { className: "cms:-mt-1 cms:mb-2" }),
          /* @__PURE__ */ s.jsx(R, { shared: n, disabled: x, children: /* @__PURE__ */ s.jsx(
            T,
            {
              bare: !0,
              fields: a.fields ?? [],
              id: `data-${a.handle}`,
              content: !0,
              errors: n ? {} : g,
              value: c && typeof c == "object" && !Array.isArray(c) ? c : {},
              onChange: (e) => d(a.handle, e)
            }
          ) }),
          /* @__PURE__ */ s.jsx(I, { message: n ? void 0 : g[""] })
        ] })
      },
      a.handle
    );
  }) }) }) }) });
}
function _(m, t, d) {
  return m.map((l, h) => ({
    code: l,
    name: d(l),
    main: h === 0,
    missing: t !== null && !t.includes(l)
  }));
}
function q(m, t, d, l, h) {
  return m.filter((r) => r.status !== null || t).map((r) => {
    const i = { code: r.code, name: r.name ?? h(r.code), main: r.main };
    return r.status === null ? { ...i, missing: !0 } : r.outdated ? { ...i, status: { tone: "warning", label: d("Outdated: the main language changed since") }, description: l(r.status) } : r.status === "published" ? { ...i, status: { tone: "success", label: l(r.status) } } : { ...i, description: l(r.status) };
  });
}
export {
  W as F,
  k as S,
  q as e,
  _ as l
};
