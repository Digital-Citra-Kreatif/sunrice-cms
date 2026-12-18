import { j as s, t as o, a as P } from "./admin-NVqir8Y_.js";
import { _ as a, u as w } from "./ui-BzV6lfEf.js";
import { E as Q, X as V, r as X } from "./TermsPicker-RE3ygdZJ.js";
import { S as Y } from "./search-Dj4j-7U0.js";
async function M(l) {
  const m = await fetch(`${P("cms/entries/picker")}?${X(l)}`, { headers: { Accept: "application/json" }, credentials: "same-origin" });
  if (!m.ok) throw new Error(String(m.status));
  const n = await m.json();
  return { items: n.items, unavailable: n.unavailable ?? [] };
}
function q(l) {
  return l.length < 2 ? l[0] ?? "" : o(":items and :last", { items: l.slice(0, -1).join(", "), last: l[l.length - 1] });
}
function Z({ id: l, value: m, multiple: n, max: p, collections: y, invalid: T, onChange: E, emptyHint: S }) {
  const i = m === null ? [] : Array.isArray(m) ? m : [m], [b, $] = a.useState({}), [f, C] = a.useState(""), [d, u] = a.useState(!1), [g, j] = a.useState(null), [D, A] = a.useState(null), [R, U] = a.useState([]), [_, v] = a.useState(!1), F = n && p !== null && i.length >= p, x = `${l}-options`, r = d ? (D ?? []).filter((e) => !i.includes(e.id)) : [], h = r.findIndex((e) => e.id === g), N = a.useRef(!1), K = a.useCallback((e) => {
    e && N.current && (N.current = !1, e.focus());
  }, []), k = i.filter((e) => !b[e]).join(",");
  a.useEffect(() => {
    k !== "" && M({ ids: k.split(",").map(Number), collections: y }).then(({ items: e }) => $((c) => ({ ...c, ...Object.fromEntries(e.map((t) => [t.id, t])) }))).catch(() => v(!0));
  }, [k]), a.useEffect(() => {
    if (A(null), !d) return;
    let e = !0;
    const c = window.setTimeout(() => {
      M({ search: f.trim(), collections: y }).then((t) => {
        e && (A(t.items), U(t.unavailable), v(!1));
      }).catch(() => {
        e && v(!0);
      });
    }, f.trim() === "" ? 0 : 250);
    return () => {
      e = !1, window.clearTimeout(c);
    };
  }, [f, d]);
  const B = (e) => {
    (!n || p !== null && i.length + 1 >= p) && (N.current = !0, u(!1)), $((c) => ({ ...c, [e.id]: e })), E(n ? [...i, e.id] : e.id), j(null), C("");
  }, z = (e) => E(n ? e : e[0] ?? null), I = () => {
    u(!1), j(null);
  }, L = (e) => {
    if (!e.nativeEvent.isComposing) {
      if (e.key === "Escape" && d)
        e.preventDefault(), I();
      else if (e.key === "Enter" && d) {
        e.preventDefault();
        const c = r[h];
        c && B(c);
      } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        if (e.preventDefault(), u(!0), r.length === 0) return;
        const c = e.key === "ArrowDown" ? (h + 1) % r.length : h <= 0 ? r.length - 1 : h - 1, t = r[c];
        if (!t) return;
        j(t.id), document.getElementById(`${x}-${t.id}`)?.scrollIntoView({ block: "nearest" });
      }
    }
  };
  return /* @__PURE__ */ s.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-2", children: [
    i.length > 0 && /* @__PURE__ */ s.jsx(w.SortableList, { items: i, getId: (e) => e, getLabel: (e) => b[e]?.title ?? `Entry #${e}`, onReorder: (e) => z(e), disabled: !n, className: "cms:grid-cols-[minmax(0,1fr)] cms:gap-1", children: (e, { handle: c }) => {
      const t = b[e];
      return /* @__PURE__ */ s.jsxs("div", { className: "cms:flex cms:min-w-0 cms:items-center cms:gap-2 cms:rounded-md cms:border cms:bg-card cms:px-2 cms:py-1 cms:text-sm", children: [
        n && /* @__PURE__ */ s.jsx(w.SortableHandle, { ...c, label: o("Move :title", { title: t?.title ?? e }) }),
        /* @__PURE__ */ s.jsxs("div", { className: `cms:flex cms:min-w-0 cms:flex-1 cms:flex-wrap cms:items-center cms:gap-x-2 cms:gap-y-0.5 ${n ? "" : "cms:pl-1"}`, children: [
          /* @__PURE__ */ s.jsx("span", { className: "cms:min-w-0 cms:max-w-full cms:truncate", title: t?.title, children: t ? t.title : o("Entry #:id", { id: e }) }),
          t && /* @__PURE__ */ s.jsxs("span", { className: "cms:flex cms:min-w-0 cms:max-w-full cms:flex-wrap cms:items-center cms:gap-1", children: [
            /* @__PURE__ */ s.jsx("span", { className: "cms:min-w-0 cms:truncate cms:text-xs cms:text-muted-foreground", children: t.collection }),
            /* @__PURE__ */ s.jsx(Q, { status: t.status, changes: t.changes })
          ] })
        ] }),
        /* @__PURE__ */ s.jsx(
          w.Button,
          {
            ref: e === i.at(-1) ? K : void 0,
            type: "button",
            variant: "ghost",
            size: "icon",
            className: "cms:size-7 cms:shrink-0",
            "aria-label": o("Remove :title", { title: t?.title ?? e }),
            onClick: () => z(i.filter((O) => O !== e)),
            children: /* @__PURE__ */ s.jsx(V, {})
          }
        )
      ] });
    } }),
    !F && (n || i.length === 0) && /* @__PURE__ */ s.jsxs("div", { className: "cms:max-w-md", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "cms:relative", children: [
        /* @__PURE__ */ s.jsx(Y, { "aria-hidden": !0, className: "cms:pointer-events-none cms:absolute cms:top-1/2 cms:start-3 cms:size-4 cms:-translate-y-1/2 cms:text-muted-foreground" }),
        /* @__PURE__ */ s.jsx(
          w.Input,
          {
            id: l,
            className: "cms:ps-9",
            placeholder: o("Search entries by title"),
            "aria-invalid": T,
            value: f,
            autoComplete: "off",
            role: "combobox",
            "aria-autocomplete": "list",
            "aria-expanded": r.length > 0,
            "aria-controls": r.length > 0 ? x : void 0,
            "aria-activedescendant": h >= 0 ? `${x}-${g}` : void 0,
            "data-entry-picker-open": d || void 0,
            onFocus: () => u(!0),
            onClick: () => u(!0),
            onBlur: I,
            onKeyDown: L,
            onChange: (e) => {
              C(e.target.value), j(null), u(!0);
            }
          }
        )
      ] }),
      d && D !== null && /* @__PURE__ */ s.jsxs("div", { className: "cms:mt-1 cms:rounded-md cms:border cms:bg-card", children: [
        r.length === 0 && /* @__PURE__ */ s.jsxs("p", { className: "cms:p-2 cms:text-sm cms:text-muted-foreground", children: [
          f.trim() === "" ? o("No entries yet.") : o("No entries match."),
          S && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
            " ",
            S
          ] })
        ] }),
        R.length > 0 && /* @__PURE__ */ s.jsx("p", { className: "cms:p-2 cms:text-sm cms:text-muted-foreground", children: o("Your role can't see entries of :collections: ask an editor to link them.", { collections: q(R) }) }),
        r.length > 0 && /* @__PURE__ */ s.jsx("ul", { id: x, role: "listbox", "aria-label": o("Matching entries"), className: "cms:max-h-48 cms:overflow-auto cms:p-1", children: r.map((e) => /* @__PURE__ */ s.jsxs(
          "li",
          {
            id: `${x}-${e.id}`,
            role: "option",
            "aria-selected": g === e.id,
            className: `cms:flex cms:cursor-pointer cms:items-center cms:gap-2 cms:rounded cms:px-2 cms:py-1.5 cms:text-sm cms:hover:bg-accent ${g === e.id ? "cms:bg-accent cms:text-accent-foreground" : ""}`,
            onMouseDown: (c) => c.preventDefault(),
            onClick: () => B(e),
            children: [
              /* @__PURE__ */ s.jsx("span", { className: "cms:flex-1 cms:truncate", children: e.title }),
              /* @__PURE__ */ s.jsx("span", { className: "cms:text-xs cms:text-muted-foreground", children: e.collection })
            ]
          },
          e.id
        )) })
      ] })
    ] }),
    _ && /* @__PURE__ */ s.jsx("p", { className: "cms:text-sm cms:text-destructive", children: o("Entries could not be loaded. Try again.") })
  ] });
}
export {
  Z as E
};
