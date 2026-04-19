import { u as useNavigate, d as useParams, r as reactExports, j as jsxRuntimeExports, a as LoadingSpinner } from "./index-9_dld51r.js";
import { u as ue } from "./index-SLvFq34Q.js";
import { c as createLucideIcon, f as ApplicationStatus, A as AppLayout, m as motion, U as Users } from "./AppLayout-BcyRbxfL.js";
import { E as ErrorMessage } from "./ErrorMessage-BEVVQ1kv.js";
import { m as useJob, p as useJobApplications, f as useUpdateApplication } from "./useQueries-DkMfcUh-.js";
import { A as ArrowLeft } from "./arrow-left-DPlFIgp3.js";
import "./circle-alert-DWNlDaNA.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]];
const ChevronDown = createLucideIcon("chevron-down", __iconNode);
const STATUS_FLOW = [
  ApplicationStatus.Applied,
  ApplicationStatus.Reviewed,
  ApplicationStatus.Interviewed,
  ApplicationStatus.Offered,
  ApplicationStatus.Hired
];
const STATUS_COLORS = {
  [ApplicationStatus.Applied]: "bg-primary/15 text-primary border-primary/30",
  [ApplicationStatus.Reviewed]: "bg-[oklch(0.65_0.22_40/0.15)] text-[oklch(0.75_0.22_40)] border-[oklch(0.65_0.22_40/0.3)]",
  [ApplicationStatus.Interviewed]: "bg-[oklch(0.65_0.25_300/0.15)] text-[oklch(0.75_0.25_300)] border-[oklch(0.65_0.25_300/0.3)]",
  [ApplicationStatus.Offered]: "bg-[oklch(0.6_0.18_150/0.15)] text-[oklch(0.75_0.18_150)] border-[oklch(0.6_0.18_150/0.3)]",
  [ApplicationStatus.Hired]: "bg-[oklch(0.6_0.18_150/0.25)] text-[oklch(0.8_0.18_150)] border-[oklch(0.6_0.18_150/0.4)]",
  [ApplicationStatus.Rejected]: "bg-destructive/10 text-destructive border-destructive/30"
};
const ALL_STATUSES = [
  ApplicationStatus.Applied,
  ApplicationStatus.Reviewed,
  ApplicationStatus.Interviewed,
  ApplicationStatus.Offered,
  ApplicationStatus.Hired,
  ApplicationStatus.Rejected
];
function formatDate(ts) {
  const d = new Date(Number(ts) / 1e6);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}
