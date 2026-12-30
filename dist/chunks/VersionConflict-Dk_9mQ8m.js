import { t as s, j as e, r as l } from "./admin-CfrNVIzi.js";
import { u as r } from "./ui-BzV6lfEf.js";
function f({ message: t, processing: n, onSaveMine: c, onLoadTheirs: a }) {
  const [o, m] = r.useConfirm();
  if (!t) return null;
  const i = s("Save mine anyway");
  return /* @__PURE__ */ e.jsxs("div", { role: "alert", className: "cms:flex cms:flex-wrap cms:items-center cms:justify-between cms:gap-3 cms:rounded-lg cms:border cms:border-destructive cms:p-3 cms:text-sm cms:text-destructive", children: [
    m,
    /* @__PURE__ */ e.jsx("span", { children: t }),
    /* @__PURE__ */ e.jsxs("span", { className: "cms:flex cms:gap-2", children: [
      /* @__PURE__ */ e.jsx(r.Button, { type: "button", variant: "outline", size: "sm", onClick: a ?? (() => l.router.reload()), children: s("Load theirs") }),
      /* @__PURE__ */ e.jsx(
        r.Button,
        {
          type: "button",
          variant: "destructive",
          size: "sm",
          disabled: n,
          onClick: () => o(s("Save your version over theirs? Their changes are replaced."), c, { label: i, destructive: !0 }),
          children: i
        }
      )
    ] })
  ] });
}
export {
  f as V
};
