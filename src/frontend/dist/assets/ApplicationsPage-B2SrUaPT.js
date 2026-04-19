import { r as reactExports, j as jsxRuntimeExports, u as useNavigate } from "./index-9_dld51r.js";
import { B as Badge } from "./badge-BW0xsBrt.js";
import { S as Skeleton } from "./skeleton-BnY-4Omp.js";
import { u as ue } from "./index-SLvFq34Q.js";
import { c as createLucideIcon, f as ApplicationStatus, A as AppLayout, m as motion, C as ChevronRight } from "./AppLayout-BcyRbxfL.js";
import { a as useMyApplications, u as useActiveJobs, f as useUpdateApplication } from "./useQueries-DkMfcUh-.js";
import "./index-CVeKncIE.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
const ChevronLeft = createLucideIcon("chevron-left", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
  ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
  ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
  ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
];
const LayoutGrid = createLucideIcon("layout-grid", __iconNode);
const COLUMNS = [
  {
    status: ApplicationStatus.Applied,
    label: "Applied",
    color: "text-primary",
    dot: "bg-primary"
  },
  {
    status: ApplicationStatus.Reviewed,
    label: "Reviewed",
    color: "text-[oklch(0.75_0.25_300)]",
    dot: "bg-[oklch(0.65_0.25_300)]"
  },
  {
    status: ApplicationStatus.Interviewed,
    label: "Interviewed",
    color: "text-[oklch(0.82_0.15_85)]",
    dot: "bg-[oklch(0.75_0.15_85)]"
  },
  {
    status: ApplicationStatus.Offered,
    label: "Offered",
    color: "text-[oklch(0.75_0.18_150)]",
    dot: "bg-[oklch(0.6_0.18_150)]"
  },
  {
    status: ApplicationStatus.Hired,
    label: "Hired",
    color: "text-[oklch(0.75_0.18_150)]",
    dot: "bg-[oklch(0.5_0.18_150)]"
  }
];
const STATUS_HEADER_BG = {
  [ApplicationStatus.Applied]: "border-primary/30 bg-primary/5",
  [ApplicationStatus.Reviewed]: "border-[oklch(0.65_0.25_300/0.3)] bg-[oklch(0.65_0.25_300/0.05)]",
  [ApplicationStatus.Interviewed]: "border-[oklch(0.75_0.15_85/0.3)] bg-[oklch(0.75_0.15_85/0.05)]",
  [ApplicationStatus.Offered]: "border-[oklch(0.6_0.18_150/0.3)] bg-[oklch(0.6_0.18_150/0.05)]",
  [ApplicationStatus.Hired]: "border-[oklch(0.5_0.18_150/0.4)] bg-[oklch(0.5_0.18_150/0.08)]",
  [ApplicationStatus.Rejected]: "border-destructive/30 bg-destructive/5"
};
function getLogoUrl(company) {
  const slug = company.toLowerCase().replace(/\s+/g, "").replace(/[^a-z0-9]/g, "");
  return `https://logo.clearbit.com/${slug}.com`;
}
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}
function AppCard({
  app,
  job,
  colIndex,
  cardIndex,
  totalCols,
  onMove
}) {
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      layout: true,
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, scale: 0.95 },
      transition: { duration: 0.25, delay: cardIndex * 0.06 },
      className: "glass-hover rounded-xl p-4 group",
      "data-ocid": `applications.card.${cardIndex + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-card border border-border/40 flex items-center justify-center overflow-hidden flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: job ? getLogoUrl(job.company) : "",
              alt: (job == null ? void 0 : job.company) ?? "",
              className: "w-7 h-7 object-contain",
              onError: (e) => {
                e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent((job == null ? void 0 : job.company) ?? "?")}&background=6366F1&color=fff&size=40&bold=true`;
              }
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-medium text-foreground text-xs leading-tight truncate", children: (job == null ? void 0 : job.title) ?? `Job #${app.jobId.toString()}` }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs truncate", children: (job == null ? void 0 : job.company) ?? "Unknown Company" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-xs mb-3", children: [
          "Applied ",
          formatDate(app.appliedAt)
        ] }),
        (job == null ? void 0 : job.location) && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-xs mb-3 truncate", children: [
          "📍 ",
          job.location
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-3 pt-3 border-t border-border/20", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              disabled: colIndex === 0,
              onClick: () => onMove(app, "left"),
              className: "flex-1 flex items-center justify-center gap-1 py-1 rounded-lg text-xs text-muted-foreground border border-border/30 hover:border-primary/40 hover:text-primary transition-smooth disabled:opacity-30 disabled:cursor-not-allowed",
              "aria-label": "Move left",
              "data-ocid": `applications.move_left.${cardIndex + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 13 }),
                " Prev"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => navigate({ to: "/jobs/$id", params: { id: app.jobId.toString() } }),
              className: "px-2 py-1 rounded-lg text-xs text-muted-foreground border border-border/30 hover:text-foreground transition-smooth",
              "aria-label": "View job",
              children: "View"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              disabled: colIndex >= totalCols - 1,
              onClick: () => onMove(app, "right"),
              className: "flex-1 flex items-center justify-center gap-1 py-1 rounded-lg text-xs text-muted-foreground border border-border/30 hover:border-primary/40 hover:text-primary transition-smooth disabled:opacity-30 disabled:cursor-not-allowed",
              "aria-label": "Move right",
              "data-ocid": `applications.move_right.${cardIndex + 1}`,
              children: [
                "Next ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 13 })
              ]
            }
          )
        ] })
      ]
    }
  );
}
function ApplicationsPage() {
  const { data: applications = [], isLoading } = useMyApplications();
  const { data: activeJobs = [] } = useActiveJobs();
  const updateMutation = useUpdateApplication();
  const [filter, setFilter] = reactExports.useState("all");
  const jobMap = reactExports.useMemo(() => {
    const m = /* @__PURE__ */ new Map();
    for (const j of activeJobs) m.set(j.id.toString(), j);
    return m;
  }, [activeJobs]);
  const grouped = reactExports.useMemo(() => {
    const g = {
      [ApplicationStatus.Applied]: [],
      [ApplicationStatus.Reviewed]: [],
      [ApplicationStatus.Interviewed]: [],
      [ApplicationStatus.Offered]: [],
      [ApplicationStatus.Hired]: [],
      [ApplicationStatus.Rejected]: []
    };
    for (const app of applications) {
      if (app.status in g) g[app.status].push(app);
    }
    return g;
  }, [applications]);
  async function handleMove(app, direction) {
    const currentIdx = COLUMNS.findIndex((c) => c.status === app.status);
    if (currentIdx === -1) return;
    const nextIdx = direction === "right" ? currentIdx + 1 : currentIdx - 1;
    if (nextIdx < 0 || nextIdx >= COLUMNS.length) return;
    const newStatus = COLUMNS[nextIdx].status;
    try {
      await updateMutation.mutateAsync({
        id: app.id,
        req: { status: newStatus }
      });
      ue.success(`Moved to ${COLUMNS[nextIdx].label}`);
    } catch {
      ue.error("Could not update application status.");
    }
  }
  const displayColumns = filter === "all" ? COLUMNS : COLUMNS.filter((c) => c.status === filter);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppLayout, { sidebar: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-full space-y-6", "data-ocid": "applications.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-2xl font-bold text-foreground flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutGrid, { size: 22, className: "text-primary" }),
          "Application Tracker"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mt-1", children: [
          applications.length,
          " total applications · Kanban view"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 p-1 glass rounded-xl flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setFilter("all"),
            className: `px-3 py-1.5 rounded-lg text-xs font-medium transition-smooth ${filter === "all" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`,
            "data-ocid": "applications.filter.all",
            children: "All"
          }
        ),
        COLUMNS.map((col) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setFilter(col.status),
            className: `px-3 py-1.5 rounded-lg text-xs font-medium transition-smooth flex items-center gap-1.5 ${filter === col.status ? "bg-card text-foreground" : "text-muted-foreground hover:text-foreground"}`,
            "data-ocid": `applications.filter.${col.label.toLowerCase()}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `w-1.5 h-1.5 rounded-full ${col.dot}` }),
              col.label,
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                "(",
                grouped[col.status].length,
                ")"
              ] })
            ]
          },
          col.status
        ))
      ] })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-5 gap-4", children: COLUMNS.map((col) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-xl p-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-20" }),
      [1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-xl p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full mb-2" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-2/3" })
      ] }, i))
    ] }, col.status)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `grid gap-4 ${displayColumns.length === 1 ? "grid-cols-1 max-w-sm" : "grid-cols-2 lg:grid-cols-5"}`,
        children: displayColumns.map((col, colIndex) => {
          const cards = grouped[col.status];
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: `flex items-center justify-between px-3 py-2 rounded-xl border ${STATUS_HEADER_BG[col.status]}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `w-2 h-2 rounded-full ${col.dot}` }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: `font-display font-semibold text-xs ${col.color}`,
                        children: col.label
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: "text-xs px-1.5 py-0 border-border/40 text-muted-foreground",
                      children: cards.length
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3 min-h-[200px]", children: cards.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "glass rounded-xl p-4 text-center border border-dashed border-border/30",
                "data-ocid": `applications.${col.label.toLowerCase()}.empty_state`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: "No applications" })
              }
            ) : cards.map((app, cardIndex) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              AppCard,
              {
                app,
                job: jobMap.get(app.jobId.toString()),
                colIndex,
                cardIndex,
                totalCols: COLUMNS.length,
                onMove: handleMove
              },
              app.id.toString()
            )) })
          ] }, col.status);
        })
      }
    ),
    !isLoading && applications.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "glass rounded-2xl p-12 text-center",
        "data-ocid": "applications.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            LayoutGrid,
            {
              size: 48,
              className: "text-muted-foreground mx-auto mb-4"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-bold text-foreground mb-2", children: "No applications yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6 max-w-sm mx-auto", children: "When you apply for jobs, they'll appear here on your kanban board. Start your search to find the perfect role." })
        ]
      }
    )
  ] }) });
}
export {
  ApplicationsPage as default
};
