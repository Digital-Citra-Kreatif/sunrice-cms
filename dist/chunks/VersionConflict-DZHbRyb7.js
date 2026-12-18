import { t as s, j as e, r as l } from "./admin-Bp_kbaj0.js";
import { u as i } from "./ui-BzV6lfEf.js";
import { u } from "./Confirm-CX12bAXw.js";
function x({ message: r, processing: n, onSaveMine: c, onLoadTheirs: o }) {
  const [a, m] = u();
  if (!r) return null;
  const t = s("Save mine anyway");
  return /* @__PURE__ */ e.jsxs("div", { role: "alert", className: "cms:flex cms:flex-wrap cms:items-center cms:justify-between cms:gap-3 cms:rounded-lg cms:border cms:border-destructive cms:p-3 cms:text-sm cms:text-destructive", children: [
    m,
    /* @__PURE__ */ e.jsx("span", { children: r }),
    /* @__PURE__ */ e.jsxs("span", { className: "cms:flex cms:gap-2", children: [
      /* @__PURE__ */ e.jsx(i.Button, { type: "button", variant: "outline", size: "sm", onClick: o ?? (() => l.router.reload()), children: s("Load theirs") }),
      /* @__PURE__ */ e.jsx(
        i.Button,
        {
          type: "button",
          variant: "destructive",
          size: "sm",
          disabled: n,
          onClick: () => a(s("Save your version over theirs? Their changes are replaced."), c, t),
          children: t
        }
      )
    ] })
  ] });
}
export {
  x as V
};
