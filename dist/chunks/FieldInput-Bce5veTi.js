import { j as n, t as x, k as be } from "./admin-BZq1ckGx.js";
import { c as M, _, u as m } from "./ui-BzV6lfEf.js";
import { E as se } from "./EntriesPicker-BboEvnWf.js";
import { F as R } from "./FieldError-D3Q2X0_a.js";
import { c as A, T as je, o as ve, d as V, e as ke, g as we, i as te, n as Ne, f as _e, l as E, h as K, j as $e, L as Se, s as Ae, b as Ce, k as Te, m as Ie, p as Oe } from "./TermsPicker-B73vRtAy.js";
import { P as ne } from "./plus-Cn7AaagX.js";
import { T as re } from "./trash-Djw7mwln.js";
import { C as Re } from "./chevron-right-1BqdTUoX.js";
const ae = {
  name: "chevron-down",
  size: 24,
  node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
};
ae.node;
const Ee = M(ae);
const ce = {
  name: "chevrons-down-up",
  size: 24,
  node: [
    ["path", { d: "m7 20 5-5 5 5", key: "13a0gw" }],
    ["path", { d: "m7 4 5 5 5-5", key: "1kwcof" }]
  ]
};
ce.node;
const Le = M(ce);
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
const Fe = M(le), He = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
function C(e) {
  return e.replace(/[&<>"']/g, (s) => He[s] ?? s);
}
function De(e) {
  return /[\u0000- \u007f]/.test(e) ? !1 : /^(https?:\/\/[^/]|mailto:|tel:|\/(?![/\\])|#)/i.test(e);
}
const B = new RegExp("`([^`\\n]+)`|\\[([^\\]\\n]+)\\]\\(((?:[^()\\s]|\\([^()\\s]*\\))+)\\)|\\*\\*(?=\\S)(.+?)(?<=\\S)\\*\\*|\\*(?=[^\\s*])([^*\\n]+?)(?<=\\S)\\*");
function I(e, s = !1) {
  let t = "", a = e;
  for (let r = B.exec(a); r !== null; r = B.exec(a)) {
    t += C(a.slice(0, r.index));
    const [l, c, d, o, j, y] = r;
    c !== void 0 ? t += `<code>${C(c)}</code>` : d !== void 0 && o !== void 0 ? t += s || !De(o) ? I(d, s) : `<a href="${C(o)}" target="_blank" rel="noopener noreferrer">${I(d, !0)}</a>` : j !== void 0 ? t += `<strong>${I(j, s)}</strong>` : y !== void 0 ? t += `<em>${I(y, s)}</em>` : t += C(l), a = a.slice(r.index + l.length);
  }
  return t + C(a);
}
const Me = ["text", "number"], Pe = ["group", "repeater", "flexible"], qe = ["placeholder", "prefix", "suffix"];
function O(e) {
  return typeof e == "string" && e.trim() !== "" ? e.trim() : null;
}
function oe(e) {
  return { hint: O(e.hint), tooltip: O(e.hint_tooltip) };
}
function ie(e) {
  return Me.includes(e.type) ? { prefix: O(e.config?.prefix), suffix: O(e.config?.suffix) } : { prefix: null, suffix: null };
}
function G({ field: e, id: s, label: t, maxWidth: a = "cms:max-w-[60%]" }) {
  const { hint: r, tooltip: l } = oe(e);
  return r === null && l === null ? null : /* @__PURE__ */ n.jsxs("span", { className: `cms:ml-auto cms:flex ${a} cms:min-w-0 cms:shrink-0 cms:items-center cms:gap-1 cms:text-xs cms:leading-none cms:text-muted-foreground`, children: [
    r !== null && /* @__PURE__ */ n.jsx("span", { id: `${s}-hint`, className: "cms:min-w-0 cms:truncate cms:py-0.5", title: r, children: r }),
    l !== null && /* @__PURE__ */ n.jsxs(m.Tooltip, { children: [
      /* @__PURE__ */ n.jsx(m.TooltipTrigger, { asChild: !0, children: /* @__PURE__ */ n.jsx(
        "button",
        {
          type: "button",
          "aria-label": x("More about :field", { field: t }),
          className: "cms:-m-1 cms:inline-flex cms:shrink-0 cms:rounded-full cms:p-1 cms:text-muted-foreground cms:outline-none cms:hover:text-foreground cms:focus-visible:ring-2 cms:focus-visible:ring-ring",
          children: /* @__PURE__ */ n.jsx(Fe, { className: "cms:size-3.5", "aria-hidden": !0 })
        }
      ) }),
      /* @__PURE__ */ n.jsx(m.TooltipContent, { className: "cms:max-w-xs cms:text-left cms:whitespace-pre-line", children: l })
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
function U({ prefix: e, suffix: s, id: t, className: a = "", children: r }) {
  if (e === null && s === null) return /* @__PURE__ */ n.jsx(n.Fragment, { children: r });
  const l = "cms:flex cms:shrink-0 cms:items-center cms:bg-muted/60 cms:px-3 cms:text-sm cms:whitespace-nowrap cms:text-muted-foreground cms:select-none";
  return /* @__PURE__ */ n.jsxs("div", { "data-slot": "input-group", className: `cms:flex cms:h-10 cms:w-full cms:min-w-0 cms:items-stretch cms:overflow-hidden cms:rounded-md cms:border cms:border-input/80 cms:bg-card cms:shadow-xs cms:transition-[border-color,box-shadow] cms:duration-150 cms:hover:border-ring/45 cms:focus-within:border-ring/70 cms:focus-within:ring-4 cms:focus-within:ring-ring-glow cms:has-[[aria-invalid=true]]:border-destructive cms:has-[[aria-invalid=true]]:ring-destructive/20 cms:has-disabled:cursor-not-allowed cms:has-disabled:opacity-50 cms:has-[[readonly]]:bg-muted/30 cms:dark:bg-input/20 ${a}`.trim(), children: [
    e !== null && /* @__PURE__ */ n.jsx("span", { id: `${t}-prefix`, className: `${l} cms:border-r cms:border-input/80`, children: e }),
    r,
    s !== null && /* @__PURE__ */ n.jsx("span", { id: `${t}-suffix`, className: `${l} cms:border-l cms:border-input/80`, children: s })
  ] });
}
const W = "cms:h-full cms:min-w-0 cms:flex-1 cms:rounded-none cms:border-0 cms:bg-transparent cms:shadow-none cms:hover:border-0 cms:focus-visible:ring-0 cms:aria-invalid:ring-0 cms:disabled:opacity-100 cms:dark:bg-transparent", me = (e, s = {}) => e.replace(/:([A-Za-z_]+)/g, (t, a) => s[a] ?? t), Ss = 5;
let Be = 0;
const P = () => `f${++Be}`;
function Ge(e) {
  return e.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").replace(/^[0-9_]+/, "").slice(0, 64);
}
function Ue(e) {
  return e.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9_]+/g, "_").replace(/^[0-9_]+/, "").replace(/_{2,}/g, "_").slice(0, 64);
}
function ue(e, s) {
  const t = new Set(s.map((l) => l.handle)), a = Ge(e) || "field";
  let r = a;
  for (let l = 2; t.has(r); l++)
    r = `${a}_${l}`;
  return r;
}
function We(e) {
  return (e ?? []).map(({ fields: s, ...t }) => ({
    ...t,
    key: P(),
    fields: We(s),
    handleTouched: !0,
    savedHandle: t.handle
  }));
}
function Xe(e, s) {
  return e.map(({ key: t, handleTouched: a, savedHandle: r, fields: l, ...c }) => ({
    ...c,
    validation: (c.validation ?? []).map((d) => d.trim()).filter((d) => d !== ""),
    ...s(c.type) ? { fields: Xe(l, s) } : {}
  }));
}
function As(e, s, t) {
  return { key: P(), type: e, label: s, handle: ue(s, t), required: !1, config: {}, fields: [], handleTouched: !1 };
}
function Cs(e) {
  return e.type !== "fieldset" && e.savedHandle !== void 0 && e.savedHandle !== "" && e.handle !== e.savedHandle ? e.savedHandle : null;
}
function Ye(e) {
  return e.map((s) => ({ ...s, savedHandle: s.handle, fields: Ye(s.fields) }));
}
function Ts(e, s, t) {
  if (e.handleTouched) return { ...e, label: s };
  const a = t.filter((r) => r.key !== e.key);
  return { ...e, label: s, handle: ue(s || e.type, a) };
}
function Je(e, s) {
  const t = `${s}.`, a = {};
  for (const [r, l] of Object.entries(e))
    r.startsWith(t) && (a[r.slice(t.length)] = l);
  return a;
}
function q(e, s) {
  const t = e[s];
  return { ...Je(e, s), ...t !== void 0 ? { "": t } : {} };
}
function Is(e, s) {
  return Object.keys(e).filter((t) => t === s || t.startsWith(`${s}.`));
}
function Os(e, s) {
  return Object.keys(e).some((t) => t === s || t.startsWith(`${s}.`));
}
function Rs(e, s) {
  return s.filter((t) => t.key !== e.key && t.handle !== "" && t.type !== "fieldset");
}
function Es(e, s, t, a = me) {
  return e.type === "fieldset" ? null : t?.includes(e.handle) ? a('":handle" is used by the content itself; choose another handle.', { handle: e.handle }) : e.handle !== "" && s.some((r) => r.key !== e.key && r.type !== "fieldset" && r.handle === e.handle) ? a('There is already a field ":handle" here.', { handle: e.handle }) : null;
}
function Ls(e, s) {
  return typeof e.translatable == "boolean" ? e.translatable : s;
}
function Fs(e, s, t) {
  return { ...e, translatable: s === t ? null : s };
}
function Ze(e, s, t = []) {
  const a = /* @__PURE__ */ new Set([...s.map((c) => c.handle), ...t]), r = `${(Ue(e) || "field").slice(0, 56)}_copy`;
  let l = r;
  for (let c = 2; a.has(l); c++)
    l = `${r}_${c}`;
  return l;
}
function de(e) {
  const { key: s, savedHandle: t, fields: a, ...r } = e;
  return { ...structuredClone(r), key: P(), fields: a.map(de) };
}
function Hs(e, s, t = [], a = me) {
  const r = e[s];
  if (r === void 0) return null;
  const l = r.label || r.handle, c = {
    ...de(r),
    label: a(":label (copy)", { label: l }),
    handle: r.type === "fieldset" ? r.handle : Ze(r.handle, e, t),
    handleTouched: !0
  };
  return { fields: [...e.slice(0, s + 1), c, ...e.slice(s + 1)], copy: c };
}
function Qe(e, s) {
  const t = e.condition;
  return !t || "rules" in t ? null : (t.operator === "filled" || t.operator === "equals" && (t.value === !0 || t.value === "true")) && s.some((r) => r.handle === t.field && r.type === "toggle") ? t.field : null;
}
function Ds(e) {
  const s = (c) => c.type === "number" || c.type === "text" && (c.instructions ?? "").length <= 60, t = (c) => c.type === "text" && qe.includes(c.handle), a = {}, r = [];
  for (const c of e) {
    const d = Qe(c, e);
    d === null ? r.push(c) : (a[d] ??= []).push(c);
  }
  const l = r.filter((c) => !t(c));
  return { options: l.filter((c) => !s(c)), limits: l.filter(s), appearance: r.filter(t), dependents: a };
}
const es = ["html", "css", "javascript", "json", "plain"];
function ss(e) {
  const s = e.config?.language;
  return typeof s == "string" && es.includes(s) ? s : "plain";
}
const Ms = [
  { value: "equals", label: "is", needsValue: !0 },
  { value: "not_equals", label: "is not", needsValue: !0 },
  { value: "filled", label: "is filled in", needsValue: !1 },
  { value: "empty", label: "is empty", needsValue: !1 }
];
function X(e) {
  return e === !0 ? "true" : e === !1 ? "false" : typeof e == "string" || typeof e == "number" ? String(e) : "";
}
function ts(e) {
  return e ? "rules" in e ? Array.isArray(e.rules) ? e.rules : [] : [e] : [];
}
function ns(e) {
  return e && "rules" in e && e.match === "any" ? "any" : "all";
}
function Ps(e, s) {
  return e.length === 0 ? null : e.length === 1 ? e[0] : { match: s, rules: e };
}
function Y(e, s) {
  const t = s[e.field], a = t != null && t !== "" && t !== !1 && !(Array.isArray(t) && t.length === 0), r = (Array.isArray(t) ? t : [t]).map(X).includes(X(e.value));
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
function fe(e, s) {
  const t = ts(e.condition);
  return t.length === 0 ? !0 : ns(e.condition) === "any" ? t.some((a) => Y(a, s)) : t.every((a) => Y(a, s));
}
function qs(e) {
  const s = e?.config ?? {};
  switch (e?.type) {
    case "select": {
      const t = (Array.isArray(s.options) ? s.options : []).flatMap((a) => {
        if (typeof a == "string" && a !== "") return [{ value: a, label: a }];
        if (a && typeof a == "object" && typeof a.value == "string" && a.value !== "") {
          const { value: r, label: l } = a;
          return [{ value: r, label: typeof l == "string" && l !== "" ? l : r }];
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
function zs(e) {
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
  return e.filter((a) => fe(a, t)).flatMap((a) => a.type === "group" && a.fields ? rs(a.fields, t[a.handle]) : [t[a.handle]]);
}
const as = [25, 33, 50, 66, 75, 100];
function cs(e) {
  return as.find((s) => s === e.width) ?? 100;
}
function ls(e = "cms:gap-x-4 cms:gap-y-6") {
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
function J(e) {
  return `cms:col-span-12 cms:min-w-0 ${os[cs(e)]}`.trim();
}
function Vs(e, s) {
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
const H = _.createContext(!1), D = _.createContext({});
function is({ shared: e = !1, disabled: s = !1, children: t }) {
  const a = _.useContext(H) || e || s, r = _.useContext(D);
  return /* @__PURE__ */ n.jsx(H.Provider, { value: a, children: /* @__PURE__ */ n.jsx(D.Provider, { value: e ? { ...r, content: r.shared ?? r.content } : r, children: t }) });
}
const ms = ["repeater", "group", "flexible", "link", "media", "rich_text", "entries"];
function pe(e) {
  if (e.label) return e.label;
  const s = e.handle.replace(/_/g, " ");
  return s.charAt(0).toUpperCase() + s.slice(1);
}
function Z({ field: e, value: s, onChange: t, errors: a, id: r, content: l = !1, fill: c = !1, marker: d = null, shared: o = e.shared === !0 }) {
  const j = pe(e), y = ms.includes(e.type) || ["select", "terms"].includes(e.type) && e.config?.multiple === !0, k = a[""] !== void 0, i = Pe.includes(e.type), p = e.instructions && e.instructions.trim() !== "" ? /* @__PURE__ */ n.jsx(ze, { id: `${r}-help`, text: e.instructions }) : null, u = o ? /* @__PURE__ */ n.jsx(Ke, { id: `${r}-shared` }) : null, { hint: b } = oe(e), { prefix: f, suffix: g } = ie(e), w = ["text", "textarea", "code"].includes(e.type) ? S(e, "max") : void 0, v = w !== void 0 ? /* @__PURE__ */ n.jsx(us, { id: `${r}-count`, length: typeof s == "string" ? [...s].length : 0, max: w }) : null, N = [b && `${r}-hint`, f && `${r}-prefix`, g && `${r}-suffix`, p && `${r}-help`, u && `${r}-shared`, v && `${r}-count`, k && `${r}-error`].filter(Boolean).join(" ") || void 0, h = /* @__PURE__ */ n.jsx(R, { message: a[""], id: `${r}-error` });
  return /* @__PURE__ */ n.jsxs(
    "div",
    {
      className: "cms:flex cms:min-w-0 cms:flex-col cms:gap-2",
      ...y ? { role: "group", "aria-labelledby": `${r}-label`, ...k ? { "aria-invalid": !0 } : {}, ...k || p || u ? { "aria-describedby": [p && `${r}-help`, u && `${r}-shared`, k && `${r}-error`].filter(Boolean).join(" ") } : {} } : {},
      children: [
        e.type === "toggle" ? /* @__PURE__ */ n.jsxs("div", { className: "cms:flex cms:min-w-0 cms:items-center cms:gap-3", children: [
          /* @__PURE__ */ n.jsx(m.Switch, { id: r, checked: s === !0, "aria-describedby": N, onCheckedChange: ($) => t($) }),
          /* @__PURE__ */ n.jsx(m.Label, { htmlFor: r, className: "cms:min-w-0", children: j }),
          d,
          /* @__PURE__ */ n.jsx(G, { field: e, id: r, label: j })
        ] }) : /* @__PURE__ */ n.jsxs("div", { className: "cms:flex cms:min-h-4 cms:min-w-0 cms:items-center cms:gap-2", children: [
          /* @__PURE__ */ n.jsxs(m.Label, { id: `${r}-label`, htmlFor: y ? void 0 : r, className: "cms:min-w-0", children: [
            j,
            e.required && /* @__PURE__ */ n.jsx("span", { className: "cms:text-destructive", children: " *" }),
            d
          ] }),
          /* @__PURE__ */ n.jsx(G, { field: e, id: r, label: j })
        ] }),
        i && (p || u) && /* @__PURE__ */ n.jsxs("div", { className: `${Q} cms:-mt-1`, children: [
          p,
          u
        ] }),
        /* @__PURE__ */ n.jsx(is, { shared: o, children: /* @__PURE__ */ n.jsx(ds, { field: e, value: s, onChange: t, errors: a, id: r, content: l, fill: c, describedBy: N }) }),
        (!i && (p || u) || k || v) && /* @__PURE__ */ n.jsxs("div", { className: "cms:-mt-1 cms:flex cms:min-w-0 cms:items-start cms:gap-3", children: [
          /* @__PURE__ */ n.jsxs("div", { className: `${Q} cms:flex-1`, children: [
            !i && p,
            !i && u,
            h
          ] }),
          v
        ] })
      ]
    }
  );
}
const Q = "cms:flex cms:min-w-0 cms:flex-col cms:gap-0.5 cms:empty:hidden";
function us({ id: e, length: s, max: t }) {
  const a = s > t;
  return /* @__PURE__ */ n.jsxs("p", { id: e, className: `cms:ml-auto cms:shrink-0 cms:text-xs cms:leading-[1.4] cms:tabular-nums ${a ? "cms:font-medium cms:text-destructive" : "cms:text-muted-foreground"}`, children: [
    s,
    " / ",
    t,
    a && /* @__PURE__ */ n.jsxs("span", { children: [
      " · ",
      x(":count too many", { count: s - t })
    ] })
  ] });
}
function ds({ field: e, value: s, onChange: t, errors: a, id: r, content: l, fill: c = !1, describedBy: d }) {
  const o = a[""] !== void 0, j = _.useContext(H), { content: y } = _.useContext(D), { prefix: k, suffix: i } = ie(e), p = k !== null || i !== null;
  switch (e.type) {
    case "toggle":
      return null;
    case "file":
      return /* @__PURE__ */ n.jsx("p", { className: "cms:text-sm cms:text-muted-foreground", children: x("Visitors attach a file here when they send a form.") });
    case "textarea":
      return /* @__PURE__ */ n.jsx(
        m.Textarea,
        {
          id: r,
          dir: "auto",
          "aria-invalid": o,
          "aria-describedby": d,
          value: typeof s == "string" ? s : "",
          rows: S(e, "rows") ?? 4,
          placeholder: T(e, "placeholder"),
          onChange: (u) => t(u.target.value)
        }
      );
    case "code":
      return /* @__PURE__ */ n.jsx(
        m.CodeEditor,
        {
          id: r,
          "aria-labelledby": `${r}-label`,
          "aria-describedby": d,
          invalid: o,
          language: ss(e),
          value: typeof s == "string" ? s : "",
          placeholder: T(e, "placeholder"),
          onChange: (u) => t(u)
        }
      );
    case "rich_text":
      return /* @__PURE__ */ n.jsx(m.RichTextEditor, { disabled: j, direction: y, id: r, labelledBy: `${r}-label`, invalid: o, imageStyles: e.imageStyles, value: typeof s == "string" ? s : "", onChange: t, audienceControls: !0 }, String(j));
    case "number": {
      const u = we(s);
      return /* @__PURE__ */ n.jsxs("div", { className: "cms:flex cms:flex-wrap cms:items-center cms:gap-3", children: [
        /* @__PURE__ */ n.jsx(U, { prefix: k, suffix: i, id: r, className: c ? "" : "cms:max-w-64", children: /* @__PURE__ */ n.jsx(
          m.Input,
          {
            id: r,
            type: "number",
            className: p ? W : c ? "cms:w-full" : "cms:max-w-48",
            placeholder: T(e, "placeholder"),
            "aria-invalid": o,
            "aria-describedby": [d, u && `${r}-grouped`].filter(Boolean).join(" ") || void 0,
            value: typeof s == "number" ? String(s) : typeof s == "string" ? s : "",
            min: S(e, "min"),
            max: S(e, "max"),
            step: S(e, "step") ?? "any",
            onChange: (b) => t(b.target.value === "" ? null : Number(b.target.value))
          }
        ) }),
        u && /* @__PURE__ */ n.jsx("span", { id: `${r}-grouped`, className: "cms:text-sm cms:tabular-nums cms:text-muted-foreground", children: u })
      ] });
    }
    case "date": {
      const u = e.config?.time === !0;
      return /* @__PURE__ */ n.jsx(
        m.DatePicker,
        {
          id: r,
          withTime: u,
          invalid: o,
          required: e.required === !0,
          value: V(ke(s, u)),
          onChange: (b) => t(V(b ?? ""))
        }
      );
    }
    case "select":
      return e.config?.multiple === !0 ? /* @__PURE__ */ n.jsx(
        ps,
        {
          options: F(e),
          value: Array.isArray(s) ? s.map(String) : [],
          onChange: t,
          invalid: o,
          empty: typeof e.config?.empty == "string" ? e.config.empty : void 0,
          inTickOrder: e.config?.in_tick_order === !0
        }
      ) : /* @__PURE__ */ n.jsx(
        fs,
        {
          options: F(e),
          value: typeof s == "string" ? s : null,
          onChange: t,
          id: r,
          fill: c,
          empty: ve(F(e), e.required === !0, typeof e.config?.default == "string" && e.config.default !== "", typeof s == "string" && s !== "")
        }
      );
    case "terms": {
      const u = e.config?.multiple === !0, b = Array.isArray(s) ? s.filter((f) => typeof f == "number") : typeof s == "number" ? s : null;
      return /* @__PURE__ */ n.jsx(
        je,
        {
          id: r,
          taxonomy: typeof e.taxonomy == "string" ? e.taxonomy : null,
          multiple: u,
          max: S(e, "max") ?? null,
          required: e.required === !0,
          invalid: o,
          value: u ? Array.isArray(b) ? b : [] : typeof b == "number" ? b : null,
          onChange: t
        }
      );
    }
    case "entries":
      return /* @__PURE__ */ n.jsx(
        se,
        {
          id: r,
          invalid: o,
          multiple: e.config?.multiple === !0,
          max: S(e, "max") ?? null,
          collections: e.collections ?? [],
          onChange: t,
          value: typeof s == "number" || Array.isArray(s) && s.every((u) => typeof u == "number") ? s : null
        }
      );
    case "link":
      return /* @__PURE__ */ n.jsx(
        xs,
        {
          label: pe(e),
          value: A(s),
          onChange: t,
          errors: a,
          id: r,
          collections: e.collections ?? [],
          placeholder: T(e, "placeholder"),
          describedBy: d
        }
      );
    case "media":
      return /* @__PURE__ */ n.jsx(
        m.MediaPickerInput,
        {
          id: r,
          invalid: o,
          disabled: !1,
          multiple: e.config?.multiple === !0,
          max: S(e, "max") ?? null,
          types: Array.isArray(e.config?.types) ? e.config.types : [],
          value: typeof s == "number" || Array.isArray(s) && s.every((u) => typeof u == "number") ? s : null,
          onChange: t
        }
      );
    case "group":
      return /* @__PURE__ */ n.jsx(z, { fields: e.fields ?? [], value: A(s), onChange: t, errors: a, id: r, content: l });
    case "repeater":
      return /* @__PURE__ */ n.jsx(gs, { field: e, value: Array.isArray(s) ? s : [], onChange: t, errors: a, id: r, content: l });
    case "flexible":
      return /* @__PURE__ */ n.jsx(ys, { field: e, value: Array.isArray(s) ? s : [], onChange: t, errors: a, id: r });
    default: {
      const u = be(e.type);
      return u ? /* @__PURE__ */ n.jsx(u, { field: e, value: s, onChange: t, errors: a, id: r, describedBy: d }) : /* @__PURE__ */ n.jsx(U, { prefix: k, suffix: i, id: r, children: /* @__PURE__ */ n.jsx(
        m.Input,
        {
          id: r,
          dir: "auto",
          "aria-invalid": o,
          "aria-describedby": d,
          className: p ? W : void 0,
          value: typeof s == "string" ? s : "",
          placeholder: T(e, "placeholder"),
          onChange: (b) => t(b.target.value)
        }
      ) });
    }
  }
}
function S(e, s) {
  const t = e.config?.[s];
  return typeof t == "number" ? t : void 0;
}
function T(e, s) {
  const t = e.config?.[s];
  return typeof t == "string" ? t : void 0;
}
function z({ fields: e, value: s, onChange: t, errors: a, id: r, content: l, bare: c = !1 }) {
  const d = /* @__PURE__ */ n.jsx("div", { className: ls(c ? void 0 : "cms:gap-4"), children: e.filter((o) => fe(o, s)).map((o) => o.shared ? (
    // Greyed out, with where to edit it under it.
    /* @__PURE__ */ n.jsx("fieldset", { disabled: !0, className: `cms:flex cms:flex-col cms:gap-1 cms:opacity-60 ${J(o)}`, children: /* @__PURE__ */ n.jsx(Z, { id: `${r}-${o.handle}`, field: o, value: s[o.handle], content: l, errors: {}, onChange: () => {
    }, shared: !0 }) }, o.handle)
  ) : /* @__PURE__ */ n.jsx("div", { className: J(o), children: /* @__PURE__ */ n.jsx(
    Z,
    {
      id: `${r}-${o.handle}`,
      field: o,
      value: s[o.handle],
      content: l,
      errors: q(a, o.handle),
      onChange: (j) => t({ ...s, [o.handle]: j })
    }
  ) }, o.handle)) });
  return c ? d : /* @__PURE__ */ n.jsx("div", { className: "cms:rounded-lg cms:border cms:p-4", children: d });
}
function fs({ options: e, value: s, onChange: t, id: a, empty: r, fill: l = !1 }) {
  return /* @__PURE__ */ n.jsxs(m.Select, { value: s ?? L, onValueChange: (c) => t(c === L ? null : c), children: [
    /* @__PURE__ */ n.jsx(m.SelectTrigger, { id: a, className: l ? "cms:w-full" : "cms:w-full cms:max-w-sm", children: /* @__PURE__ */ n.jsx(m.SelectValue, {}) }),
    /* @__PURE__ */ n.jsxs(m.SelectContent, { children: [
      r && /* @__PURE__ */ n.jsx(m.SelectItem, { value: L, children: x("None") }),
      e.map((c) => /* @__PURE__ */ n.jsx(m.SelectItem, { value: c.value, children: c.label }, c.value))
    ] })
  ] });
}
function ps({ options: e, value: s, onChange: t, empty: a, inTickOrder: r = !1, invalid: l = !1 }) {
  return e.length === 0 ? /* @__PURE__ */ n.jsx("p", { className: "cms:text-sm cms:text-muted-foreground", children: a ?? x("Nothing to choose from yet.") }) : /* @__PURE__ */ n.jsx("div", { className: "cms:flex cms:flex-col cms:gap-2", children: e.map((c) => /* @__PURE__ */ n.jsxs("label", { className: "cms:flex cms:items-center cms:gap-2 cms:text-sm", children: [
    /* @__PURE__ */ n.jsx(
      m.Checkbox,
      {
        checked: s.includes(c.value),
        "aria-invalid": l || void 0,
        onCheckedChange: (d) => t(d ? r ? [...s.filter((o) => o !== c.value), c.value] : e.map((o) => o.value).filter((o) => o === c.value || s.includes(o)) : s.filter((o) => o !== c.value))
      }
    ),
    c.label,
    r && s.includes(c.value) && /* @__PURE__ */ n.jsxs("span", { className: "cms:text-xs cms:text-muted-foreground", "aria-label": `number ${s.indexOf(c.value) + 1}`, children: [
      "#",
      s.indexOf(c.value) + 1
    ] })
  ] }, c.value)) });
}
function hs(e) {
  return { url: x("Link"), entry: x("Entry"), term: x("Term"), listing: x("Listing") }[e];
}
function xs({ label: e, value: s, onChange: t, errors: a, id: r, collections: l, placeholder: c, describedBy: d }) {
  const [o, j] = _.useState(E(s.type) ?? "url"), y = E(s.type) ?? o, k = _.useRef({}), i = _.useRef(Object.keys(s).length === 0), [p, u] = _.useState(!1), b = typeof s.new_tab == "boolean" ? s.new_tab : i.current && !p && K(y), f = (h) => t(Oe({ ...s, type: y, new_tab: b, ...h })), g = (h) => {
    if (h === y) return;
    const $ = Ie(s, y, h, k.current);
    k.current = $.remembered, j(h), t($.value === null || !i.current || p ? $.value : { ...$.value, new_tab: K(h) });
  }, w = $e(s.rel), v = Te[y], N = a[v] ?? a.url ?? a.label ?? a.type ?? a.rel;
  return /* @__PURE__ */ n.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
    /* @__PURE__ */ n.jsxs("div", { className: "cms:grid cms:gap-2 cms:md:grid-cols-[10rem_1fr] cms:md:items-start", children: [
      /* @__PURE__ */ n.jsxs(m.Select, { value: y, onValueChange: (h) => g(E(h) ?? "url"), children: [
        /* @__PURE__ */ n.jsx(m.SelectTrigger, { "aria-label": x(":field: link to", { field: e }), className: "cms:w-full", children: /* @__PURE__ */ n.jsx(m.SelectValue, {}) }),
        /* @__PURE__ */ n.jsx(m.SelectContent, { children: Se.map((h) => /* @__PURE__ */ n.jsx(m.SelectItem, { value: h, children: hs(h) }, h)) })
      ] }),
      y === "url" && /* @__PURE__ */ n.jsx(
        m.Input,
        {
          id: r,
          "aria-label": x(":field: address", { field: e }),
          placeholder: c || x("https://… or /about"),
          "aria-describedby": d,
          value: typeof s.url == "string" ? s.url : "",
          onChange: (h) => f({ url: h.target.value }),
          "aria-invalid": a.url !== void 0
        }
      ),
      y === "entry" && /* @__PURE__ */ n.jsx(
        se,
        {
          id: r,
          invalid: a.entry_id !== void 0,
          multiple: !1,
          max: null,
          collections: l,
          value: typeof s.entry_id == "number" ? s.entry_id : null,
          onChange: (h) => f({ entry_id: typeof h == "number" ? h : void 0 })
        }
      ),
      (y === "term" || y === "listing") && /* @__PURE__ */ n.jsx(
        m.LinkSourcePicker,
        {
          id: r,
          source: y,
          label: x(":field: search", { field: e }),
          invalid: a[v] !== void 0,
          value: typeof s[v] == "number" ? s[v] : null,
          onChange: (h) => f({ [v]: h?.id ?? void 0 })
        }
      )
    ] }),
    /* @__PURE__ */ n.jsx(
      m.Input,
      {
        dir: "auto",
        "aria-label": x(":field: link text", { field: e }),
        placeholder: y === "url" ? x("Link text") : x("Link text (its title)"),
        value: typeof s.label == "string" ? s.label : "",
        onChange: (h) => f({ label: h.target.value })
      }
    ),
    /* @__PURE__ */ n.jsx(
      m.LinkAttributes,
      {
        label: x(":field: link attributes", { field: e }),
        newTab: b,
        rel: w,
        onNewTabChange: (h) => {
          u(!0), f({ new_tab: h });
        },
        onRelChange: (h) => f({ rel: h.length === 0 ? void 0 : h })
      }
    ),
    /* @__PURE__ */ n.jsx(R, { message: N })
  ] });
}
function ee(e, s) {
  return !s && (e.fields ?? []).every((t) => t.type === "text");
}
function he(e) {
  const s = _.useRef([]);
  return s.current = Ae(s.current, e), {
    keys: s.current,
    remove: (t) => {
      s.current = s.current.filter((a, r) => r !== t);
    },
    move: (t, a) => {
      s.current = m.moveItem(s.current, t, a);
    }
  };
}
function xe() {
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
function ge({ keys: e, folding: s }) {
  if (e.length < 2) return null;
  const t = s.anyOpen(e);
  return /* @__PURE__ */ n.jsxs(m.Button, { type: "button", variant: "ghost", size: "sm", onClick: () => s.setAll(e, t), children: [
    t ? /* @__PURE__ */ n.jsx(Le, {}) : /* @__PURE__ */ n.jsx(Ce, {}),
    " ",
    t ? x("Collapse all") : x("Expand all")
  ] });
}
function gs({ field: e, value: s, onChange: t, errors: a, id: r, content: l = !1 }) {
  const c = e.fields ?? [], d = s.map(A), o = he(d.length), j = (f, g) => t(d.map((w, v) => v === f ? g : w)), y = (f) => {
    o.remove(f), t(d.filter((g, w) => w !== f));
  }, i = (typeof e.config?.item_label == "string" && e.config.item_label !== "" ? e.config.item_label : null) ?? (e.label ? e.label.toLowerCase().replace(/s$/, "") : x("row")), p = i.charAt(0).toUpperCase() + i.slice(1), u = d.map((f, g) => ({ row: f, index: g, key: o.keys[g] ?? String(g) })), b = xe();
  return /* @__PURE__ */ n.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
    /* @__PURE__ */ n.jsx(
      m.SortableList,
      {
        items: u,
        getId: (f) => f.key,
        getLabel: (f) => `${i} ${f.index + 1}`,
        onReorder: (f, g, w) => {
          o.move(g, w), t(f.map((v) => v.row));
        },
        children: ({ row: f, index: g, key: w }, { handle: v }) => ee(e, l) ? /* @__PURE__ */ n.jsxs("div", { className: "cms:flex cms:items-start cms:gap-2", children: [
          /* @__PURE__ */ n.jsx(m.SortableHandle, { ...v, label: x("Move :item :number", { item: i, number: g + 1 }), className: "cms:mt-1" }),
          c.map((N) => /* @__PURE__ */ n.jsxs("div", { className: "cms:flex cms:flex-1 cms:flex-col cms:gap-1", children: [
            /* @__PURE__ */ n.jsx(
              m.Input,
              {
                dir: "auto",
                "aria-label": N.label || N.handle,
                placeholder: N.label || N.handle,
                value: typeof f[N.handle] == "string" ? f[N.handle] : "",
                onChange: (h) => j(g, { ...f, [N.handle]: h.target.value })
              }
            ),
            /* @__PURE__ */ n.jsx(R, { message: a[`${g}.${N.handle}`] })
          ] }, N.handle)),
          /* @__PURE__ */ n.jsx(m.Button, { type: "button", variant: "ghost", size: "icon", "aria-label": x("Remove :item :number", { item: i, number: g + 1 }), onClick: () => y(g), children: /* @__PURE__ */ n.jsx(re, {}) })
        ] }) : (() => {
          const N = q(a, String(g)), h = b.isCollapsed(w, Object.keys(N).length > 0);
          return /* @__PURE__ */ n.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
            /* @__PURE__ */ n.jsx(
              ye,
              {
                label: `${p} ${g + 1}`,
                summary: te(c, f),
                handle: v,
                onRemove: () => y(g),
                collapsed: h,
                onToggle: () => b.toggle(w),
                controls: `${r}-${g}-fields`,
                hidden: l ? f._hidden === !0 : void 0,
                onHidden: ($) => j(g, { ...f, _hidden: $ })
              }
            ),
            /* @__PURE__ */ n.jsx("div", { id: `${r}-${g}-fields`, hidden: h, children: !h && /* @__PURE__ */ n.jsx(z, { fields: c, value: f, onChange: ($) => j(g, $), errors: N, id: `${r}-${g}`, content: l }) })
          ] });
        })()
      }
    ),
    /* @__PURE__ */ n.jsxs("div", { className: "cms:flex cms:flex-wrap cms:items-center cms:gap-2", children: [
      /* @__PURE__ */ n.jsxs(m.Button, { type: "button", variant: "outline", size: "sm", onClick: () => t([...d, l ? _e(e.defaults) : {}]), children: [
        /* @__PURE__ */ n.jsx(ne, {}),
        " ",
        x("Add :item", { item: i })
      ] }),
      !ee(e, l) && /* @__PURE__ */ n.jsx(ge, { keys: u.map((f) => f.key), folding: b })
    ] })
  ] });
}
function ys({ field: e, value: s, onChange: t, errors: a, id: r }) {
  const l = e.blocks ?? [], c = s.map(A), d = he(c.length), o = (i, p) => t(c.map((u, b) => b === i ? p : u)), j = (i) => {
    d.remove(i), t(c.filter((p, u) => u !== i));
  }, y = c.map((i, p) => ({ block: i, index: p, key: d.keys[p] ?? String(p) })), k = xe();
  return /* @__PURE__ */ n.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-3", children: [
    /* @__PURE__ */ n.jsx(
      m.SortableList,
      {
        items: y,
        getId: (i) => i.key,
        className: "cms:gap-3",
        getLabel: (i) => x(":type block", { type: l.find((p) => p.type === i.block.type)?.label ?? String(i.block.type) }),
        onReorder: (i, p, u) => {
          d.move(p, u), t(i.map((b) => b.block));
        },
        children: ({ block: i, index: p, key: u }, { handle: b }) => {
          const f = l.find((v) => v.type === i.type), g = q(a, `${p}.values`), w = k.isCollapsed(u, Object.keys(g).length > 0 || a[`${p}.type`] !== void 0);
          return /* @__PURE__ */ n.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
            /* @__PURE__ */ n.jsx(
              ye,
              {
                label: f?.label ?? String(i.type),
                summary: f ? te(f.fields, A(i.values)) : null,
                badge: !0,
                handle: b,
                onRemove: () => j(p),
                collapsed: w,
                onToggle: () => k.toggle(u),
                controls: `${r}-${p}-fields`,
                hidden: i.hidden === !0,
                onHidden: (v) => o(p, { ...i, hidden: v })
              }
            ),
            /* @__PURE__ */ n.jsx("div", { id: `${r}-${p}-fields`, hidden: w, children: w ? null : f ? /* @__PURE__ */ n.jsx(
              z,
              {
                fields: f.fields,
                value: A(i.values),
                onChange: (v) => o(p, { ...i, values: v }),
                errors: g,
                id: `${r}-${p}`,
                content: !0
              }
            ) : /* @__PURE__ */ n.jsx("p", { className: "cms:rounded-lg cms:border cms:p-4 cms:text-sm cms:text-muted-foreground", children: x("This kind of block no longer exists. Its values are kept.") }) }),
            /* @__PURE__ */ n.jsx(R, { message: a[`${p}.type`] })
          ] });
        }
      }
    ),
    /* @__PURE__ */ n.jsxs("div", { className: "cms:flex cms:flex-wrap cms:items-center cms:gap-2", children: [
      /* @__PURE__ */ n.jsxs(m.DropdownMenu, { children: [
        /* @__PURE__ */ n.jsx(m.DropdownMenuTrigger, { asChild: !0, children: /* @__PURE__ */ n.jsxs(m.Button, { type: "button", variant: "outline", size: "sm", disabled: l.length === 0, children: [
          /* @__PURE__ */ n.jsx(ne, {}),
          " ",
          x("Add block")
        ] }) }),
        /* @__PURE__ */ n.jsx(m.DropdownMenuContent, { align: "start", children: l.map((i) => /* @__PURE__ */ n.jsx(m.DropdownMenuItem, { onSelect: () => t([...c, Ne(i.type, i.defaults)]), children: i.label }, i.type)) })
      ] }),
      /* @__PURE__ */ n.jsx(ge, { keys: y.map((i) => i.key), folding: k })
    ] })
  ] });
}
function ye({ label: e, summary: s, badge: t = !1, handle: a, onRemove: r, collapsed: l, onToggle: c, controls: d, hidden: o, onHidden: j }) {
  const y = l ? Re : Ee, k = s ? `${e}: ${s}` : e;
  return /* @__PURE__ */ n.jsxs("div", { className: "cms:flex cms:items-center cms:gap-2", children: [
    /* @__PURE__ */ n.jsx(m.SortableHandle, { ...a, label: x("Move :title", { title: k }) }),
    /* @__PURE__ */ n.jsxs(
      "button",
      {
        type: "button",
        onClick: c,
        "aria-expanded": !l,
        "aria-controls": d,
        className: "cms:flex cms:min-w-0 cms:flex-1 cms:items-center cms:gap-2 cms:rounded-md cms:text-left cms:outline-none cms:focus-visible:ring-2 cms:focus-visible:ring-ring",
        children: [
          /* @__PURE__ */ n.jsx(y, { className: "cms:size-4 cms:shrink-0 cms:text-muted-foreground", "aria-hidden": !0 }),
          t ? /* @__PURE__ */ n.jsx(m.Badge, { variant: "secondary", children: e }) : /* @__PURE__ */ n.jsx("span", { className: "cms:shrink-0 cms:text-sm cms:font-medium", children: e }),
          s && /* @__PURE__ */ n.jsx("span", { className: "cms:truncate cms:text-sm cms:text-muted-foreground", children: s }),
          /* @__PURE__ */ n.jsx("span", { className: "cms:sr-only", children: l ? x("(collapsed)") : "" })
        ]
      }
    ),
    o !== void 0 && /* @__PURE__ */ n.jsxs("label", { className: "cms:flex cms:shrink-0 cms:items-center cms:gap-2 cms:text-sm cms:text-muted-foreground", title: x("Off: kept here, but left out of the page"), children: [
      /* @__PURE__ */ n.jsx(m.Switch, { checked: !o, onCheckedChange: (i) => j(!i), "aria-label": x(":title: visible on site", { title: k }) }),
      x("Visible on site")
    ] }),
    /* @__PURE__ */ n.jsx(
      m.Button,
      {
        type: "button",
        variant: "ghost",
        size: "icon",
        className: "cms:size-8 cms:shrink-0 cms:text-destructive",
        "aria-label": x("Remove :title", { title: k }),
        onClick: r,
        children: /* @__PURE__ */ n.jsx(re, {})
      }
    )
  ] });
}
export {
  Is as A,
  Ve as B,
  Ee as C,
  H as D,
  fe as E,
  Z as F,
  J as G,
  ls as H,
  ze as I,
  is as J,
  pe as K,
  G as L,
  Ss as M,
  rs as N,
  Ms as O,
  oe as P,
  D as R,
  Ke as S,
  Es as a,
  q as b,
  Ue as c,
  Hs as d,
  Je as e,
  cs as f,
  Cs as g,
  Os as h,
  Ls as i,
  Fs as j,
  as as k,
  Rs as l,
  ts as m,
  As as n,
  ns as o,
  qs as p,
  zs as q,
  Ts as r,
  Ds as s,
  Ps as t,
  We as u,
  Ge as v,
  Vs as w,
  Xe as x,
  Ye as y,
  z
};