function getInitials(id) {
  const hex = id.slice(-4);
  return hex.slice(0, 2).toUpperCase();
}
function ApplicantRow({
  app,
  index,
  onStatusChange
}) {
  const [open, setOpen] = reactExports.useState(false);
  const seekerInitials = getInitials(app.seekerId.toString());
  const bgColor = index % 2 === 0 ? "oklch(0.6_0.25_300)" : "oklch(0.6_0.18_150)";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.tr,
    {
      initial: { opacity: 0, y: 8 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.25, delay: index * 0.05 },
      className: "border-b border-border/30 hover:bg-muted/20 transition-colors",
      "data-ocid": `applicants.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-4 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0",
              style: { background: bgColor },
              children: seekerInitials
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-medium text-foreground text-sm", children: [
              "Applicant #",
              index + 1
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-xs font-mono truncate max-w-[140px]", children: [
              app.seekerId.toString().slice(0, 20),
              "..."
            ] })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-4 px-4 text-muted-foreground text-xs", children: formatDate(app.appliedAt) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-4 px-4 text-muted-foreground text-xs", children: formatDate(app.updatedAt) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-4 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${STATUS_COLORS[app.status]}`,
            children: app.status
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-4 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "flex items-center gap-1.5 bg-muted/40 hover:bg-muted/70 border border-border/40 rounded-lg px-3 py-1.5 text-xs font-medium text-foreground transition-smooth",
              onClick: () => setOpen((p) => !p),
              "data-ocid": `applicants.status_select.${index + 1}`,
              children: [
                "Update Status ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 12 })
              ]
            }
          ),
          open && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute right-0 top-full mt-1 z-30 bg-popover border border-border rounded-xl shadow-elevated min-w-[160px] py-1 overflow-hidden", children: ALL_STATUSES.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: `w-full text-left px-4 py-2 text-xs hover:bg-muted/40 transition-colors ${app.status === s ? "text-primary font-semibold" : "text-foreground"}`,
              onClick: () => {
                onStatusChange(app.id, s);
                setOpen(false);
              },
              "data-ocid": `applicants.status.${s.toLowerCase()}.${index + 1}`,
              children: [
                s,
                app.status === s && " ✓"
              ]
            },
            s
          )) })
        ] }) })
      ]
    }
  );
}
function ApplicantsPage() {
  var _a;
  const navigate = useNavigate();
  const { jobId } = useParams({ from: "/applicants/$jobId" });
  const jobIdBigInt = BigInt(jobId);
  const { data: job, isLoading: loadingJob } = useJob(jobIdBigInt);
  const {
    data: applications = [],
    isLoading,
    error
  } = useJobApplications(jobIdBigInt);
  const updateApp = useUpdateApplication();
  const [filterStatus, setFilterStatus] = reactExports.useState(
    "all"
  );
  async function handleStatusChange(id, status) {
    try {
      await updateApp.mutateAsync({ id, req: { status } });
      ue.success(`Status updated to ${status}`);
    } catch {
      ue.error("Failed to update status.");
    }
  }
  const filtered = filterStatus === "all" ? applications : applications.filter((a) => a.status === filterStatus);
  const counts = ALL_STATUSES.reduce((acc, s) => {
    acc[s] = applications.filter((a) => a.status === s).length;
    return acc;
  }, {});
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppLayout, { sidebar: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto", "data-ocid": "applicants.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        className: "flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm mb-6 transition-smooth",
        onClick: () => navigate({ to: "/my-listings" }),
        "data-ocid": "applicants.back_button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 16 }),
          "Back to Listings"
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: -8 },
        animate: { opacity: 1, y: 0 },
        className: "glass rounded-xl p-6 mb-6 flex items-center gap-5",
        children: loadingJob ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "md" }) : job ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: ((_a = job.companyLogo) == null ? void 0 : _a.startsWith("http")) ? job.companyLogo : `https://logo.clearbit.com/${job.company.toLowerCase().replace(/\s+/g, "")}.com`,
              alt: job.company,
              className: "w-14 h-14 rounded-xl object-contain bg-card border border-border/30 flex-shrink-0",
              onError: (e) => {
                e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(job.company)}&background=6366F1&color=fff&size=56&bold=true`;
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-bold text-foreground", children: job.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm", children: [
              job.company,
              " · ",
              job.location
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto text-right", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl font-bold text-foreground", children: applications.length }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: "Total Applicants" })
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Job not found" })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 sm:grid-cols-6 gap-3 mb-6", children: STATUS_FLOW.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.92 },
        animate: { opacity: 1, scale: 1 },
        transition: { delay: i * 0.06 },
        className: `glass rounded-lg p-3 text-center cursor-pointer transition-smooth border ${filterStatus === s ? "border-primary/50 bg-primary/10" : "border-transparent"}`,
        onClick: () => setFilterStatus(filterStatus === s ? "all" : s),
        "data-ocid": `applicants.pipeline.${s.toLowerCase()}_tab`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-lg font-bold text-foreground", children: counts[s] || 0 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: s })
        ]
      },
      s
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-5 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "Filter:" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: `px-3 py-1 rounded-lg text-xs font-medium transition-smooth ${filterStatus === "all" ? "bg-primary/15 text-primary" : "bg-muted/40 text-muted-foreground hover:text-foreground"}`,
          onClick: () => setFilterStatus("all"),
          "data-ocid": "applicants.filter.all_tab",
          children: [
            "All (",
            applications.length,
            ")"
          ]
        }
      ),
      ALL_STATUSES.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: `px-3 py-1 rounded-lg text-xs font-medium transition-smooth ${filterStatus === s ? "bg-primary/15 text-primary" : "bg-muted/40 text-muted-foreground hover:text-foreground"}`,
          onClick: () => setFilterStatus(s),
          "data-ocid": `applicants.filter.${s.toLowerCase()}_tab`,
          children: [
            s,
            " (",
            counts[s] || 0,
            ")"
          ]
        },
        s
      ))
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.2 },
        className: "glass rounded-xl overflow-hidden",
        children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "md" }) }) : error ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ErrorMessage, { message: "Failed to load applicants." }) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center justify-center py-16 text-center",
            "data-ocid": "applicants.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Users,
                {
                  size: 44,
                  className: "text-muted-foreground mb-4 opacity-40"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-medium mb-1", children: "No applicants found" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: filterStatus === "all" ? "No one has applied to this job yet." : `No applicants with status "${filterStatus}".` })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/30 bg-muted/20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-3 px-4 text-muted-foreground font-medium", children: "Applicant" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-3 px-4 text-muted-foreground font-medium", children: "Applied" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-3 px-4 text-muted-foreground font-medium", children: "Updated" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-3 px-4 text-muted-foreground font-medium", children: "Status" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-3 px-4 text-muted-foreground font-medium", children: "Actions" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filtered.map((app, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            ApplicantRow,
            {
              app,
              index: i,
              onStatusChange: handleStatusChange
            },
            String(app.id)
          )) })
        ] }) })
      }
    )
  ] }) });
}
export {
  ApplicantsPage as default
};
