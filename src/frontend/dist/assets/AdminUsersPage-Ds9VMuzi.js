import { r as reactExports, j as jsxRuntimeExports } from "./index-9_dld51r.js";
import { B as Badge } from "./badge-BW0xsBrt.js";
import { I as Input } from "./input-6hn19Cyt.js";
import { S as Skeleton } from "./skeleton-BnY-4Omp.js";
import { u as ue } from "./index-SLvFq34Q.js";
import { c as createLucideIcon, A as AppLayout, m as motion, S as Search, B as Button } from "./AppLayout-BcyRbxfL.js";
import { i as useListUsers, k as useDeactivateUser } from "./useQueries-DkMfcUh-.js";
import "./index-CVeKncIE.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m2 2 20 20", key: "1ooewy" }],
  [
    "path",
    {
      d: "M5 5a1 1 0 0 0-1 1v7c0 5 3.5 7.5 7.67 8.94a1 1 0 0 0 .67.01c2.35-.82 4.48-1.97 5.9-3.71",
      key: "1jlk70"
    }
  ],
  [
    "path",
    {
      d: "M9.309 3.652A12.252 12.252 0 0 0 11.24 2.28a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7a9.784 9.784 0 0 1-.08 1.264",
      key: "18rp1v"
    }
  ]
];
const ShieldOff = createLucideIcon("shield-off", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m16 11 2 2 4-4", key: "9rsbq5" }],
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const UserCheck = createLucideIcon("user-check", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["line", { x1: "17", x2: "22", y1: "8", y2: "13", key: "3nzzx3" }],
  ["line", { x1: "22", x2: "17", y1: "8", y2: "13", key: "1swrse" }]
];
const UserX = createLucideIcon("user-x", __iconNode);
const ROLE_COLORS = {
  Admin: "bg-primary/15 text-primary border-primary/20",
  Employer: "bg-[oklch(0.6_0.18_150)]/15 text-[oklch(0.6_0.18_150)] border-[oklch(0.6_0.18_150)]/20",
  JobSeeker: "bg-muted text-muted-foreground border-border/40"
};
function UserRow({
  user,
  index,
  onDeactivate,
  isDeactivating
}) {
  const roleStr = typeof user.role === "string" ? user.role : user.role.__kind__ ?? String(user.role);
  const initial = user.name.charAt(0).toUpperCase();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.tr,
    {
      initial: { opacity: 0, x: -8 },
      animate: { opacity: 1, x: 0 },
      transition: { duration: 0.2, delay: index * 0.04 },
      className: "border-b border-border/30 hover:bg-muted/20 transition-smooth",
      "data-ocid": `admin_users.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center text-primary font-semibold text-sm flex-shrink-0", children: initial }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate max-w-[160px]", children: user.name }) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground truncate max-w-[200px] block", children: user.email }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${ROLE_COLORS[roleStr] ?? ROLE_COLORS.JobSeeker}`,
            children: roleStr
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
          user.isActive ? /* @__PURE__ */ jsxRuntimeExports.jsx(UserCheck, { size: 14, className: "text-[oklch(0.6_0.18_150)]" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(UserX, { size: 14, className: "text-destructive" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `text-xs font-medium ${user.isActive ? "text-[oklch(0.6_0.18_150)]" : "text-destructive"}`,
              children: user.isActive ? "Active" : "Inactive"
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: user.isActive && roleStr !== "Admin" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            isLoading: isDeactivating,
            onClick: () => onDeactivate(user),
            className: "text-destructive border-destructive/30 hover:bg-destructive/10 hover:border-destructive/60 text-xs",
            "data-ocid": `admin_users.deactivate_button.${index + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldOff, { size: 12 }),
              "Deactivate"
            ]
          }
        ) })
      ]
    }
  );
}
function AdminUsersPage() {
  const [search, setSearch] = reactExports.useState("");
  const [roleFilter, setRoleFilter] = reactExports.useState("All");
  const { data: users = [], isLoading } = useListUsers();
  const deactivateMutation = useDeactivateUser();
  const roleStr = (u) => typeof u.role === "string" ? u.role : u.role.__kind__ ?? String(u.role);
  const filtered = users.filter((u) => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === "All" || roleStr(u) === roleFilter;
    return matchSearch && matchRole;
  });
  const handleDeactivate = (user) => {
    deactivateMutation.mutate(user.id, {
      onSuccess: () => ue.success(`${user.name} has been deactivated`),
      onError: () => ue.error("Failed to deactivate user")
    });
  };
  const ROLES = ["All", "Admin", "Employer", "JobSeeker"];
  const totalActive = users.filter((u) => u.isActive).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppLayout, { sidebar: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto space-y-6", "data-ocid": "admin_users.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: -8 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.3 },
        className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "User Management" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mt-0.5", children: [
            users.length,
            " total users · ",
            totalActive,
            " active"
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.3, delay: 0.08 },
        className: "glass rounded-xl p-4 flex flex-col sm:flex-row gap-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Search,
              {
                size: 15,
                className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "text",
                placeholder: "Search by name or email…",
                value: search,
                onChange: (e) => setSearch(e.target.value),
                className: "pl-9 bg-background/60 border-border/50 text-sm h-9",
                "data-ocid": "admin_users.search_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 flex-wrap", children: ROLES.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setRoleFilter(r),
              className: `px-3 py-1.5 rounded-lg text-xs font-medium transition-smooth border ${roleFilter === r ? "bg-primary/15 text-primary border-primary/30" : "border-border/40 text-muted-foreground hover:bg-muted/40 hover:text-foreground"}`,
              "data-ocid": `admin_users.role_filter.${r.toLowerCase()}`,
              children: r
            },
            r
          )) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.35, delay: 0.12 },
        className: "glass rounded-xl overflow-hidden",
        "data-ocid": "admin_users.table",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/40 bg-muted/20", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "User" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Email" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Role" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Status" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Actions" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: isLoading ? ["r1", "r2", "r3", "r4", "r5"].map((rk) => /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border/20", children: ["c1", "c2", "c3", "c4", "c5"].map((ck) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-full rounded" }) }, ck)) }, rk)) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "td",
              {
                colSpan: 5,
                className: "px-4 py-12 text-center",
                "data-ocid": "admin_users.empty_state",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2 text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(UserX, { size: 32, className: "opacity-40" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: "No users match your search" })
                ] })
              }
            ) }) : filtered.map((user, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              UserRow,
              {
                user,
                index: idx,
                onDeactivate: handleDeactivate,
                isDeactivating: deactivateMutation.isPending
              },
              user.id.toString()
            )) })
          ] }) }),
          !isLoading && filtered.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 border-t border-border/30 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              "Showing ",
              filtered.length,
              " of ",
              users.length,
              " users"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "outline",
                className: "text-xs border-border/40 text-muted-foreground",
                children: [
                  totalActive,
                  " active"
                ]
              }
            )
          ] })
        ]
      }
    )
  ] }) });
}
export {
  AdminUsersPage as default
};
