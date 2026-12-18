import { j as n, t as x, m as be } from "./admin-BiPfCNW7.js";
import { c as D, _, u } from "./ui-BzV6lfEf.js";
import { E as ee } from "./EntriesPicker-N4n4NPMi.js";
import { F as E } from "./FieldError-DyBqgaHv.js";
import { c as A, T as je, o as ve, d as z, e as ke, g as we, i as se, n as Ne, f as _e, l as R, h as V, j as $e, L as Se, s as Ae, b as Te, k as Ce, m as Ie, p as Oe } from "./TermsPicker-4JDofL2w.js";
import { P as te } from "./plus-Cn7AaagX.js";
import { T as ne } from "./Confirm-C8ihOOyk.js";
import { C as Ee } from "./chevron-right-1BqdTUoX.js";
const re = {
  name: "chevron-down",
  size: 24,
  node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
};
re.node;
const Re = D(re);
const ae = {
  name: "chevrons-down-up",
  size: 24,
  node: [
    ["path", { d: "m7 20 5-5 5 5", key: "13a0gw" }],
    ["path", { d: "m7 4 5 5 5-5", key: "1kwcof" }]
  ]
};
ae.node;
const Le = D(ae);
const le = {
  name: "info",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 16v-4", key: "1dtifu" }],
    ["path", { d: "M12 8h.01", key: "e9boi3" }]
  ]
};
le.node;
const Fe = D(le), He = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
function T(e) {
  return e.replace(/[&<>"']/g, (s) => He[s] ?? s);
}
function De(e) {
  return /[\u0000- \u007f]/.test(e) ? !1 : /^(https?:\/\/[^/]|mailto:|tel:|\/(?![/\\])|#)/i.test(e);
}
const K = new RegExp("`([^`\\n]+)`|\\[([^\\]\\n]+)\\]\\(((?:[^()\\s]|\\([^()\\s]*\\))+)\\)|\\*\\*(?=\\S)(.+?)(?<=\\S)\\*\\*|\\*(?=[^\\s*])([^*\\n]+?)(?<=\\S)\\*");
function I(e, s = !1) {
  let t = "", a = e;
  for (let r = K.exec(a); r !== null; r = K.exec(a)) {
    t += T(a.slice(0, r.index));
    const [c, l, d, o, b, g] = r;
    l !== void 0 ? t += `<code>${T(l)}</code>` : d !== void 0 && o !== void 0 ? t += s || !De(o) ? I(d, s) : `<a href="${T(o)}" target="_blank" rel="noopener noreferrer">${I(d, !0)}</a>` : b !== void 0 ? t += `<strong>${I(b, s)}</strong>` : g !== void 0 ? t += `<em>${I(g, s)}</em>` : t += T(c), a = a.slice(r.index + c.length);
  }
  return t + T(a);
}
const Me = ["text", "number"], Pe = ["group", "repeater", "flexible"], qe = ["placeholder", "prefix", "suffix"];
function O(e) {
  return typeof e == "string" && e.trim() !== "" ? e.trim() : null;
}
function ce(e) {
  return { hint: O(e.hint), tooltip: O(e.hint_tooltip) };
}
function oe(e) {
  return Me.includes(e.type) ? { prefix: O(e.config?.prefix), suffix: O(e.config?.suffix) } : { prefix: null, suffix: null };
}
function B({ field: e, id: s, label: t, maxWidth: a = "cms:max-w-[60%]" }) {
  const { hint: r, tooltip: c } = ce(e);
  return r === null && c === null ? null : /* @__PURE__ */ n.jsxs("span", { className: `cms:ml-auto cms:flex ${a} cms:min-w-0 cms:shrink-0 cms:items-center cms:gap-1 cms:text-xs cms:leading-none cms:text-muted-foreground`, children: [
    r !== null && /* @__PURE__ */ n.jsx("span", { id: `${s}-hint`, className: "cms:min-w-0 cms:truncate cms:py-0.5", title: r, children: r }),
    c !== null && /* @__PURE__ */ n.jsxs(u.Tooltip, { children: [
      /* @__PURE__ */ n.jsx(u.TooltipTrigger, { asChild: !0, children: /* @__PURE__ */ n.jsx(
        "button",
        {
          type: "button",
          "aria-label": x("More about :field", { field: t }),
          className: "cms:-m-1 cms:inline-flex cms:shrink-0 cms:rounded-full cms:p-1 cms:text-muted-foreground cms:outline-none cms:hover:text-foreground cms:focus-visible:ring-2 cms:focus-visible:ring-ring",
          children: /* @__PURE__ */ n.jsx(Fe, { className: "cms:size-3.5", "aria-hidden": !0 })
        }
      ) }),
      /* @__PURE__ */ n.jsx(u.TooltipContent, { className: "cms:max-w-xs cms:text-left cms:whitespace-pre-line", children: c })
    ] })
  ] });
}
function ze({ text: e, id: s, className: t = "" }) {
  return !e || e.trim() === "" ? null : /* @__PURE__ */ n.jsx(
    "p",
    {
      id: s,
      className: `cms:text-[0.8125rem] cms:leading-[1.4] cms:text-muted-foreground cms:[overflow-wrap:anywhere] cms:[&_a]:font-medium cms:[&_a]:text-foreground cms:[&_a]:underline cms:[&_a]:underline-offset-2 cms:[&_a:hover]:text-primary cms:[&_code]:rounded cms:[&_code]:bg-muted cms:[&_code]:px-1 cms:[&_code]:font-mono cms:[&_code]:text-[0.8125rem] cms:[&_strong]:font-semibold cms:[&_strong]:text-foreground ${t}`.trim(),
      dangerouslySetInnerHTML: { __html: I(e) }
    }
  );
}
const Ve = _.createContext(null);
function Ke({ id: e, className: s = "" }) {
  const t = _.useContext(Ve);
  return /* @__PURE__ */ n.jsx("p", { id: e, className: `cms:text-[0.8125rem] cms:leading-[1.4] cms:text-muted-foreground ${s}`.trim(), children: t ? x("Not translatable: edit it in :language.", { language: t }) : x("Not translatable: edit it in the main language.") });
}
function G({ prefix: e, suffix: s, id: t, className: a = "", children: r }) {
  if (e === null && s === null) return /* @__PURE__ */ n.jsx(n.Fragment, { children: r });
  const c = "cms:flex cms:shrink-0 cms:items-center cms:bg-muted/60 cms:px-3 cms:text-sm cms:whitespace-nowrap cms:text-muted-foreground cms:select-none";
  return /* @__PURE__ */ n.jsxs("div", { "data-slot": "input-group", className: `cms:flex cms:h-10 cms:w-full cms:min-w-0 cms:items-stretch cms:overflow-hidden cms:rounded-md cms:border cms:border-input/80 cms:bg-card cms:shadow-xs cms:transition-[border-color,box-shadow] cms:duration-150 cms:hover:border-ring/45 cms:focus-within:border-ring/70 cms:focus-within:ring-4 cms:focus-within:ring-ring-glow cms:has-[[aria-invalid=true]]:border-destructive cms:has-[[aria-invalid=true]]:ring-destructive/20 cms:has-disabled:cursor-not-allowed cms:has-disabled:opacity-50 cms:has-[[readonly]]:bg-muted/30 cms:dark:bg-input/20 ${a}`.trim(), children: [
    e !== null && /* @__PURE__ */ n.jsx("span", { id: `${t}-prefix`, className: `${c} cms:border-r cms:border-input/80`, children: e }),
    r,
    s !== null && /* @__PURE__ */ n.jsx("span", { id: `${t}-suffix`, className: `${c} cms:border-l cms:border-input/80`, children: s })
  ] });
}
const U = "cms:h-full cms:min-w-0 cms:flex-1 cms:rounded-none cms:border-0 cms:bg-transparent cms:shadow-none cms:hover:border-0 cms:focus-visible:ring-0 cms:aria-invalid:ring-0 cms:disabled:opacity-100 cms:dark:bg-transparent", ie = (e, s = {}) => e.replace(/:([A-Za-z_]+)/g, (t, a) => s[a] ?? t), $s = 5;
let Be = 0;
const M = () => `f${++Be}`;
function Ge(e) {
  return e.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").replace(/^[0-9_]+/, "").slice(0, 64);
}
function Ue(e) {
  return e.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9_]+/g, "_").replace(/^[0-9_]+/, "").replace(/_{2,}/g, "_").slice(0, 64);
}
function me(e, s) {
  const t = new Set(s.map((c) => c.handle)), a = Ge(e) || "field";
  let r = a;
  for (let c = 2; t.has(r); c++)
    r = `${a}_${c}`;
  return r;
}
function We(e) {
  return (e ?? []).map(({ fields: s, ...t }) => ({
    ...t,
    key: M(),
    fields: We(s),
    handleTouched: !0,
    savedHandle: t.handle
  }));
}
function Xe(e, s) {
  return e.map(({ key: t, handleTouched: a, savedHandle: r, fields: c, ...l }) => ({
    ...l,
    validation: (l.validation ?? []).map((d) => d.trim()).filter((d) => d !== ""),
    ...s(l.type) ? { fields: Xe(c, s) } : {}
  }));
}
function Ss(e, s, t) {
  return { key: M(), type: e, label: s, handle: me(s, t), required: !1, config: {}, fields: [], handleTouched: !1 };
}
function As(e) {
  return e.type !== "fieldset" && e.savedHandle !== void 0 && e.savedHandle !== "" && e.handle !== e.savedHandle ? e.savedHandle : null;
}
function Ye(e) {
  return e.map((s) => ({ ...s, savedHandle: s.handle, fields: Ye(s.fields) }));
}
function Ts(e, s, t) {
  if (e.handleTouched) return { ...e, label: s };
  const a = t.filter((r) => r.key !== e.key);
  return { ...e, label: s, handle: me(s || e.type, a) };
}
function Je(e, s) {
  const t = `${s}.`, a = {};
  for (const [r, c] of Object.entries(e))
    r.startsWith(t) && (a[r.slice(t.length)] = c);
  return a;
}
function P(e, s) {
  const t = e[s];
  return { ...Je(e, s), ...t !== void 0 ? { "": t } : {} };
}
function Cs(e, s) {
  return Object.keys(e).filter((t) => t === s || t.startsWith(`${s}.`));
}
function Is(e, s) {
  return Object.keys(e).some((t) => t === s || t.startsWith(`${s}.`));
}
function Os(e, s) {
  return s.filter((t) => t.key !== e.key && t.handle !== "" && t.type !== "fieldset");
}
function Es(e, s, t, a = ie) {
  return e.type === "fieldset" ? null : t?.includes(e.handle) ? a('":handle" is used by the content itself; choose another handle.', { handle: e.handle }) : e.handle !== "" && s.some((r) => r.key !== e.key && r.type !== "fieldset" && r.handle === e.handle) ? a('There is already a field ":handle" here.', { handle: e.handle }) : null;
}
function Rs(e, s) {
  return typeof e.translatable == "boolean" ? e.translatable : s;
}
function Ls(e, s, t) {
  return { ...e, translatable: s === t ? null : s };
}
function Ze(e, s, t = []) {
  const a = /* @__PURE__ */ new Set([...s.map((l) => l.handle), ...t]), r = `${(Ue(e) || "field").slice(0, 56)}_copy`;
  let c = r;
  for (let l = 2; a.has(c); l++)
    c = `${r}_${l}`;
  return c;
}
function ue(e) {
  const { key: s, savedHandle: t, fields: a, ...r } = e;
  return { ...structuredClone(r), key: M(), fields: a.map(ue) };
}
function Fs(e, s, t = [], a = ie) {
  const r = e[s];
  if (r === void 0) return null;
  const c = r.label || r.handle, l = {
    ...ue(r),
    label: a(":label (copy)", { label: c }),
    handle: r.type === "fieldset" ? r.handle : Ze(r.handle, e, t),
    handleTouched: !0
  };
  return { fields: [...e.slice(0, s + 1), l, ...e.slice(s + 1)], copy: l };
}
function Qe(e, s) {
  const t = e.condition;
  return !t || "rules" in t ? null : (t.operator === "filled" || t.operator === "equals" && (t.value === !0 || t.value === "true")) && s.some((r) => r.handle === t.field && r.type === "toggle") ? t.field : null;
}
function Hs(e) {
  const s = (l) => l.type === "number" || l.type === "text" && (l.instructions ?? "").length <= 60, t = (l) => l.type === "text" && qe.includes(l.handle), a = {}, r = [];
  for (const l of e) {
    const d = Qe(l, e);
    d === null ? r.push(l) : (a[d] ??= []).push(l);
  }
  const c = r.filter((l) => !t(l));
  return { options: c.filter((l) => !s(l)), limits: c.filter(s), appearance: r.filter(t), dependents: a };
}
const es = ["html", "css", "javascript", "json", "plain"];
function ss(e) {
  const s = e.config?.language;
  return typeof s == "string" && es.includes(s) ? s : "plain";
}
const Ds = [
  { value: "equals", label: "is", needsValue: !0 },
  { value: "not_equals", label: "is not", needsValue: !0 },
  { value: "filled", label: "is filled in", needsValue: !1 },
  { value: "empty", label: "is empty", needsValue: !1 }
];
function W(e) {
  return e === !0 ? "true" : e === !1 ? "false" : typeof e == "string" || typeof e == "number" ? String(e) : "";
}
function ts(e) {
  return e ? "rules" in e ? Array.isArray(e.rules) ? e.rules : [] : [e] : [];
}
function ns(e) {
  return e && "rules" in e && e.match === "any" ? "any" : "all";
}
function Ms(e, s) {
  return e.length === 0 ? null : e.length === 1 ? e[0] : { match: s, rules: e };
}
function X(e, s) {
  const t = s[e.field], a = t != null && t !== "" && t !== !1 && !(Array.isArray(t) && t.length === 0), r = (Array.isArray(t) ? t : [t]).map(W).includes(W(e.value));
  switch (e.operator) {
    case "equals":
      return r;
    case "not_equals":
      return !r;
    case "filled":
      return a;
    default:
      return !a;
  }
}
function de(e, s) {
  const t = ts(e.condition);
  return t.length === 0 ? !0 : ns(e.condition) === "any" ? t.some((a) => X(a, s)) : t.every((a) => X(a, s));
}
function Ps(e) {
  const s = e?.config ?? {};
  switch (e?.type) {
    case "select": {
      const t = (Array.isArray(s.options) ? s.options : []).flatMap((a) => {
        if (typeof a == "string" && a !== "") return [{ value: a, label: a }];
        if (a && typeof a == "object" && typeof a.value == "string" && a.value !== "") {
          const { value: r, label: c } = a;
          return [{ value: r, label: typeof c == "string" && c !== "" ? c : r }];
        }
        return [];
      });
      return t.length > 0 ? { kind: "options", options: t } : { kind: "text" };
    }
    case "toggle":
      return { kind: "toggle" };
    case "terms":
      return { kind: "terms", taxonomy: typeof s.taxonomy == "string" && s.taxonomy !== "" ? s.taxonomy : null };
    case "entries":
      return { kind: "entries", collections: Array.isArray(s.collections) ? s.collections.filter((t) => typeof t == "string") : [] };
    case "number":
      return { kind: "number" };
    default:
      return { kind: "text" };
  }
}
function qs(e) {
  switch (e.kind) {
    case "toggle":
      return !0;
    case "options":
      return e.options[0]?.value ?? "";
    case "terms":
    case "entries":
    case "number":
      return null;
    default:
      return "";
  }
}
function rs(e, s) {
  if (!s || typeof s != "object" || Array.isArray(s)) return [];
  const t = s;
  return e.filter((a) => de(a, t)).flatMap((a) => a.type === "group" && a.fields ? rs(a.fields, t[a.handle]) : [t[a.handle]]);
}
const as = [25, 33, 50, 66, 75, 100];
function ls(e) {
  return as.find((s) => s === e.width) ?? 100;
}
function cs(e = "cms:gap-x-4 cms:gap-y-6") {
  return `cms:@container cms:grid cms:grid-cols-12 cms:items-start ${e}`;
}
const os = {
  25: "cms:@lg:col-span-3",
  33: "cms:@lg:col-span-4",
  50: "cms:@lg:col-span-6",
  66: "cms:@lg:col-span-8",
  75: "cms:@lg:col-span-9",
  100: ""
};
function Y(e) {
  return `cms:col-span-12 cms:min-w-0 ${os[ls(e)]}`.trim();
}
function zs(e, s) {
  const { width: t, ...a } = e;
  return s === 100 ? a : { ...a, width: s };
}
const L = "__none";
function F(e) {
  const s = e.config?.options;
  return Array.isArray(s) ? s.flatMap((t) => {
    if (typeof t == "string") return [{ value: t, label: t }];
    if (t && typeof t == "object" && typeof t.value == "string") {
      const { value: a, label: r } = t;
      return [{ value: a, label: r || a }];
    }
    return [];
  }) : [];
}
const H = _.createContext(!1), is = ["repeater", "group", "flexible", "link", "media", "rich_text", "entries"];
function fe(e) {
  if (e.label) return e.label;
  const s = e.handle.replace(/_/g, " ");
  return s.charAt(0).toUpperCase() + s.slice(1);
}
function J({ field: e, value: s, onChange: t, errors: a, id: r, content: c = !1, fill: l = !1, marker: d = null, shared: o = e.shared === !0 }) {
  const b = fe(e), g = _.useContext(H) || o, k = is.includes(e.type) || ["select", "terms"].includes(e.type) && e.config?.multiple === !0, m = a[""] !== void 0, i = Pe.includes(e.type), h = e.instructions && e.instructions.trim() !== "" ? /* @__PURE__ */ n.jsx(ze, { id: `${r}-help`, text: e.instructions }) : null, j = o ? /* @__PURE__ */ n.jsx(Ke, { id: `${r}-shared` }) : null, { hint: f } = ce(e), { prefix: y, suffix: N } = oe(e), v = ["text", "textarea", "code"].includes(e.type) ? S(e, "max") : void 0, w = v !== void 0 ? /* @__PURE__ */ n.jsx(ms, { id: `${r}-count`, length: typeof s == "string" ? [...s].length : 0, max: v }) : null, p = [f && `${r}-hint`, y && `${r}-prefix`, N && `${r}-suffix`, h && `${r}-help`, j && `${r}-shared`, w && `${r}-count`, m && `${r}-error`].filter(Boolean).join(" ") || void 0, $ = /* @__PURE__ */ n.jsx(E, { message: a[""], id: `${r}-error` });
  return /* @__PURE__ */ n.jsxs(
    "div",
    {
      className: "cms:flex cms:min-w-0 cms:flex-col cms:gap-2",
      ...k ? { role: "group", "aria-labelledby": `${r}-label`, ...m ? { "aria-invalid": !0 } : {}, ...m || h || j ? { "aria-describedby": [h && `${r}-help`, j && `${r}-shared`, m && `${r}-error`].filter(Boolean).join(" ") } : {} } : {},
      children: [
        e.type === "toggle" ? /* @__PURE__ */ n.jsxs("div", { className: "cms:flex cms:min-w-0 cms:items-center cms:gap-3", children: [
          /* @__PURE__ */ n.jsx(u.Switch, { id: r, checked: s === !0, "aria-describedby": p, onCheckedChange: (ye) => t(ye) }),
          /* @__PURE__ */ n.jsx(u.Label, { htmlFor: r, className: "cms:min-w-0", children: b }),
          d,
          /* @__PURE__ */ n.jsx(B, { field: e, id: r, label: b })
        ] }) : /* @__PURE__ */ n.jsxs("div", { className: "cms:flex cms:min-h-4 cms:min-w-0 cms:items-center cms:gap-2", children: [
          /* @__PURE__ */ n.jsxs(u.Label, { id: `${r}-label`, htmlFor: k ? void 0 : r, className: "cms:min-w-0", children: [
            b,
            e.required && /* @__PURE__ */ n.jsx("span", { className: "cms:text-destructive", children: " *" }),
            d
          ] }),
          /* @__PURE__ */ n.jsx(B, { field: e, id: r, label: b })
        ] }),
        i && (h || j) && /* @__PURE__ */ n.jsxs("div", { className: `${Z} cms:-mt-1`, children: [
          h,
          j
        ] }),
        /* @__PURE__ */ n.jsx(H.Provider, { value: g, children: /* @__PURE__ */ n.jsx(us, { field: e, value: s, onChange: t, errors: a, id: r, content: c, fill: l, describedBy: p }) }),
        (!i && (h || j) || m || w) && /* @__PURE__ */ n.jsxs("div", { className: "cms:-mt-1 cms:flex cms:min-w-0 cms:items-start cms:gap-3", children: [
          /* @__PURE__ */ n.jsxs("div", { className: `${Z} cms:flex-1`, children: [
            !i && h,
            !i && j,
            $
          ] }),
          w
        ] })
      ]
    }
  );
}
const Z = "cms:flex cms:min-w-0 cms:flex-col cms:gap-0.5 cms:empty:hidden";
function ms({ id: e, length: s, max: t }) {
  const a = s > t;
  return /* @__PURE__ */ n.jsxs("p", { id: e, className: `cms:ml-auto cms:shrink-0 cms:text-xs cms:leading-[1.4] cms:tabular-nums ${a ? "cms:font-medium cms:text-destructive" : "cms:text-muted-foreground"}`, children: [
    s,
    " / ",
    t,
    a && /* @__PURE__ */ n.jsxs("span", { children: [
      " · ",
      s - t,
      " too many"
    ] })
  ] });
}
function us({ field: e, value: s, onChange: t, errors: a, id: r, content: c, fill: l = !1, describedBy: d }) {
  const o = a[""] !== void 0, b = _.useContext(H), { prefix: g, suffix: k } = oe(e), m = g !== null || k !== null;
  switch (e.type) {
    case "toggle":
      return null;
    case "file":
      return /* @__PURE__ */ n.jsx("p", { className: "cms:text-sm cms:text-muted-foreground", children: x("Visitors attach a file here when they send a form.") });
    case "textarea":
      return /* @__PURE__ */ n.jsx(
        u.Textarea,
        {
          id: r,
          dir: "auto",
          "aria-invalid": o,
          "aria-describedby": d,
          value: typeof s == "string" ? s : "",
          rows: S(e, "rows") ?? 4,
          placeholder: C(e, "placeholder"),
          onChange: (i) => t(i.target.value)
        }
      );
    case "code":
      return /* @__PURE__ */ n.jsx(
        u.CodeEditor,
        {
          id: r,
          "aria-labelledby": `${r}-label`,
          "aria-describedby": d,
          invalid: o,
          language: ss(e),
          value: typeof s == "string" ? s : "",
          placeholder: C(e, "placeholder"),
          onChange: (i) => t(i)
        }
      );
    case "rich_text":
      return /* @__PURE__ */ n.jsx(u.RichTextEditor, { disabled: b, id: r, labelledBy: `${r}-label`, invalid: o, imageStyles: e.imageStyles, value: typeof s == "string" ? s : "", onChange: t }, String(b));
    case "number": {
      const i = we(s);
      return /* @__PURE__ */ n.jsxs("div", { className: "cms:flex cms:flex-wrap cms:items-center cms:gap-3", children: [
        /* @__PURE__ */ n.jsx(G, { prefix: g, suffix: k, id: r, className: l ? "" : "cms:max-w-64", children: /* @__PURE__ */ n.jsx(
          u.Input,
          {
            id: r,
            type: "number",
            className: m ? U : l ? "cms:w-full" : "cms:max-w-48",
            placeholder: C(e, "placeholder"),
            "aria-invalid": o,
            "aria-describedby": [d, i && `${r}-grouped`].filter(Boolean).join(" ") || void 0,
            value: typeof s == "number" ? String(s) : typeof s == "string" ? s : "",
            min: S(e, "min"),
            max: S(e, "max"),
            step: S(e, "step") ?? "any",
            onChange: (h) => t(h.target.value === "" ? null : Number(h.target.value))
          }
        ) }),
        i && /* @__PURE__ */ n.jsx("span", { id: `${r}-grouped`, className: "cms:text-sm cms:tabular-nums cms:text-muted-foreground", children: i })
      ] });
    }
    case "date": {
      const i = e.config?.time === !0;
      return /* @__PURE__ */ n.jsx(
        u.DatePicker,
        {
          id: r,
          withTime: i,
          invalid: o,
          required: e.required === !0,
          value: z(ke(s, i)),
          onChange: (h) => t(z(h ?? ""))
        }
      );
    }
    case "select":
      return e.config?.multiple === !0 ? /* @__PURE__ */ n.jsx(
        fs,
        {
          options: F(e),
          value: Array.isArray(s) ? s.map(String) : [],
          onChange: t,
          invalid: o,
          empty: typeof e.config?.empty == "string" ? e.config.empty : void 0,
          inTickOrder: e.config?.in_tick_order === !0
        }
      ) : /* @__PURE__ */ n.jsx(
        ds,
        {
          options: F(e),
          value: typeof s == "string" ? s : null,
          onChange: t,
          id: r,
          fill: l,
          empty: ve(F(e), e.required === !0, typeof e.config?.default == "string" && e.config.default !== "", typeof s == "string" && s !== "")
        }
      );
    case "terms": {
      const i = e.config?.multiple === !0, h = Array.isArray(s) ? s.filter((j) => typeof j == "number") : typeof s == "number" ? s : null;
      return /* @__PURE__ */ n.jsx(
        je,
        {
          id: r,
          taxonomy: typeof e.taxonomy == "string" ? e.taxonomy : null,
          multiple: i,
          max: S(e, "max") ?? null,
          required: e.required === !0,
          invalid: o,
          value: i ? Array.isArray(h) ? h : [] : typeof h == "number" ? h : null,
          onChange: t
        }
      );
    }
    case "entries":
      return /* @__PURE__ */ n.jsx(
        ee,
        {
          id: r,
          invalid: o,
          multiple: e.config?.multiple === !0,
          max: S(e, "max") ?? null,
          collections: e.collections ?? [],
          onChange: t,
          value: typeof s == "number" || Array.isArray(s) && s.every((i) => typeof i == "number") ? s : null
        }
      );
    case "link":
      return /* @__PURE__ */ n.jsx(
        hs,
        {
          label: fe(e),
          value: A(s),
          onChange: t,
          errors: a,
          id: r,
          collections: e.collections ?? [],
          placeholder: C(e, "placeholder"),
          describedBy: d
        }
      );
    case "media":
      return /* @__PURE__ */ n.jsx(
        u.MediaPickerInput,
        {
          id: r,
          invalid: o,
          disabled: !1,
          multiple: e.config?.multiple === !0,
          max: S(e, "max") ?? null,
          types: Array.isArray(e.config?.types) ? e.config.types : [],
          value: typeof s == "number" || Array.isArray(s) && s.every((i) => typeof i == "number") ? s : null,
          onChange: t
        }
      );
    case "group":
      return /* @__PURE__ */ n.jsx(q, { fields: e.fields ?? [], value: A(s), onChange: t, errors: a, id: r, content: c });
    case "repeater":
      return /* @__PURE__ */ n.jsx(xs, { field: e, value: Array.isArray(s) ? s : [], onChange: t, errors: a, id: r, content: c });
    case "flexible":
      return /* @__PURE__ */ n.jsx(gs, { field: e, value: Array.isArray(s) ? s : [], onChange: t, errors: a, id: r });
    default: {
      const i = be(e.type);
      return i ? /* @__PURE__ */ n.jsx(i, { field: e, value: s, onChange: t, errors: a, id: r, describedBy: d }) : /* @__PURE__ */ n.jsx(G, { prefix: g, suffix: k, id: r, children: /* @__PURE__ */ n.jsx(
        u.Input,
        {
          id: r,
          dir: "auto",
          "aria-invalid": o,
          "aria-describedby": d,
          className: m ? U : void 0,
          value: typeof s == "string" ? s : "",
          placeholder: C(e, "placeholder"),
          onChange: (h) => t(h.target.value)
        }
      ) });
    }
  }
}
function S(e, s) {
  const t = e.config?.[s];
  return typeof t == "number" ? t : void 0;
}
function C(e, s) {
  const t = e.config?.[s];
  return typeof t == "string" ? t : void 0;
}
function q({ fields: e, value: s, onChange: t, errors: a, id: r, content: c, bare: l = !1 }) {
  const d = /* @__PURE__ */ n.jsx("div", { className: cs(l ? void 0 : "cms:gap-4"), children: e.filter((o) => de(o, s)).map((o) => o.shared ? (
    // Greyed out, with where to edit it under it.
    /* @__PURE__ */ n.jsx("fieldset", { disabled: !0, className: `cms:flex cms:flex-col cms:gap-1 cms:opacity-60 ${Y(o)}`, children: /* @__PURE__ */ n.jsx(J, { id: `${r}-${o.handle}`, field: o, value: s[o.handle], content: c, errors: {}, onChange: () => {
    }, shared: !0 }) }, o.handle)
  ) : /* @__PURE__ */ n.jsx("div", { className: Y(o), children: /* @__PURE__ */ n.jsx(
    J,
    {
      id: `${r}-${o.handle}`,
      field: o,
      value: s[o.handle],
      content: c,
      errors: P(a, o.handle),
      onChange: (b) => t({ ...s, [o.handle]: b })
    }
  ) }, o.handle)) });
  return l ? d : /* @__PURE__ */ n.jsx("div", { className: "cms:rounded-lg cms:border cms:p-4", children: d });
}
function ds({ options: e, value: s, onChange: t, id: a, empty: r, fill: c = !1 }) {
  return /* @__PURE__ */ n.jsxs(u.Select, { value: s ?? L, onValueChange: (l) => t(l === L ? null : l), children: [
    /* @__PURE__ */ n.jsx(u.SelectTrigger, { id: a, className: c ? "cms:w-full" : "cms:w-full cms:max-w-sm", children: /* @__PURE__ */ n.jsx(u.SelectValue, {}) }),
    /* @__PURE__ */ n.jsxs(u.SelectContent, { children: [
      r && /* @__PURE__ */ n.jsx(u.SelectItem, { value: L, children: x("None") }),
      e.map((l) => /* @__PURE__ */ n.jsx(u.SelectItem, { value: l.value, children: l.label }, l.value))
    ] })
  ] });
}
function fs({ options: e, value: s, onChange: t, empty: a, inTickOrder: r = !1, invalid: c = !1 }) {
  return e.length === 0 ? /* @__PURE__ */ n.jsx("p", { className: "cms:text-sm cms:text-muted-foreground", children: a ?? x("Nothing to choose from yet.") }) : /* @__PURE__ */ n.jsx("div", { className: "cms:flex cms:flex-col cms:gap-2", children: e.map((l) => /* @__PURE__ */ n.jsxs("label", { className: "cms:flex cms:items-center cms:gap-2 cms:text-sm", children: [
    /* @__PURE__ */ n.jsx(
      u.Checkbox,
      {
        checked: s.includes(l.value),
        "aria-invalid": c || void 0,
        onCheckedChange: (d) => t(d ? r ? [...s.filter((o) => o !== l.value), l.value] : e.map((o) => o.value).filter((o) => o === l.value || s.includes(o)) : s.filter((o) => o !== l.value))
      }
    ),
    l.label,
    r && s.includes(l.value) && /* @__PURE__ */ n.jsxs("span", { className: "cms:text-xs cms:text-muted-foreground", "aria-label": `number ${s.indexOf(l.value) + 1}`, children: [
      "#",
      s.indexOf(l.value) + 1
    ] })
  ] }, l.value)) });
}
function ps(e) {
  return { url: x("Link"), entry: x("Entry"), term: x("Term"), listing: x("Listing") }[e];
}
function hs({ label: e, value: s, onChange: t, errors: a, id: r, collections: c, placeholder: l, describedBy: d }) {
  const [o, b] = _.useState(R(s.type) ?? "url"), g = R(s.type) ?? o, k = _.useRef({}), m = _.useRef(Object.keys(s).length === 0), [i, h] = _.useState(!1), j = typeof s.new_tab == "boolean" ? s.new_tab : m.current && !i && V(g), f = (p) => t(Oe({ ...s, type: g, new_tab: j, ...p })), y = (p) => {
    if (p === g) return;
    const $ = Ie(s, g, p, k.current);
    k.current = $.remembered, b(p), t($.value === null || !m.current || i ? $.value : { ...$.value, new_tab: V(p) });
  }, N = $e(s.rel), v = Ce[g], w = a[v] ?? a.url ?? a.label ?? a.type ?? a.rel;
  return /* @__PURE__ */ n.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
    /* @__PURE__ */ n.jsxs("div", { className: "cms:grid cms:gap-2 cms:md:grid-cols-[10rem_1fr] cms:md:items-start", children: [
      /* @__PURE__ */ n.jsxs(u.Select, { value: g, onValueChange: (p) => y(R(p) ?? "url"), children: [
        /* @__PURE__ */ n.jsx(u.SelectTrigger, { "aria-label": x(":field: link to", { field: e }), className: "cms:w-full", children: /* @__PURE__ */ n.jsx(u.SelectValue, {}) }),
        /* @__PURE__ */ n.jsx(u.SelectContent, { children: Se.map((p) => /* @__PURE__ */ n.jsx(u.SelectItem, { value: p, children: ps(p) }, p)) })
      ] }),
      g === "url" && /* @__PURE__ */ n.jsx(
        u.Input,
        {
          id: r,
          "aria-label": x(":field: address", { field: e }),
          placeholder: l || x("https://… or /about"),
          "aria-describedby": d,
          value: typeof s.url == "string" ? s.url : "",
          onChange: (p) => f({ url: p.target.value }),
          "aria-invalid": a.url !== void 0
        }
      ),
      g === "entry" && /* @__PURE__ */ n.jsx(
        ee,
        {
          id: r,
          invalid: a.entry_id !== void 0,
          multiple: !1,
          max: null,
          collections: c,
          value: typeof s.entry_id == "number" ? s.entry_id : null,
          onChange: (p) => f({ entry_id: typeof p == "number" ? p : void 0 })
        }
      ),
      (g === "term" || g === "listing") && /* @__PURE__ */ n.jsx(
        u.LinkSourcePicker,
        {
          id: r,
          source: g,
          label: x(":field: search", { field: e }),
          invalid: a[v] !== void 0,
          value: typeof s[v] == "number" ? s[v] : null,
          onChange: (p) => f({ [v]: p?.id ?? void 0 })
        }
      )
    ] }),
    /* @__PURE__ */ n.jsx(
      u.Input,
      {
        dir: "auto",
        "aria-label": x(":field: link text", { field: e }),
        placeholder: g === "url" ? x("Link text") : x("Link text (its title)"),
        value: typeof s.label == "string" ? s.label : "",
        onChange: (p) => f({ label: p.target.value })
      }
    ),
    /* @__PURE__ */ n.jsx(
      u.LinkAttributes,
      {
        label: x(":field: link attributes", { field: e }),
        newTab: j,
        rel: N,
        onNewTabChange: (p) => {
          h(!0), f({ new_tab: p });
        },
        onRelChange: (p) => f({ rel: p.length === 0 ? void 0 : p })
      }
    ),
    /* @__PURE__ */ n.jsx(E, { message: w })
  ] });
}
function Q(e, s) {
  return !s && (e.fields ?? []).every((t) => t.type === "text");
}
function pe(e) {
  const s = _.useRef([]);
  return s.current = Ae(s.current, e), {
    keys: s.current,
    remove: (t) => {
      s.current = s.current.filter((a, r) => r !== t);
    },
    move: (t, a) => {
      s.current = u.moveItem(s.current, t, a);
    }
  };
}
function he() {
  const [e, s] = _.useState(() => /* @__PURE__ */ new Set());
  return {
    isCollapsed: (t, a) => !a && e.has(t),
    toggle: (t) => s((a) => {
      const r = new Set(a);
      return r.delete(t) || r.add(t), r;
    }),
    setAll: (t, a) => s(a ? new Set(t) : /* @__PURE__ */ new Set()),
    anyOpen: (t) => t.some((a) => !e.has(a))
  };
}
function xe({ keys: e, folding: s }) {
  if (e.length < 2) return null;
  const t = s.anyOpen(e);
  return /* @__PURE__ */ n.jsxs(u.Button, { type: "button", variant: "ghost", size: "sm", onClick: () => s.setAll(e, t), children: [
    t ? /* @__PURE__ */ n.jsx(Le, {}) : /* @__PURE__ */ n.jsx(Te, {}),
    " ",
    t ? x("Collapse all") : x("Expand all")
  ] });
}
function xs({ field: e, value: s, onChange: t, errors: a, id: r, content: c = !1 }) {
  const l = e.fields ?? [], d = s.map(A), o = pe(d.length), b = (f, y) => t(d.map((N, v) => v === f ? y : N)), g = (f) => {
    o.remove(f), t(d.filter((y, N) => N !== f));
  }, m = (typeof e.config?.item_label == "string" && e.config.item_label !== "" ? e.config.item_label : null) ?? (e.label ? e.label.toLowerCase().replace(/s$/, "") : x("row")), i = m.charAt(0).toUpperCase() + m.slice(1), h = d.map((f, y) => ({ row: f, index: y, key: o.keys[y] ?? String(y) })), j = he();
  return /* @__PURE__ */ n.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
    /* @__PURE__ */ n.jsx(
      u.SortableList,
      {
        items: h,
        getId: (f) => f.key,
        getLabel: (f) => `${m} ${f.index + 1}`,
        onReorder: (f, y, N) => {
          o.move(y, N), t(f.map((v) => v.row));
        },
        children: ({ row: f, index: y, key: N }, { handle: v }) => Q(e, c) ? /* @__PURE__ */ n.jsxs("div", { className: "cms:flex cms:items-start cms:gap-2", children: [
          /* @__PURE__ */ n.jsx(u.SortableHandle, { ...v, label: x("Move :item :number", { item: m, number: y + 1 }), className: "cms:mt-1" }),
          l.map((w) => /* @__PURE__ */ n.jsxs("div", { className: "cms:flex cms:flex-1 cms:flex-col cms:gap-1", children: [
            /* @__PURE__ */ n.jsx(
              u.Input,
              {
                dir: "auto",
                "aria-label": w.label || w.handle,
                placeholder: w.label || w.handle,
                value: typeof f[w.handle] == "string" ? f[w.handle] : "",
                onChange: (p) => b(y, { ...f, [w.handle]: p.target.value })
              }
            ),
            /* @__PURE__ */ n.jsx(E, { message: a[`${y}.${w.handle}`] })
          ] }, w.handle)),
          /* @__PURE__ */ n.jsx(u.Button, { type: "button", variant: "ghost", size: "icon", "aria-label": x("Remove :item :number", { item: m, number: y + 1 }), onClick: () => g(y), children: /* @__PURE__ */ n.jsx(ne, {}) })
        ] }) : (() => {
          const w = P(a, String(y)), p = j.isCollapsed(N, Object.keys(w).length > 0);
          return /* @__PURE__ */ n.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
            /* @__PURE__ */ n.jsx(
              ge,
              {
                label: `${i} ${y + 1}`,
                summary: se(l, f),
                handle: v,
                onRemove: () => g(y),
                collapsed: p,
                onToggle: () => j.toggle(N),
                controls: `${r}-${y}-fields`,
                hidden: c ? f._hidden === !0 : void 0,
                onHidden: ($) => b(y, { ...f, _hidden: $ })
              }
            ),
            /* @__PURE__ */ n.jsx("div", { id: `${r}-${y}-fields`, hidden: p, children: !p && /* @__PURE__ */ n.jsx(q, { fields: l, value: f, onChange: ($) => b(y, $), errors: w, id: `${r}-${y}`, content: c }) })
          ] });
        })()
      }
    ),
    /* @__PURE__ */ n.jsxs("div", { className: "cms:flex cms:flex-wrap cms:items-center cms:gap-2", children: [
      /* @__PURE__ */ n.jsxs(u.Button, { type: "button", variant: "outline", size: "sm", onClick: () => t([...d, c ? _e(e.defaults) : {}]), children: [
        /* @__PURE__ */ n.jsx(te, {}),
        " ",
        x("Add :item", { item: m })
      ] }),
      !Q(e, c) && /* @__PURE__ */ n.jsx(xe, { keys: h.map((f) => f.key), folding: j })
    ] })
  ] });
}
function gs({ field: e, value: s, onChange: t, errors: a, id: r }) {
  const c = e.blocks ?? [], l = s.map(A), d = pe(l.length), o = (m, i) => t(l.map((h, j) => j === m ? i : h)), b = (m) => {
    d.remove(m), t(l.filter((i, h) => h !== m));
  }, g = l.map((m, i) => ({ block: m, index: i, key: d.keys[i] ?? String(i) })), k = he();
  return /* @__PURE__ */ n.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-3", children: [
    /* @__PURE__ */ n.jsx(
      u.SortableList,
      {
        items: g,
        getId: (m) => m.key,
        className: "cms:gap-3",
        getLabel: (m) => x(":type block", { type: c.find((i) => i.type === m.block.type)?.label ?? String(m.block.type) }),
        onReorder: (m, i, h) => {
          d.move(i, h), t(m.map((j) => j.block));
        },
        children: ({ block: m, index: i, key: h }, { handle: j }) => {
          const f = c.find((v) => v.type === m.type), y = P(a, `${i}.values`), N = k.isCollapsed(h, Object.keys(y).length > 0 || a[`${i}.type`] !== void 0);
          return /* @__PURE__ */ n.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
            /* @__PURE__ */ n.jsx(
              ge,
              {
                label: f?.label ?? String(m.type),
                summary: f ? se(f.fields, A(m.values)) : null,
                badge: !0,
                handle: j,
                onRemove: () => b(i),
                collapsed: N,
                onToggle: () => k.toggle(h),
                controls: `${r}-${i}-fields`,
                hidden: m.hidden === !0,
                onHidden: (v) => o(i, { ...m, hidden: v })
              }
            ),
            /* @__PURE__ */ n.jsx("div", { id: `${r}-${i}-fields`, hidden: N, children: N ? null : f ? /* @__PURE__ */ n.jsx(
              q,
              {
                fields: f.fields,
                value: A(m.values),
                onChange: (v) => o(i, { ...m, values: v }),
                errors: y,
                id: `${r}-${i}`,
                content: !0
              }
            ) : /* @__PURE__ */ n.jsx("p", { className: "cms:rounded-lg cms:border cms:p-4 cms:text-sm cms:text-muted-foreground", children: x("This kind of block no longer exists. Its values are kept.") }) }),
            /* @__PURE__ */ n.jsx(E, { message: a[`${i}.type`] })
          ] });
        }
      }
    ),
    /* @__PURE__ */ n.jsxs("div", { className: "cms:flex cms:flex-wrap cms:items-center cms:gap-2", children: [
      /* @__PURE__ */ n.jsxs(u.DropdownMenu, { children: [
        /* @__PURE__ */ n.jsx(u.DropdownMenuTrigger, { asChild: !0, children: /* @__PURE__ */ n.jsxs(u.Button, { type: "button", variant: "outline", size: "sm", disabled: c.length === 0, children: [
          /* @__PURE__ */ n.jsx(te, {}),
          " ",
          x("Add block")
        ] }) }),
        /* @__PURE__ */ n.jsx(u.DropdownMenuContent, { align: "start", children: c.map((m) => /* @__PURE__ */ n.jsx(u.DropdownMenuItem, { onSelect: () => t([...l, Ne(m.type, m.defaults)]), children: m.label }, m.type)) })
      ] }),
      /* @__PURE__ */ n.jsx(xe, { keys: g.map((m) => m.key), folding: k })
    ] })
  ] });
}
function ge({ label: e, summary: s, badge: t = !1, handle: a, onRemove: r, collapsed: c, onToggle: l, controls: d, hidden: o, onHidden: b }) {
  const g = c ? Ee : Re, k = s ? `${e}: ${s}` : e;
  return /* @__PURE__ */ n.jsxs("div", { className: "cms:flex cms:items-center cms:gap-2", children: [
    /* @__PURE__ */ n.jsx(u.SortableHandle, { ...a, label: x("Move :title", { title: k }) }),
    /* @__PURE__ */ n.jsxs(
      "button",
      {
        type: "button",
        onClick: l,
        "aria-expanded": !c,
        "aria-controls": d,
        className: "cms:flex cms:min-w-0 cms:flex-1 cms:items-center cms:gap-2 cms:rounded-md cms:text-left cms:outline-none cms:focus-visible:ring-2 cms:focus-visible:ring-ring",
        children: [
          /* @__PURE__ */ n.jsx(g, { className: "cms:size-4 cms:shrink-0 cms:text-muted-foreground", "aria-hidden": !0 }),
          t ? /* @__PURE__ */ n.jsx(u.Badge, { variant: "secondary", children: e }) : /* @__PURE__ */ n.jsx("span", { className: "cms:shrink-0 cms:text-sm cms:font-medium", children: e }),
          s && /* @__PURE__ */ n.jsx("span", { className: "cms:truncate cms:text-sm cms:text-muted-foreground", children: s }),
          /* @__PURE__ */ n.jsx("span", { className: "cms:sr-only", children: c ? x("(collapsed)") : "" })
        ]
      }
    ),
    o !== void 0 && /* @__PURE__ */ n.jsxs("label", { className: "cms:flex cms:shrink-0 cms:items-center cms:gap-2 cms:text-sm cms:text-muted-foreground", title: x("Off: kept here, but left out of the page"), children: [
      /* @__PURE__ */ n.jsx(u.Switch, { checked: !o, onCheckedChange: (m) => b(!m), "aria-label": x(":title: visible on site", { title: k }) }),
      x("Visible on site")
    ] }),
    /* @__PURE__ */ n.jsx(
      u.Button,
      {
        type: "button",
        variant: "ghost",
        size: "icon",
        className: "cms:size-8 cms:shrink-0 cms:text-destructive",
        "aria-label": x("Remove :title", { title: k }),
        onClick: r,
        children: /* @__PURE__ */ n.jsx(ne, {})
      }
    )
  ] });
}
export {
  Cs as A,
  Ve as B,
  Re as C,
  de as D,
  Y as E,
  J as F,
  cs as G,
  ze as H,
  fe as I,
  B as J,
  rs as K,
  ce as L,
  $s as M,
  Ds as O,
  H as R,
  Ke as S,
  Es as a,
  P as b,
  Ue as c,
  Fs as d,
  Je as e,
  ls as f,
  As as g,
  Is as h,
  Rs as i,
  Ls as j,
  as as k,
  Os as l,
  ts as m,
  Ss as n,
  ns as o,
  Ps as p,
  qs as q,
  Ts as r,
  Hs as s,
  Ms as t,
  We as u,
  Ge as v,
  zs as w,
  Xe as x,
  Ye as y,
  q as z
};
