import { j as s, t as r, a as q } from "./admin-De86yUnL.js";
import { _ as n, u as p } from "./ui-BzV6lfEf.js";
import { E as G, X as H, r as J } from "./TermsPicker-CYHu3sbM.js";
import { S as W } from "./search-Dj4j-7U0.js";
async function U(i) {
  const m = await fetch(`${q("cms/entries/picker")}?${J(i)}`, { headers: { Accept: "application/json" }, credentials: "same-origin" });
  if (!m.ok) throw new Error(String(m.status));
  const a = await m.json();
  return { items: a.items, unavailable: a.unavailable ?? [] };
}
function Z(i) {
  return i.length < 2 ? i[0] ?? "" : r(":items and :last", { items: i.slice(0, -1).join(", "), last: i[i.length - 1] });
}
function ne({ id: i, value: m, multiple: a, max: g, collections: S, invalid: _, onChange: y, emptyHint: E }) {
  const o = m === null ? [] : Array.isArray(m) ? m : [m], [v, $] = n.useState({}), [f, C] = n.useState(""), [u, d] = n.useState(!1), [j, b] = n.useState(null), [N, A] = n.useState(null), [D, F] = n.useState([]), [K, R] = n.useState(!1), [B, z] = n.useState(!1), [O, P] = n.useState(0), I = n.useRef(null), Q = a && g !== null && o.length >= g, x = `${i}-options`, l = u ? (N ?? []).filter((e) => !o.includes(e.id)) : [], h = l.findIndex((e) => e.id === j), k = n.useRef(!1), V = n.useCallback((e) => {
    e && k.current && (k.current = !1, e.focus());
  }, []), w = o.filter((e) => !v[e]).join(",");
  n.useEffect(() => {
    w !== "" && U({ ids: w.split(",").map(Number), collections: S }).then(({ items: e }) => {
      $((c) => ({ ...c, ...Object.fromEntries(e.map((t) => [t.id, t])) })), R(!1);
    }).catch(() => R(!0));
  }, [w]), n.useEffect(() => {
    if (A(null), !u) return;
    z(!1);
    let e = !0;
    const c = window.setTimeout(() => {
      U({ search: f.trim(), collections: S }).then((t) => {
        e && (A(t.items), F(t.unavailable));
      }).catch(() => {
        e && z(!0);
      });
    }, f.trim() === "" ? 0 : 250);
    return () => {
      e = !1, window.clearTimeout(c);
    };
  }, [f, u, O]);
  const L = (e) => {
    (!a || g !== null && o.length + 1 >= g) && (k.current = !0, d(!1)), $((c) => ({ ...c, [e.id]: e })), y(a ? [...o, e.id] : e.id), b(null), C("");
  }, M = (e) => y(a ? e : e[0] ?? null), T = () => {
    d(!1), b(null);
  }, X = (e) => {
    if (!e.nativeEvent.isComposing) {
      if (e.key === "Escape" && u)
        e.preventDefault(), T();
      else if (e.key === "Enter" && u) {
        e.preventDefault();
        const c = l[h];
        c && L(c);
      } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        if (e.preventDefault(), d(!0), l.length === 0) return;
        const c = e.key === "ArrowDown" ? (h + 1) % l.length : h <= 0 ? l.length - 1 : h - 1, t = l[c];
        if (!t) return;
        b(t.id), document.getElementById(`${x}-${t.id}`)?.scrollIntoView({ block: "nearest" });
      }
    }
  };
  return /* @__PURE__ */ s.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
    o.length > 0 && /* @__PURE__ */ s.jsx(p.SortableList, { items: o, getId: (e) => e, getLabel: (e) => v[e]?.title ?? `Entry #${e}`, onReorder: (e) => M(e), disabled: !a, className: "cms:grid-cols-[minmax(0,1fr)] cms:gap-1", children: (e, { handle: c }) => {
      const t = v[e];
      return /* @__PURE__ */ s.jsxs("div", { className: "cms:flex cms:min-w-0 cms:items-center cms:gap-2 cms:rounded-md cms:border cms:bg-card cms:px-2 cms:py-1 cms:text-sm", children: [
        a && /* @__PURE__ */ s.jsx(p.SortableHandle, { ...c, label: r("Move :title", { title: t?.title ?? e }) }),
        /* @__PURE__ */ s.jsxs("div", { className: `cms:flex cms:min-w-0 cms:flex-1 cms:flex-wrap cms:items-center cms:gap-x-2 cms:gap-y-0.5 ${a ? "" : "cms:pl-1"}`, children: [
          /* @__PURE__ */ s.jsx("span", { className: "cms:min-w-0 cms:max-w-full cms:truncate", title: t?.title, children: t ? t.title : r("Entry #:id", { id: e }) }),
          t && /* @__PURE__ */ s.jsxs("span", { className: "cms:flex cms:min-w-0 cms:max-w-full cms:flex-wrap cms:items-center cms:gap-1", children: [
            /* @__PURE__ */ s.jsx("span", { className: "cms:min-w-0 cms:truncate cms:text-xs cms:text-muted-foreground", children: t.collection }),
            /* @__PURE__ */ s.jsx(G, { status: t.status, changes: t.changes })
          ] })
        ] }),
        /* @__PURE__ */ s.jsx(
          p.Button,
          {
            ref: e === o.at(-1) ? V : void 0,
            type: "button",
            variant: "ghost",
            size: "icon",
            className: "cms:size-7 cms:shrink-0",
            "aria-label": r("Remove :title", { title: t?.title ?? e }),
            onClick: () => M(o.filter((Y) => Y !== e)),
            children: /* @__PURE__ */ s.jsx(H, {})
          }
        )
      ] });
    } }),
    !Q && (a || o.length === 0) && /* @__PURE__ */ s.jsxs("div", { className: "cms:max-w-md", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "cms:relative", children: [
        /* @__PURE__ */ s.jsx(W, { "aria-hidden": !0, className: "cms:pointer-events-none cms:absolute cms:top-1/2 cms:start-3 cms:size-4 cms:-translate-y-1/2 cms:text-muted-foreground" }),
        /* @__PURE__ */ s.jsx(
          p.Input,
          {
            ref: I,
            id: i,
            className: "cms:ps-9",
            placeholder: r("Search entries by title"),
            "aria-invalid": _,
            value: f,
            autoComplete: "off",
            role: "combobox",
            "aria-autocomplete": "list",
            "aria-expanded": l.length > 0,
            "aria-controls": l.length > 0 ? x : void 0,
            "aria-activedescendant": h >= 0 ? `${x}-${j}` : void 0,
            "data-entry-picker-open": u || void 0,
            onFocus: () => d(!0),
            onClick: () => d(!0),
            onBlur: T,
            onKeyDown: X,
            onChange: (e) => {
              C(e.target.value), b(null), d(!0);
            }
          }
        )
      ] }),
      /* @__PURE__ */ s.jsx("p", { role: "status", className: "cms:text-sm cms:text-muted-foreground", children: u && N === null && !B && r("Loading entries…") }),
      u && N !== null && /* @__PURE__ */ s.jsxs("div", { className: "cms:mt-1 cms:rounded-md cms:border cms:bg-card", children: [
        l.length === 0 && /* @__PURE__ */ s.jsxs("p", { className: "cms:p-2 cms:text-sm cms:text-muted-foreground", children: [
          f.trim() === "" ? r("No entries yet.") : r("No entries match."),
          E && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
            " ",
            E
          ] })
        ] }),
        D.length > 0 && /* @__PURE__ */ s.jsx("p", { className: "cms:p-2 cms:text-sm cms:text-muted-foreground", children: r("Your role can't see entries of :collections: ask an editor to link them.", { collections: Z(D) }) }),
        l.length > 0 && /* @__PURE__ */ s.jsx("ul", { id: x, role: "listbox", "aria-label": r("Matching entries"), className: "cms:max-h-48 cms:overflow-auto cms:p-1", children: l.map((e) => /* @__PURE__ */ s.jsxs(
          "li",
          {
            id: `${x}-${e.id}`,
            role: "option",
            "aria-selected": j === e.id,
            className: `cms:flex cms:cursor-pointer cms:items-center cms:gap-2 cms:rounded cms:px-2 cms:py-1.5 cms:text-sm cms:hover:bg-accent ${j === e.id ? "cms:bg-accent cms:text-accent-foreground" : ""}`,
            onMouseDown: (c) => c.preventDefault(),
            onClick: () => L(e),
            children: [
              /* @__PURE__ */ s.jsx("span", { className: "cms:flex-1 cms:truncate", children: e.title }),
              /* @__PURE__ */ s.jsx("span", { className: "cms:text-xs cms:text-muted-foreground", children: e.collection })
            ]
          },
          e.id
        )) })
      ] }),
      B && /* @__PURE__ */ s.jsxs("div", { className: "cms:mt-1 cms:flex cms:flex-wrap cms:items-center cms:gap-2 cms:text-sm", children: [
        /* @__PURE__ */ s.jsx("p", { role: "alert", className: "cms:text-destructive", children: r("Entries could not be loaded.") }),
        /* @__PURE__ */ s.jsx(p.Button, { type: "button", variant: "outline", size: "sm", onClick: () => {
          I.current?.focus(), P((e) => e + 1);
        }, children: r("Try again") })
      ] })
    ] }),
    K && w !== "" && /* @__PURE__ */ s.jsx("p", { className: "cms:text-sm cms:text-destructive", children: r("Some selected entry titles could not be loaded.") })
  ] });
}
export {
  ne as E
};
