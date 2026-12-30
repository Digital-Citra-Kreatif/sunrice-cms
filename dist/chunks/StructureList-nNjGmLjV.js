import { t as s, j as e, r } from "./admin-CfrNVIzi.js";
import { u as l } from "./ui-BzV6lfEf.js";
import { P as u } from "./plus-Cn7AaagX.js";
import { E as x } from "./ellipsis-BA6pVhi_.js";
import { P as j } from "./pencil-BROVvpkc.js";
import { T as p } from "./trash-Djw7mwln.js";
function y({ kind: d, base: a, rows: c, intro: o }) {
  const i = d === "blueprint", n = i ? s("Blueprints") : s("Fieldsets");
  l.useBreadcrumbs([{ label: n }]);
  const [m, h] = l.useConfirm();
  return /* @__PURE__ */ e.jsxs("div", { className: "cms:flex cms:flex-col cms:gap-6", children: [
    /* @__PURE__ */ e.jsx(r.Head, { title: n }),
    h,
    /* @__PURE__ */ e.jsx(l.PageHeader, { title: n, description: o, primary: /* @__PURE__ */ e.jsx(l.Button, { asChild: !0, children: /* @__PURE__ */ e.jsxs(r.Link, { href: `${a}/create`, children: [
      /* @__PURE__ */ e.jsx(u, {}),
      " ",
      i ? s("New blueprint") : s("New fieldset")
    ] }) }) }),
    /* @__PURE__ */ e.jsx(l.Card, { className: "cms:gap-0 cms:overflow-hidden cms:py-0", children: /* @__PURE__ */ e.jsxs(l.Table, { className: "sunrice-resource-table", role: "table", children: [
      /* @__PURE__ */ e.jsx(l.TableHeader, { className: "cms:bg-muted/60", role: "rowgroup", children: /* @__PURE__ */ e.jsxs(l.TableRow, { className: "cms:hover:bg-transparent", role: "row", children: [
        /* @__PURE__ */ e.jsx(l.TableHead, { role: "columnheader", children: s("Title") }),
        /* @__PURE__ */ e.jsx(l.TableHead, { role: "columnheader", children: s("Handle") }),
        /* @__PURE__ */ e.jsx(l.TableHead, { role: "columnheader", children: s("Fields") }),
        c.some((t) => t.usedBy) && /* @__PURE__ */ e.jsx(l.TableHead, { role: "columnheader", children: s("Used by") }),
        /* @__PURE__ */ e.jsx(l.TableHead, { className: "cms:w-px", role: "columnheader", "data-col": "actions", children: /* @__PURE__ */ e.jsx("span", { className: "cms:sr-only", children: s("Actions") }) })
      ] }) }),
      /* @__PURE__ */ e.jsxs(l.TableBody, { role: "rowgroup", children: [
        c.length === 0 && /* @__PURE__ */ e.jsx(l.TableRow, { role: "row", children: /* @__PURE__ */ e.jsx(l.TableCell, { role: "cell", "data-col": "empty", colSpan: 5, className: "cms:h-24 cms:text-center cms:text-muted-foreground", children: i ? s("No blueprints yet.") : s("No fieldsets yet.") }) }),
        c.map((t) => /* @__PURE__ */ e.jsxs(l.TableRow, { role: "row", children: [
          /* @__PURE__ */ e.jsx(l.TableCell, { role: "cell", "data-col": "title", children: /* @__PURE__ */ e.jsx(r.Link, { href: `${a}/${t.handle}/edit`, className: "cms:font-medium cms:underline-offset-4 cms:hover:underline", children: t.title }) }),
          /* @__PURE__ */ e.jsx(l.TableCell, { role: "cell", "data-col": "field", "data-label": s("Handle"), children: /* @__PURE__ */ e.jsx("code", { className: "cms:text-xs", children: t.handle }) }),
          /* @__PURE__ */ e.jsx(l.TableCell, { role: "cell", "data-col": "field", "data-label": s("Fields"), children: t.fields }),
          t.usedBy && /* @__PURE__ */ e.jsx(l.TableCell, { role: "cell", "data-col": "field", "data-label": s("Used by"), className: "cms:min-w-64 cms:whitespace-normal cms:text-muted-foreground", children: t.usedBy.join(", ") || "—" }),
          /* @__PURE__ */ e.jsx(l.TableCell, { role: "cell", className: "cms:w-px cms:text-right", "data-col": "actions", children: /* @__PURE__ */ e.jsxs(l.DropdownMenu, { children: [
            /* @__PURE__ */ e.jsx(l.DropdownMenuTrigger, { asChild: !0, children: /* @__PURE__ */ e.jsx(l.Button, { variant: "ghost", size: "icon", className: "cms:size-8", "aria-label": s("Actions for :title", { title: t.title }), children: /* @__PURE__ */ e.jsx(x, {}) }) }),
            /* @__PURE__ */ e.jsxs(l.DropdownMenuContent, { align: "end", children: [
              /* @__PURE__ */ e.jsx(l.DropdownMenuItem, { asChild: !0, children: /* @__PURE__ */ e.jsxs(r.Link, { href: `${a}/${t.handle}/edit`, children: [
                /* @__PURE__ */ e.jsx(j, {}),
                " ",
                s("Edit")
              ] }) }),
              /* @__PURE__ */ e.jsx(l.DropdownMenuSeparator, {}),
              /* @__PURE__ */ e.jsxs(l.DropdownMenuItem, { variant: "destructive", onSelect: () => m(
                i ? s('Delete the blueprint ":title"? Content keeps its values.', { title: t.title }) : s('Delete the fieldset ":title"? Content keeps its values.', { title: t.title }),
                () => r.router.delete(`${a}/${t.handle}`, { preserveScroll: !0 }),
                { label: s("Delete"), destructive: !0 }
              ), children: [
                /* @__PURE__ */ e.jsx(p, {}),
                " ",
                s("Delete")
              ] })
            ] })
          ] }) })
        ] }, t.id))
      ] })
    ] }) })
  ] });
}
export {
  y as S
};
