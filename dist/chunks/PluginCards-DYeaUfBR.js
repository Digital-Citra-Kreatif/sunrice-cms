import { j as s, t as l, r as S } from "./admin-BtyOCf_G.js";
import { _ as a, u } from "./ui-BzV6lfEf.js";
function k({ note: e, redirectsUrl: r }) {
  return /* @__PURE__ */ s.jsx("div", { "aria-live": "polite", children: e !== null && /* @__PURE__ */ s.jsxs("p", { className: "cms:text-xs cms:text-muted-foreground", children: [
    e === "redirects" ? l("Once published, the old address redirects to the new one.") : l("The old address will stop working (404) unless a redirect is added."),
    e === "breaks" && r && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      " ",
      /* @__PURE__ */ s.jsx("a", { href: r, target: "_blank", rel: "noopener", className: "cms:underline cms:underline-offset-2 cms:hover:text-foreground", children: l("Add a redirect") })
    ] })
  ] }) });
}
function C({ cards: e, disabled: r, storageKey: n }) {
  return e.map((t) => /* @__PURE__ */ s.jsx(j, { card: t, disabled: r, storageKey: `${n}:${t.key}` }, t.key));
}
function j({ card: e, disabled: r, storageKey: n }) {
  const [t, d] = a.useState(e.values), [m, o] = a.useState({}), [c, f] = a.useState(!1);
  a.useEffect(() => d(e.values), [e.values]);
  const x = JSON.stringify(t) !== JSON.stringify(e.values), g = () => S.router.put(e.url, { values: t }, {
    preserveScroll: !0,
    preserveState: !0,
    // Its errors apart from the editor's own fields (which may share a name).
    errorBag: `card-${e.key}`,
    onStart: () => f(!0),
    onFinish: () => f(!1),
    onSuccess: () => o({}),
    onError: (i) => o(i)
  });
  return /* @__PURE__ */ s.jsxs(
    u.CollapsibleCard,
    {
      title: e.title,
      description: e.description ?? void 0,
      titleClassName: "cms:text-base",
      storageKey: n,
      hasErrors: !c && Object.keys(m).length > 0,
      contentClassName: "cms:flex cms:flex-col cms:gap-4 cms:text-sm",
      children: [
        /* @__PURE__ */ s.jsx("fieldset", { disabled: r || c, className: "cms:min-w-0", children: /* @__PURE__ */ s.jsx(
          u.FormSections,
          {
            bare: !0,
            sections: e.sections,
            data: t,
            errors: m,
            storageKey: n,
            onChange: (i, p) => {
              d({ ...t, [i]: p }), o((v) => {
                const h = { ...v };
                return delete h[i], h;
              });
            }
          }
        ) }),
        /* @__PURE__ */ s.jsx(u.Button, { type: "button", size: "sm", className: "cms:w-fit", disabled: r || c || !x, onClick: g, children: l("Save") })
      ]
    }
  );
}
export {
  C as P,
  k as S
};
