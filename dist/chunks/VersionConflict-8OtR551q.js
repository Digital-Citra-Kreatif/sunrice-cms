import { t as s, j as e, r as m } from "./admin-BXZJaTso.js";
import { u as i } from "./ui-BzV6lfEf.js";
import { u as l } from "./Confirm-C9zpEpxn.js";
function p({ message: r, processing: n, onSaveMine: c }) {
  const [o, a] = l();
  if (!r) return null;
  const t = s("Save mine anyway");
  return /* @__PURE__ */ e.jsxs("div", { role: "alert", className: "cms:flex cms:flex-wrap cms:items-center cms:justify-between cms:gap-3 cms:rounded-lg cms:border cms:border-destructive cms:p-3 cms:text-sm cms:text-destructive", children: [
    a,
    /* @__PURE__ */ e.jsx("span", { children: r }),
    /* @__PURE__ */ e.jsxs("span", { className: "cms:flex cms:gap-2", children: [
      /* @__PURE__ */ e.jsx(i.Button, { type: "button", variant: "outline", size: "sm", onClick: () => m.router.reload(), children: s("Load theirs") }),
      /* @__PURE__ */ e.jsx(
        i.Button,
        {
          type: "button",
          variant: "destructive",
          size: "sm",
          disabled: n,
          onClick: () => o(s("Save your version over theirs? Their changes are replaced."), c, t),
          children: t
        }
      )
    ] })
  ] });
}
export {
  p as V
};
